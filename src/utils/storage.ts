// 本地存储工具函数

// 存储键名常量
export const STORAGE_KEYS = {
  ANNOUNCEMENT_READ: 'announcement_read',
  USER_PREFERENCES: 'user_preferences',
  THEME: 'theme',
  LANGUAGE: 'language'
} as const

// 检查是否支持本地存储
const isStorageSupported = (): boolean => {
  try {
    const test = '__storage_test__'
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return true
  } catch {
    return false
  }
}

// 设置存储项
export const setStorageItem = (key: string, value: any): void => {
  if (!isStorageSupported()) return
  
  try {
    const serializedValue = JSON.stringify(value)
    localStorage.setItem(key, serializedValue)
  } catch (error) {
    console.error('设置本地存储失败:', error)
  }
}

// 获取存储项
export const getStorageItem = <T = any>(key: string, defaultValue?: T): T | null => {
  if (!isStorageSupported()) return defaultValue || null
  
  try {
    const item = localStorage.getItem(key)
    if (item === null) return defaultValue || null
    return JSON.parse(item)
  } catch (error) {
    console.error('获取本地存储失败:', error)
    return defaultValue || null
  }
}

// 删除存储项
export const removeStorageItem = (key: string): void => {
  if (!isStorageSupported()) return
  
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('删除本地存储失败:', error)
  }
}

// 清空所有存储
export const clearStorage = (): void => {
  if (!isStorageSupported()) return
  
  try {
    localStorage.clear()
  } catch (error) {
    console.error('清空本地存储失败:', error)
  }
}

// 公告相关工具函数
export const announcementUtils = {
  // 检查是否已阅读公告
  isAnnouncementRead: (): boolean => {
    return getStorageItem(STORAGE_KEYS.ANNOUNCEMENT_READ, false) || false
  },
  
  // 标记公告为已读
  markAnnouncementAsRead: (): void => {
    setStorageItem(STORAGE_KEYS.ANNOUNCEMENT_READ, true)
  },
  
  // 重置公告阅读状态（用于测试）
  resetAnnouncementRead: (): void => {
    removeStorageItem(STORAGE_KEYS.ANNOUNCEMENT_READ)
  },
  
  // 强制显示公告（忽略阅读状态）
  forceShowAnnouncement: (): void => {
    removeStorageItem(STORAGE_KEYS.ANNOUNCEMENT_READ)
  },
  
  // 检查是否应该显示公告（支持不同策略）
  shouldShowAnnouncement: (strategy: 'always' | 'once' | 'daily' = 'always'): boolean => {
    switch (strategy) {
      case 'always':
        return true // 总是显示
      case 'once':
        return !announcementUtils.isAnnouncementRead() // 只显示一次
      case 'daily':
        const lastReadDate = getStorageItem('announcement_last_read_date', '') || ''
        const today = new Date().toDateString()
        return lastReadDate !== today // 每天显示一次
      default:
        return true
    }
  },
  
  // 标记每日公告为已读
  markDailyAnnouncementAsRead: (): void => {
    const today = new Date().toDateString()
    setStorageItem('announcement_last_read_date', today)
  }
}

// 用户偏好设置工具函数
export const preferenceUtils = {
  // 获取用户偏好设置
  getPreferences: (): Record<string, any> => {
    return getStorageItem(STORAGE_KEYS.USER_PREFERENCES, {}) || {}
  },
  
  // 设置用户偏好
  setPreference: (key: string, value: any): void => {
    const preferences = preferenceUtils.getPreferences()
    preferences[key] = value
    setStorageItem(STORAGE_KEYS.USER_PREFERENCES, preferences)
  },
  
  // 获取特定偏好设置
  getPreference: <T = any>(key: string, defaultValue?: T): T | null => {
    const preferences = preferenceUtils.getPreferences()
    return preferences[key] !== undefined ? preferences[key] : (defaultValue || null)
  }
}
