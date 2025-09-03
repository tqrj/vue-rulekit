import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { BasicInfoResponse } from '../types/api'

export const useBasicStore = defineStore('basic', () => {
  // 基础信息状态
  const basicInfo = ref<BasicInfoResponse['data'] | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // 计算属性
  const bannerList = computed(() => basicInfo.value?.bannerList || [])
  const noticeContent = computed(() => basicInfo.value?.notice_content || '')
  const noticePopupEnabled = computed(() => basicInfo.value?.notice_popup_enabled || false)
  const paymentInfo = computed(() => basicInfo.value?.payment_info || { msg: '' })

  // 设置基础信息
  const setBasicInfo = (data: BasicInfoResponse['data']) => {
    basicInfo.value = data
    error.value = null
  }

  // 设置加载状态
  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  // 设置错误信息
  const setError = (err: string | null) => {
    error.value = err
  }

  // 清空基础信息
  const clearBasicInfo = () => {
    basicInfo.value = null
    error.value = null
  }

  return {
    // 状态
    basicInfo,
    isLoading,
    error,
    
    // 计算属性
    bannerList,
    noticeContent,
    noticePopupEnabled,
    paymentInfo,
    
    // 方法
    setBasicInfo,
    setLoading,
    setError,
    clearBasicInfo
  }
})
