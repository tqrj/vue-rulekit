import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { VipPackage } from '@/types/api'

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

  // 方法
  const setVipPackages = (packages: VipPackage[]) => {
    vipPackages.value = packages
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
    clearVipPackages
  }
})
