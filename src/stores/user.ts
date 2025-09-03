import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '../types/api'

export const useUserStore = defineStore('user', () => {
  // 用户信息状态
  const userInfo = ref<UserInfo | null>(null)
  const isSignin = ref(false)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // 计算属性
  const username = computed(() => userInfo.value?.username || '')
  const nickName = computed(() => userInfo.value?.nickName || '')
  const avatar = computed(() => userInfo.value?.avatar || '')
  const balance = computed(() => userInfo.value?.balance || '0')
  const vipLevel = computed(() => userInfo.value?.vip_level || 0)
  const isVip = computed(() => vipLevel.value > 0)
  const uid = computed(() => userInfo.value?.UID || 0)

  // 设置用户信息
  const setUserInfo = (user: UserInfo, signinStatus: boolean) => {
    userInfo.value = user
    isSignin.value = signinStatus
    error.value = null
  }

  // 设置签到状态
  const setSignInStatus = (status: boolean) => {
    isSignin.value = status
  }

  // 设置加载状态
  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  // 设置错误信息
  const setError = (err: string | null) => {
    error.value = err
  }

  // 清空用户信息
  const clearUserInfo = () => {
    userInfo.value = null
    isSignin.value = false
    error.value = null
  }

  // 更新用户余额
  const updateBalance = (newBalance: string) => {
    if (userInfo.value) {
      userInfo.value.balance = newBalance
    }
  }

  // 更新VIP等级
  const updateVipLevel = (newLevel: number) => {
    if (userInfo.value) {
      userInfo.value.vip_level = newLevel
    }
  }

  return {
    // 状态
    userInfo,
    isSignin,
    isLoading,
    error,
    
    // 计算属性
    username,
    nickName,
    avatar,
    balance,
    vipLevel,
    isVip,
    uid,
    
    // 方法
    setUserInfo,
    setSignInStatus,
    setLoading,
    setError,
    clearUserInfo,
    updateBalance,
    updateVipLevel
  }
})
