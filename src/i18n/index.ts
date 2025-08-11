import { createI18n } from 'vue-i18n'

// 导入语言包
import zhCN from './locales/zh-CN'
import enUS from './locales/en-US'

// 支持的语言列表
export const SUPPORT_LOCALES = ['zh-CN', 'en-US'] as const
export type SupportedLocale = typeof SUPPORT_LOCALES[number]

// 默认语言
const DEFAULT_LOCALE: SupportedLocale = 'zh-CN'

// 获取浏览器语言
const getBrowserLocale = (): SupportedLocale => {
  const browserLocale = navigator.language
  if (browserLocale.startsWith('zh')) {
    return 'zh-CN'
  }
  return 'en-US'
}

// 获取存储的语言
const getStoredLocale = (): SupportedLocale | null => {
  const stored = localStorage.getItem('locale')
  return stored && SUPPORT_LOCALES.includes(stored as SupportedLocale) 
    ? stored as SupportedLocale 
    : null
}

// 创建 i18n 实例
const i18n = createI18n({
  legacy: false, // 使用 Composition API 模式
  locale: getStoredLocale() || getBrowserLocale() || DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS
  }
})

export default i18n
