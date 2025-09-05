<template>
    <div class="page-container">
        <!-- 导航栏 -->
        <van-nav-bar title="充值" left-arrow @click-left="handleBack" class="custom-nav-bar" />

        <!-- 页面内容 -->
        <main class="page-content">


            <!-- 充值金额选择 -->
            <div class="recharge-section">
                <div class="section-title">请输入充值金额</div>

                <!-- 金额输入框 -->
                <div class="amount-input-container">
                    <input v-model="customAmount" type="number" placeholder="输入金额" class="amount-input"
                        @input="handleCustomInput" />
                    <span class="currency-unit">USDT</span>
                </div>

                <!-- 快速选择按钮 -->
                <div class="quick-amount-buttons">
                    <div v-for="amount in quickAmounts" :key="amount"
                        :class="['quick-amount-btn', { active: selectedAmount === amount }]"
                        @click="selectAmount(amount)">
                        {{ amount }}U
                    </div>
                </div>
            </div>

            <!-- 支付网络选择 - 只在有可用网络时显示 -->
            <div v-if="paymentNetworks.length > 0" class="payment-network-section">
                <div class="section-title">选择支付网络</div>

                <!-- 网络选择按钮 -->
                <div class="network-buttons">
                    <div v-for="network in paymentNetworks" :key="network.key"
                        :class="['network-btn', { active: selectedNetwork === network.key }]"
                        @click="selectNetwork(network.key)">
                        <div class="network-icon">
                            <img :src="network.icon" :alt="network.name" />
                        </div>
                        <div class="network-name">{{ network.name }}</div>
                    </div>
                </div>
            </div>

        </main>

        <!-- 充值按钮 - 固定在底部 -->
        <div class="recharge-button-container">
            <div :class="['recharge-button', { disabled: !isButtonEnabled }]"
                @click="isButtonEnabled ? handleRecharge() : null">
                确定
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBasicStore } from '@/stores/basic'
// 导入图片资源
import bitIcon from '@/assets/images/bit.webp'
import ercIcon from '@/assets/images/erc.webp'
import trcIcon from '@/assets/images/trc.webp'

const router = useRouter()
const basicStore = useBasicStore()

// 返回上一页
const handleBack = () => {
    history.back()
}



// 快速选择金额
const quickAmounts = ref([10, 100, 500, 1000])

// 选中的金额
const selectedAmount = ref(0)

// 自定义金额
const customAmount = ref('')

// 支付网络选项 - 根据基础信息动态生成
const paymentNetworks = computed(() => {
    const paymentInfo = basicStore.paymentInfo
    if (!paymentInfo || typeof paymentInfo === 'string' || 'msg' in paymentInfo) {
        return []
    }

    const networks = []

    // 只有当地址不为空时才添加对应的网络选项
    if (paymentInfo.wallet_bit && paymentInfo.wallet_bit.trim()) {
        networks.push({ key: 'BTC', icon: bitIcon, name: 'BTC网络' })
    }

    if (paymentInfo.wallet_erc20 && paymentInfo.wallet_erc20.trim()) {
        networks.push({ key: 'ERC20', icon: ercIcon, name: 'ERC20' })
    }

    if (paymentInfo.wallet_trc20 && paymentInfo.wallet_trc20.trim()) {
        networks.push({ key: 'TRC20', icon: trcIcon, name: 'TRC20' })
    }

    return networks
})

// 选中的支付网络 - 默认选择第一个可用的网络
const selectedNetwork = ref('')

// 监听支付网络变化，设置默认值
const setDefaultNetwork = () => {
    if (paymentNetworks.value.length > 0) {
        selectedNetwork.value = paymentNetworks.value[0].key
    }
}

// 充值功能开关 - 从基础信息获取
const rechargeEnabled = computed(() => {
    const enabled = basicStore.paymentInfo?.enabled
    return enabled
})

// 计算按钮是否可点击
const isButtonEnabled = computed(() => {
    return rechargeEnabled.value && selectedAmount.value > 0
})

// 选择金额
const selectAmount = (amount: number) => {
    selectedAmount.value = amount
    customAmount.value = amount.toString()
}

// 选择支付网络
const selectNetwork = (key: string) => {
    selectedNetwork.value = key
}

// 处理自定义输入
const handleCustomInput = () => {
    if (customAmount.value) {
        selectedAmount.value = Number(customAmount.value)
    } else {
        selectedAmount.value = 0
    }
}

// 处理充值
const handleRecharge = () => {
    console.log('充值金额:', selectedAmount.value)
    console.log('支付网络:', selectedNetwork.value)

    // 跳转到充值确认页面，传递金额和支付网络信息
    router.push({
        path: '/recharge-confirm',
        query: {
            amount: selectedAmount.value,
            network: selectedNetwork.value
        }
    })
}

// 页面加载完成后初始化默认网络
onMounted(() => {
    setDefaultNetwork()
})
</script>

<style lang="less" scoped>
.page-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: linear-gradient(180deg, #EFF1FE 0%, #EFF1FE 30%, rgba(239, 241, 254, 0.8) 60%, rgba(239, 241, 254, 0.6) 80%, rgba(239, 241, 254, 0.3) 100%);
    width: 100%;
    position: relative;
}

.page-container::before {
    content: '';
    position: absolute;
    top: 0;
    height: 7.36rem;
    background: url("@/assets/images/topbg.webp") no-repeat 100% 100%;
    background-size: 100% 100%;
    pointer-events: none;
    width: 100%;
}

.page-content {
    flex: 1;
    overflow-y: auto;
    padding: .4rem;
    padding-bottom: .4rem;
    position: relative;
    z-index: 1;
}

// 导航栏样式
.custom-nav-bar {
    background: transparent;
    position: relative;
    z-index: 2;

    :deep(.van-nav-bar__title) {
        font-weight: 600;
        font-size: .48rem; // 增大导航栏标题字体
        font-family: YouSheBiaoTiHei;
    }

    :deep(.van-nav-bar__left .van-icon) {
        color: #000;
        font-size: .48rem; // 增大返回箭头图标
    }

    // 移除 Vant 导航栏默认的底部边框
    &::after {
        border-bottom-width: 0 !important;
    }
}



// 充值金额选择
.recharge-section {
    background: #FFFFFF;
    border-radius: .27rem;
    padding: .53rem;
    margin-bottom: .4rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.section-title {
    font-size: .37rem;
    font-weight: 500;
    color: #33384B;
    margin-bottom: .43rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

// 金额输入框容器
.amount-input-container {
    position: relative;
    margin-bottom: .43rem;
}

.amount-input {
    width: 100%;
    height: 1.33rem;
    background: #F5F5F5;
    border: none;
    border-radius: .27rem;
    padding: 0 .43rem;
    padding-right: 2rem;
    font-size: .48rem; // 增大输入框字体
    color: #33384B;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    outline: none;

    &::placeholder {
        color: #9CA3AF;
    }

    &:focus {
        background: #F0F0F0;
    }
}

.currency-unit {
    position: absolute;
    right: .43rem;
    top: 50%;
    transform: translateY(-50%);
    font-size: .43rem;
    color: #33384B;
    font-weight: 500;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

// 快速选择按钮
.quick-amount-buttons {
    display: flex;
    gap: .32rem;
    justify-content: space-between;
}

.quick-amount-btn {
    flex: 1;
    height: 1.07rem;
    background: #FFFFFF;
    border: 1px solid #E5E7EB;
    border-radius: .27rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    font-size: .37rem;
    color: #33384B;
    font-family: 'PingFang', 'PingFang SC', sans-serif;

    &:active {
        transform: scale(0.95);
    }

    &.active {
        border-color: #EA3EC5;
        background: rgba(234, 62, 197, 0.05);
        color: #EA3EC5;
    }
}



// 支付网络选择
.payment-network-section {
    background: #FFFFFF;
    border-radius: .27rem;
    padding: .53rem;
    margin-bottom: .4rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.network-buttons {
    display: flex;
    flex-direction: column;
    gap: .32rem;
}

.network-btn {
    display: flex;
    align-items: center;
    padding: .43rem;
    background: #F5F5F5;
    border-radius: .27rem;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    border: 1px solid #E5E7EB;
}

.network-btn.active {
    border-color: #EA3EC5;
    background: rgba(234, 62, 197, 0.05);
    color: #EA3EC5;
}

.network-icon {
    font-size: .43rem;
    font-weight: bold;
    margin-right: .27rem;

    img {
        width: .43rem;
        height: .43rem;
        object-fit: contain;
    }
}

.network-name {
    font-size: .37rem;
    font-weight: 500;
    color: #33384B;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}



// 充值按钮容器
.recharge-button-container {
    padding: 0 .4rem .4rem .4rem;
}

// 充值按钮
.recharge-button {
    background: linear-gradient(180deg, #EA3EC5 0%, #F573B2 100%);
    color: #fff;
    text-align: center;
    padding: .32rem .43rem;
    border-radius: .4rem;
    font-size: .37rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    border: none;
    font-family: 'PingFang', 'PingFang SC', sans-serif;

    &:active {
        transform: scale(0.95);
        background: #E5E7EB;
    }

    &.disabled {
        background: #E5E7EB;
        color: #9CA3AF;
        cursor: not-allowed;

        &:active {
            transform: none;
        }
    }
}
</style>
