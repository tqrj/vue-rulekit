import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { VipPackage } from '@/types/api'

// 持久化存储的key
const VIP_PACKAGES_STORAGE_KEY = 'vip_packages'
const VIP_PACKAGES_TIMESTAMP_KEY = 'vip_packages_timestamp'
const VIP_PACKAGES_EXPIRE_TIME = 10 * 60 * 1000 // 10分钟过期

export const useVipStore = defineStore('vip', () => {
  // 状态
  const vipPackages = ref<VipPackage[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // 计算属性
  const sortedPackages = computed(() => {
    return [...vipPackages.value].sort((a, b) => a.sort_num - b.sort_num)
  })

  const popularPackage = computed(() => {
    return vipPackages.value.find(pkg => pkg.level === 2) // 铂金VIP作为推荐套餐
  })

  // 从localStorage加载VIP套餐数据
  const loadVipPackagesFromStorage = () => {
    try {
      const storedData = localStorage.getItem(VIP_PACKAGES_STORAGE_KEY)
      const timestamp = localStorage.getItem(VIP_PACKAGES_TIMESTAMP_KEY)
      
      if (storedData && timestamp) {
        const packages = JSON.parse(storedData) as VipPackage[]
        const lastUpdate = parseInt(timestamp)
        const now = Date.now()
        
        // 检查数据是否过期
        if (now - lastUpdate < VIP_PACKAGES_EXPIRE_TIME) {
          vipPackages.value = packages
          console.log('从localStorage加载VIP套餐数据:', packages.length, '个套餐')
          return true
        } else {
          console.log('VIP套餐数据已过期，需要重新获取')
          localStorage.removeItem(VIP_PACKAGES_STORAGE_KEY)
          localStorage.removeItem(VIP_PACKAGES_TIMESTAMP_KEY)
        }
      }
    } catch (error) {
      console.error('从localStorage加载VIP套餐数据失败:', error)
      // 清除损坏的数据
      localStorage.removeItem(VIP_PACKAGES_STORAGE_KEY)
      localStorage.removeItem(VIP_PACKAGES_TIMESTAMP_KEY)
    }
    return false
  }

  // 保存VIP套餐数据到localStorage
  const saveVipPackagesToStorage = (packages: VipPackage[]) => {
    try {
      localStorage.setItem(VIP_PACKAGES_STORAGE_KEY, JSON.stringify(packages))
      localStorage.setItem(VIP_PACKAGES_TIMESTAMP_KEY, Date.now().toString())
      console.log('VIP套餐数据已保存到localStorage:', packages.length, '个套餐')
    } catch (error) {
      console.error('保存VIP套餐数据到localStorage失败:', error)
    }
  }

  // 方法
  const setVipPackages = (packages: VipPackage[]) => {
    vipPackages.value = packages
    // 自动保存到localStorage
    saveVipPackagesToStorage(packages)
  }

  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  const setError = (err: string | null) => {
    error.value = err
  }

  const clearVipPackages = () => {
    vipPackages.value = []
    error.value = null
    // 清除localStorage中的数据
    localStorage.removeItem(VIP_PACKAGES_STORAGE_KEY)
    localStorage.removeItem(VIP_PACKAGES_TIMESTAMP_KEY)
  }

  // 检查是否需要刷新数据
  const shouldRefreshData = () => {
    const timestamp = localStorage.getItem(VIP_PACKAGES_TIMESTAMP_KEY)
    if (!timestamp) return true
    
    const lastUpdate = parseInt(timestamp)
    const now = Date.now()
    return (now - lastUpdate) >= VIP_PACKAGES_EXPIRE_TIME
  }

  // 初始化时自动加载数据
  const initializeStore = () => {
    loadVipPackagesFromStorage()
  }

  // 强制刷新VIP套餐数据（用于手动刷新）
  const forceRefreshPackages = async (fetchFunction: () => Promise<any>) => {
    try {
      setLoading(true)
      setError(null)
      
      const result = await fetchFunction()
      if (result.code === 200) {
        setVipPackages(result.data)
        console.log('强制刷新VIP套餐数据成功')
        return true
      } else {
        setError(result.msg || '刷新失败')
        return false
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '刷新失败'
      setError(errorMessage)
      console.error('强制刷新VIP套餐数据失败:', error)
      return false
    } finally {
      setLoading(false)
    }
  }

  return {
    // 状态
    vipPackages,
    isLoading,
    error,
    
    // 计算属性
    sortedPackages,
    popularPackage,
    
    // 方法
    setVipPackages,
    setLoading,
    setError,
    clearVipPackages,
    shouldRefreshData,
    initializeStore,
    loadVipPackagesFromStorage,
    forceRefreshPackages
  }
})
