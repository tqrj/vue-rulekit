import { useI18n } from 'vue-i18n'
import { SUPPORT_LOCALES, type SupportedLocale } from '@/i18n'

/**
 * 语言管理工具
 */
export const useLanguage = () => {
  const { locale, t } = useI18n()

  /**
   * 切换语言
   * @param newLocale 新的语言代码
   */
  const switchLanguage = (newLocale: SupportedLocale) => {
    locale.value = newLocale
    localStorage.setItem('locale', newLocale)
  }

  /**
   * 获取当前语言
   */
  const getCurrentLanguage = (): SupportedLocale => {
    return locale.value as SupportedLocale
  }

  /**
   * 获取支持的语言列表
   */
  const getSupportedLanguages = () => {
    return SUPPORT_LOCALES.map(code => ({
      code,
      name: getLanguageName(code)
    }))
  }

  /**
   * 获取语言名称
   * @param code 语言代码
   */
  const getLanguageName = (code: SupportedLocale): string => {
    const languageNames = {
      'zh-CN': '中文',
      'en-US': 'English'
    }
    return languageNames[code] || code
  }

  /**
   * 检查是否为中文
   */
  const isChinese = () => {
    return locale.value === 'zh-CN'
  }

  /**
   * 检查是否为英文
   */
  const isEnglish = () => {
    return locale.value === 'en-US'
  }

  return {
    locale,
    t,
    switchLanguage,
    getCurrentLanguage,
    getSupportedLanguages,
    getLanguageName,
    isChinese,
    isEnglish
  }
}
