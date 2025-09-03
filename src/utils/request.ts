import axios from 'axios'
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig
} from 'axios'
import { envConfig } from '../config/env'
import { showToast } from 'vant'

// 超时重试配置
interface RetryConfig {
  retries: number
  retryDelay: number
  retryCondition: (error: any) => boolean
}

// 默认重试配置
const defaultRetryConfig: RetryConfig = {
  retries: 2,
  retryDelay: 1000,
  retryCondition: (error: any) => {
    if (!error) return false
    
    // 不可重试的错误
    if (error.message?.includes('ERR_CONNECTION_CLOSED')) return false
    if (error.code === 'ERR_BAD_REQUEST') return false
    if (error.code === 'ERR_NETWORK') return false
    if (error.code === 'ERR_INVALID_URL') return false
    
    // 只对特定的网络错误进行重试
    return (
      error.code === 'ECONNABORTED' || // 超时
      error.message?.includes('timeout') ||
      error.message?.includes('Network Error') ||
      error.message?.includes('ERR_NETWORK') ||
      // 服务器错误（5xx）可以重试
      (error.response && error.response.status >= 500 && error.response.status < 600)
    )
  }
}

// 创建 axios 实例
const request: AxiosInstance = axios.create({
  baseURL: envConfig.API_BASE_URL,
  timeout: envConfig.TIMEOUT,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求取消控制器映射
const pendingRequests = new Map<string, AbortController>()

// 生成请求 key
const generateRequestKey = (config: any) => {
  const { method, url, params, data } = config
  return `${method}:${url}:${JSON.stringify(params)}:${JSON.stringify(data)}`
}

// 请求拦截器
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const requestKey = generateRequestKey(config)

    // 如果已有相同请求，取消前一个
    if (pendingRequests.has(requestKey)) {
      const controller = pendingRequests.get(requestKey)!
      controller.abort()
      pendingRequests.delete(requestKey)
    }

    // 创建取消控制器
    const controller = new AbortController()
    config.signal = controller.signal
    pendingRequests.set(requestKey, controller)

    // 添加 token
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 添加语言
    const language = localStorage.getItem('language') || 'zh-CN'
    if (config.headers) {
      config.headers['Accept-Language'] = language
    }

    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse) => {
    const requestKey = generateRequestKey(response.config)
    pendingRequests.delete(requestKey)

    const { data, status } = response

    if (status === 200) {
      if (data.code === 200) {
        return data
      } else if (data.code === 401) {
        return Promise.reject(new Error(data.message || '登录已过期'))
      } else if (data.code === 403) {
        return Promise.reject(new Error(data.message || '权限不足'))
      } else {
        showToast({
          message: data.msg,
          duration: 2000,
          position: 'bottom'
        })
        return Promise.reject(new Error(data.msg))
      }
    }

    return response
  },
  (error) => {
    if (error.config) {
      const requestKey = generateRequestKey(error.config)
      pendingRequests.delete(requestKey)
    }

    let message = '网络错误'

    if (error.response) {
      const { status, data } = error.response
      switch (status) {
        case 400:
          message = data?.msg || '请求参数错误'
          break
        case 401:
          message = '未授权，请重新登录'
          localStorage.removeItem('token')
          localStorage.removeItem('userInfo')
          window.location.href = '/login'
          break
        case 403:
          message = '拒绝访问'
          break
        case 404:
          message = '请求地址不存在'
          break
        case 500:
          message = '服务器内部错误'
          break
        case 502:
          message = '网关错误'
          break
        case 503:
          message = '服务不可用'
          break
        case 504:
          message = '网关超时'
          break
        default:
          message = data?.message || `连接错误 ${status}`
      }
    } else if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      message = `请求超时 (${envConfig.TIMEOUT / 1000}秒)`
    } else if (error.message.includes('ERR_CONNECTION_CLOSED')) {
      message = '服务器连接已关闭，请稍后重试'
    } else if (error.request) {
      message = '网络连接失败'
    } else {
      message = error.message || '请求配置错误'
    }

    showToast(message)
    return Promise.reject(error)
  }
)

// 通用请求封装
export const get = <T = any>(
  url: string,
  params?: any,
  config?: AxiosRequestConfig & { retry?: boolean }
): Promise<T> => {
  const requestFn = async () => {
    const response = await request.get(url, { params, ...config })
    return response as T
  }
  return config?.retry === false ? requestFn() : retryRequest(requestFn)
}

export const post = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig & { retry?: boolean }
): Promise<T> => {
  const requestFn = async () => {
    const response = await request.post(url, data, config)
    return response as T
  }
  return config?.retry === false ? requestFn() : retryRequest(requestFn)
}

export const put = (url: string, data?: any, config?: AxiosRequestConfig) =>
  request.put(url, data, config)

export const del = <T = any>(
  url: string,
  config?: AxiosRequestConfig & { retry?: boolean }
): Promise<T> => {
  const requestFn = async () => {
    const response = await request.delete(url, config)
    return response as T
  }
  return config?.retry === false ? requestFn() : retryRequest(requestFn)
}

// 重试逻辑
const retryRequest = async <T>(
  requestFn: () => Promise<T>,
  retryConfig: RetryConfig = defaultRetryConfig,
  currentRetryCount = 0
): Promise<T> => {
  try {
    return await requestFn()
  } catch (error: any) {
    // 检查是否还有重试次数，以及错误是否可重试
    if (currentRetryCount < retryConfig.retries && retryConfig.retryCondition(error)) {
      const nextRetryCount = currentRetryCount + 1
      console.log(
        `请求失败，第 ${nextRetryCount} 次重试 (${nextRetryCount}/${retryConfig.retries})，${retryConfig.retryDelay}ms 后继续...`
      )

      await new Promise(resolve => setTimeout(resolve, retryConfig.retryDelay))

      return retryRequest(
        requestFn,
        retryConfig,
        nextRetryCount
      )
    }
    
    // 重试次数用完或错误不可重试，抛出错误
    if (currentRetryCount >= retryConfig.retries) {
      console.log(`重试次数已用完 (${currentRetryCount}/${retryConfig.retries})，停止重试`)
    }
    throw error
  }
}

export { defaultRetryConfig }
export default request
