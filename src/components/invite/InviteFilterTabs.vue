<template>
    <div class="card-tabs">
        <div class="card-tab">
            <div class="card-tab-title">{{ invitationStats.invited_user_count || 0 }}人</div>
            <div class="card-tab-subtitle">累计邀请好友</div>
        </div>
        <div class="card-tab">
            <div class="card-tab-title">{{ invitationStats.total_recharge || '0' }}U</div>
            <div class="card-tab-subtitle">累计收益</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getInvitationStats } from '@/api/home'
import type { InvitationStats } from '@/types/api'

// 邀请统计数据
const invitationStats = ref<InvitationStats>({
  invited_user_count: 0,
  total_recharge: '0'
})

// 获取邀请统计数据
const fetchInvitationStats = async () => {
  try {
    const response = await getInvitationStats()
    if (response.code === 200) {
      invitationStats.value = response.data
      console.log('获取邀请统计成功:', response.data)
    }
  } catch (error) {
    console.error('获取邀请统计失败:', error)
  }
}

// 组件挂载时获取数据
onMounted(() => {
  fetchInvitationStats()
})
</script>

<style lang="less" scoped>
.card-tabs {
    margin-bottom: .53rem;
    display: flex;
    justify-content: space-between;
    /* 两端对齐 */
    gap: 10px;
    /* 可选：间距 */
    width: 100%;

    padding: 0 .4rem;
    margin-top: .37rem;
}

.card-tab {
    height: 2.19rem;
            background: url('@/assets/images/mx.webp') no-repeat center center;
    background-size: 100% 100%;
    flex: 1;
}

.card-tab:nth-child(2) {
            background: url('@/assets/images/sy.webp') no-repeat center center;
    background-size: 100% 100%;
}

.card-tab-title {
    font-family: YouSheBiaoTiHei;
    font-size: .53rem;
    color: #FFFFFF;
    padding: 0 .43rem;
    padding-top: .56rem;
    padding-bottom: .05rem;
}

.card-tab-subtitle {
    padding: 0 .43rem;
    font-family: PingFang, PingFang SC, sans-serif;
    font-weight: 400;
    font-size: .27rem;
    color: #ffffffa8;
}
</style>
