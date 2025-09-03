import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import i18n from './i18n'
import 'lib-flexible' // 引入 lib-flexible
import './style.less'
import App from './App.vue'
import { userLogin, getBasicInfo, getUserInfo } from './api/home'
import { useBasicStore } from './stores/basic'
import { useUserStore } from './stores/user'

// 导入完整的 Vant 库以支持 showToast 等函数
import Vant from 'vant'
import 'vant/lib/index.css'

// 类型定义
interface LoginResult {
  data: {
    token: string
    [key: string]: any
  }
}

interface BasicStore {
  setBasicInfo: (data: any) => void
  basicInfo: any
}

interface UserStore {
  setUserInfo: (user: any, isSignin: boolean) => void
  userInfo: any
}

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(i18n)
app.use(Vant) // 使用完整的 Vant 库

// 应用启动时调用接口
const initApp = async () => {
  try {
    // 初始化各个store
    const basicStore = useBasicStore() as BasicStore
    const userStore = useUserStore() as UserStore

    // 登录并获取token
    const loginResult = await handleLogin()

    // 获取基础信息（不依赖登录状态）
    await handleBasicInfo(basicStore)

    // 如果登录成功，获取用户信息
    if (loginResult?.data?.token) {
      await handleUserInfo(loginResult.data.token, userStore)
    } else {
      console.log('登录失败，无法获取用户信息')
    }
  } catch (error) {
    console.log('应用启动时发生未知错误:', error)

  }
}

// 处理登录逻辑
const handleLogin = async (): Promise<LoginResult | null> => {
  const loginData = 'user=%7B%22id%22%3A7879637693%2C%22first_name%22%3A%22%E5%BE%AE%E9%A3%8E%22%2C%22last_name%22%3A%22%22%2C%22username%22%3A%22biusigma%22%2C%22language_code%22%3A%22zh-hans%22%2C%22is_premium%22%3Atrue%2C%22photo_url%22%3A%22https%3A%5C%2F%5C%2Ft.me%5C%2Fi%5C%2Fuserpic%5C%2F320%5C%2FXpdHC-EvAzNHEFcsln1S12XHJv4HXpelkMfVeLOjpEsb8Gk9z2TYrg2e8.svg%22%7D&chat_instance=-5105813076167680695&chat_type=private&auth_date=1756740708&signature=i-NjwEJ0KxPadxErxvd3EDBJySwYcvRnXwmAlZ2qwIpHTGtFISabAdB-uO7mRE-uYnnIdNy06Vn1HnGqJiR8Cg&hash=06737c12b3639d1ae2db56be8cffe79ffe0fdd10eaeb2d698c03efbcc80a7d34'

  try {
    const result = await userLogin({ data: loginData })
    console.log('应用启动时登录成功:', result)
    return result
  } catch (error) {
    console.log('登录接口调用失败:', error)
    return null
  }
}

// 处理基础信息获取
const handleBasicInfo = async (basicStore: BasicStore): Promise<void> => {
  try {
    const result = await getBasicInfo()
    console.log('应用启动时获取基础信息成功:', result)

    basicStore.setBasicInfo(result.data)
    console.log('基础信息已存入store:', basicStore.basicInfo)
  } catch (error) {
    console.log('获取基础信息失败:', error)
  }
}

// 处理用户信息获取
const handleUserInfo = async (token: string, userStore: UserStore): Promise<void> => {
  try {
    // 存储token
    localStorage.setItem('token', token)
    console.log('Token已存入缓存:', token)

    // 等待token存储完成
    await new Promise(resolve => setTimeout(resolve, 100))

    // 获取用户信息
    const result = await getUserInfo()
    console.log('应用启动时获取用户信息成功:', result)

    const userData = result.data
    userStore.setUserInfo(userData.user, userData.isSignin)
    console.log('用户信息已存入store:', userStore.userInfo)
  } catch (error) {
    console.log('获取用户信息失败:', error)
  }
}

// 调用初始化接口
initApp()

app.mount('#app')

