// 环境配置
interface EnvConfig {
  API_BASE_URL: string
  APP_TITLE: string
  APP_ENV: string
  TIMEOUT: number
}

// 开发环境配置
const devConfig: EnvConfig = {
  API_BASE_URL: 'https://dev2.fastcoca.com',
  APP_TITLE: 'VueMaster',
  APP_ENV: 'development',
  TIMEOUT: 10000
}

// 生产环境配置
const prodConfig: EnvConfig = {
  API_BASE_URL: 'https://api.yourdomain.com/api',
  APP_TITLE: 'VueMaster',
  APP_ENV: 'production',
  TIMEOUT: 15000
}

// 测试环境配置
const testConfig: EnvConfig = {
  API_BASE_URL: 'https://test-api.yourdomain.com/api',
  APP_TITLE: 'VueMaster',
  APP_ENV: 'test',
  TIMEOUT: 10000
}

// 根据当前环境返回对应配置
const getEnvConfig = (): EnvConfig => {
  const env = import.meta.env.MODE || 'development'
  
  switch (env) {
    case 'production':
      return prodConfig
    case 'test':
      return testConfig
    case 'development':
    default:
      return devConfig
  }
}

export const envConfig = getEnvConfig()
export default envConfig
