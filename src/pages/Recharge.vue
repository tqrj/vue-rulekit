<template>
    <div class="page-container">
        <!-- 导航栏 -->
        <van-nav-bar 
            title="充值" 
            left-arrow 
            @click-left="handleBack" 
            class="custom-nav-bar"
        />
        
        <!-- 页面内容 -->
        <main class="page-content">
            <!-- 余额展示 -->
            <div class="balance-section">
                <div class="balance-title">当前余额</div>
                <div class="balance-amount">¥ {{ currentBalance }}</div>
            </div>

                         <!-- 充值金额选择 -->
             <div class="recharge-section">
                 <div class="section-title">请输入充值金额</div>
                 
                 <!-- 金额输入框 -->
                 <div class="amount-input-container">
                     <input 
                         v-model="customAmount" 
                         type="number" 
                         placeholder="输入金额"
                         class="amount-input"
                         @input="handleCustomInput"
                     />
                     <span class="currency-unit">USDT</span>
                 </div>
                 
                 <!-- 快速选择按钮 -->
                 <div class="quick-amount-buttons">
                     <div 
                         v-for="amount in quickAmounts" 
                         :key="amount"
                         :class="['quick-amount-btn', { active: selectedAmount === amount }]"
                         @click="selectAmount(amount)"
                     >
                         {{ amount }}U
                     </div>
                 </div>
             </div>

            

                         <!-- 充值按钮 -->
             <div class="recharge-button" @click="handleRecharge">
                 确定
             </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 返回上一页
const handleBack = () => {
    history.back()
}

// 当前余额
const currentBalance = ref(0.00)

// 快速选择金额
const quickAmounts = ref([10, 100, 500, 1000])

// 选中的金额
const selectedAmount = ref(0)

// 自定义金额
const customAmount = ref('')

// 选择金额
const selectAmount = (amount: number) => {
    selectedAmount.value = amount
    customAmount.value = amount.toString()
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
    // 跳转到充值确认页面
    router.push({
        path: '/recharge-confirm',
        query: { amount: selectedAmount.value }
    })
}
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
    background: url("@/assets/images/topbg.png") no-repeat 100% 100%;
    background-size: 100% 100%;
    pointer-events: none;
    width: 100%;
}

.page-content {
    flex: 1;
    overflow-y: auto;
    padding: 0 .4rem;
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
        font-size: .4rem;
        font-family: YouSheBiaoTiHei;
    }
    
    :deep(.van-nav-bar__left .van-icon) {
        color: #000;
    }
    
    // 移除 Vant 导航栏默认的底部边框
    &::after {
        border-bottom-width: 0 !important;
    }
}

// 余额展示
.balance-section {
    background: linear-gradient(180deg, #EA3EC5 0%, #F573B2 100%);
    border-radius: .51rem;
    padding: .8rem;
    margin: .4rem 0;
    text-align: center;
    color: #FFFFFF;
}

.balance-title {
    font-size: .32rem;
    opacity: 0.9;
    margin-bottom: .27rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.balance-amount {
    font-size: .8rem;
    font-weight: 600;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

// 充值金额选择
.recharge-section {
    background: #FFFFFF;
    border-radius: .51rem;
    padding: .53rem;
    margin-bottom: .4rem;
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
    font-size: .43rem;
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



// 充值按钮
.recharge-button {
    background: linear-gradient(180deg, #EA3EC5 0%, #F573B2 100%);
    color: #fff;
    text-align: center;
    padding: .43rem;
    border-radius: .53rem;
    font-size: .4rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    margin-bottom: .4rem;
    user-select: none;
    border: none;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    &:active {
        transform: scale(0.95);
        background: #E5E7EB;
    }
}
</style>
