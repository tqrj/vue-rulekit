<template>
    <div class="page-container">
        <main class="page-content">
            <div class="page-header">
                <UserProfile @recharge="handleRecharge" @detail="handleDetail" />

            </div>
            <!-- 福利中心 -->
            <WelfareCenter @sign-in="handleSignIn" @lucky-wheel="handleLuckyWheel" @vip="handleVip" />
            <!-- 邀请好友 -->
            <InviteCard @invite="handleInvite" />
            <!-- 设置菜单 -->
            <SettingsMenu @contact="handleContact" @help="handleHelp" @recharge="handleRechargeWithdraw"
                @community="handleCommunity" @support="handleSupport" />
        </main>
        <TabBar />
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import TabBar from '@/components/TabBar.vue'
import WelfareCenter from '@/components/profile/WelfareCenter.vue'
import UserProfile from '@/components/profile/UserProfile.vue'
import InviteCard from '@/components/profile/ProfileInviteCard.vue'
import SettingsMenu from '@/components/profile/SettingsMenu.vue'
import { getVipPackages } from '@/api/home'
import { useVipStore } from '@/stores/vip'

const router = useRouter()
const vipStore = useVipStore()

// 页面进入时获取VIP套餐
onMounted(async () => {
  try {
    // 获取VIP套餐
    const vipPackagesResult = await getVipPackages()
    
    console.log('Profile页面获取VIP套餐成功:', vipPackagesResult)
    
    // 将VIP套餐信息存储到store
    const vipPackages = vipPackagesResult.data
    vipStore.setVipPackages(vipPackages)
    
  } catch (error) {
    console.error('Profile页面获取VIP套餐失败:', error)
    if (error instanceof Error) {
      vipStore.setError(error.message)
    } else {
      vipStore.setError('获取VIP套餐失败')
    }
  } finally {
    vipStore.setLoading(false)
  }
})

// 处理每日签到
const handleSignIn = () => {
    console.log('每日签到')
}

// 处理幸运轮盘
const handleLuckyWheel = () => {
    console.log('幸运轮盘')
}

// 处理VIP
const handleVip = () => {
    console.log('VIP')
    // 跳转到VIP页面
    router.push('/vip')
}

// 处理充值
const handleRecharge = () => {
    console.log('充值')
    // 跳转到充值页面
    router.push('/recharge')
}

// 处理明细
const handleDetail = () => {
    console.log('明细')
    // 跳转到钱包明细页面
    router.push('/wallet-detail')
}

// 处理邀请
const handleInvite = () => {
    console.log('邀请好友')
    // 跳转到邀请明细页面
    router.push('/invite-detail')
}

// 处理联系我们
const handleContact = () => {
    console.log('联系我们')
}

// 处理帮助中心
const handleHelp = () => {
    console.log('帮助中心')
}

// 处理充值提现
const handleRechargeWithdraw = () => {
    console.log('充值提现')
    // 跳转到充值页面
    router.push('/recharge')
}

// 处理交流社群
const handleCommunity = () => {
    console.log('交流社群')
}

// 处理技术支持
const handleSupport = () => {
    console.log('技术支持')
}
</script>

<style lang="less" scoped>
.page-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #EFF1FE;
}

.page-content {
    flex: 1;
    overflow: auto;
    position: relative;
}

.page-container::before {
    content: '';
    position: absolute;
    top: 0;
    height: 7.36rem;
    background: url("@/assets/images/topbg.png") no-repeat 100% 100%;
    background-size: 100% 100%;
    pointer-events: none;
    width: 100%;
}

.page-header {
    background: url("@/assets/images/mybg.png") no-repeat center top;
    background-size: 100% 2.67rem;
    /* 宽100%，高120px */
    width: 100%;
    min-height: 3.2rem;
    border-top: 1px solid #EFF1FE;
}
</style>
