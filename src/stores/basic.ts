import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { BasicInfoResponse } from '../types/api'
import type { Girl } from '../types/api'

export const useBasicStore = defineStore('basic', () => {
  // 基础信息状态
  const basicInfo = ref<BasicInfoResponse['data'] | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  
  // 女孩数据状态
  const girlsList = ref<Girl[]>([])
  const hasInitialGirlsData = ref(false)

  // 计算属性
  const bannerList = computed(() => basicInfo.value?.bannerList || [])
  const bannerUrls = computed(() => basicInfo.value?.bannerList?.map(banner => banner.url) || [])
  const noticeContent = computed(() => basicInfo.value?.notice_content || '')
  const noticePopupEnabled = computed(() => basicInfo.value?.notice_popup_enabled || false)
  const customerServiceAddress = computed(() => basicInfo.value?.customer_service_address || '')
  const paymentInfo = computed(() => basicInfo.value?.payment_info || { 
    enabled: false,
    wallet_bit: '',
    wallet_erc20: '',
    wallet_trc20: ''
  })
  const technicalSub = computed(() => basicInfo.value?.technical_sub || '')
  const technicalSupport = computed(() => basicInfo.value?.technical_support || '')
  
  // 女孩数据计算属性
  const totalGirlsCount = computed(() => girlsList.value.length)
  const firstGirl = computed(() => girlsList.value[0] || null)

  // 设置基础信息
  const setBasicInfo = (data: BasicInfoResponse['data']) => {
    basicInfo.value = data
    error.value = null
  }
  
  // 设置女孩数据
  const setGirlsList = (girls: Girl[]) => {
    girlsList.value = girls
    hasInitialGirlsData.value = true
    error.value = null
  }
  
  // 添加女孩数据（用于分页加载）
  const addGirls = (girls: Girl[]) => {
    girlsList.value.push(...girls)
  }
  
  // 清空女孩数据
  const clearGirlsList = () => {
    girlsList.value = []
    hasInitialGirlsData.value = false
  }
  
  // 检查是否已有初始女孩数据
  const hasGirlsData = () => hasInitialGirlsData.value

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
    
    // 女孩数据状态
    girlsList,
    hasInitialGirlsData,
    
    // 计算属性
    bannerList,
    bannerUrls,
    noticeContent,
    noticePopupEnabled,
    customerServiceAddress,
    paymentInfo,
    technicalSub,
    technicalSupport,
    
    // 女孩数据计算属性
    totalGirlsCount,
    firstGirl,
    
    // 方法
    setBasicInfo,
    setLoading,
    setError,
    clearBasicInfo,
    
    // 女孩数据方法
    setGirlsList,
    addGirls,
    clearGirlsList,
    hasGirlsData
  }
})
