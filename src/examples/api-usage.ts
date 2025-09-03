// API使用示例
import { 
  userLogin, 
  getUserInfo, 
  uploadFile, 
  getSystemConfig,
  get, 
  post 
} from '../api'

// 示例1: 用户登录
export const loginExample = async () => {
  try {
    const result = await userLogin({
      username: 'testuser',
      password: '123456'
    })
    
    if (result.success) {
      // 保存token到本地存储
      localStorage.setItem('token', result.data.token)
      localStorage.setItem('userInfo', JSON.stringify(result.data.userInfo))
      console.log('登录成功:', result.data.userInfo)
    }
  } catch (error) {
    console.error('登录失败:', error)
  }
}

// 示例2: 获取用户信息
export const getUserInfoExample = async () => {
  try {
    const result = await getUserInfo()
    console.log('用户信息:', result.data)
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
}

// 示例3: 文件上传
export const uploadFileExample = async (file: File) => {
  try {
    const result = await uploadFile(file, 'image')
    console.log('文件上传成功:', result.data.url)
  } catch (error) {
    console.error('文件上传失败:', error)
  }
}

// 示例4: 获取系统配置
export const getSystemConfigExample = async () => {
  try {
    const result = await getSystemConfig()
    console.log('系统配置:', result.data)
  } catch (error) {
    console.error('获取系统配置失败:', error)
  }
}

// 示例5: 使用封装的请求方法
export const customRequestExample = async () => {
  try {
    // GET请求
    const userList = await get('/user/list', { page: 1, pageSize: 10 })
    console.log('用户列表:', userList)
    
    // POST请求
    const createUser = await post('/user/create', {
      username: 'newuser',
      email: 'newuser@example.com'
    })
    console.log('创建用户结果:', createUser)
  } catch (error) {
    console.error('请求失败:', error)
  }
}

// 示例6: 错误处理
export const errorHandlingExample = async () => {
  try {
    // 这个请求会失败，因为需要认证
    const result = await getUserInfo()
    console.log('结果:', result)
  } catch (error: any) {
    // 拦截器会自动处理错误并显示提示
    console.error('错误详情:', error.message)
    
    // 可以根据错误类型做不同处理
    if (error.response?.status === 401) {
      // 未授权，跳转到登录页
      console.log('需要重新登录')
    }
  }
}

// 示例7: 批量操作
export const batchOperationExample = async () => {
  try {
    // 并行请求多个接口
    const [userInfo, systemConfig, regions] = await Promise.all([
      getUserInfo(),
      getSystemConfig(),
      get('/common/regions')
    ])
    
    console.log('批量请求结果:', {
      userInfo: userInfo.data,
      systemConfig: systemConfig.data,
      regions: regions.data
    })
  } catch (error) {
    console.error('批量请求失败:', error)
  }
}

// 示例8: 带加载状态的请求
export const requestWithLoadingExample = async () => {
  // 显示加载提示
  const loadingToast = showLoadingToast({ 
    message: '加载中...', 
    forbidClick: true 
  })
  
  try {
    const result = await getUserInfo()
    console.log('请求成功:', result.data)
  } catch (error) {
    console.error('请求失败:', error)
  } finally {
    // 隐藏加载提示
    loadingToast.close()
  }
}

// 注意：需要在组件中导入showLoadingToast
// import { showLoadingToast } from 'vant'
