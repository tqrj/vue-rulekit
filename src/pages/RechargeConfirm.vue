<template>
    <div class="page-container">
        <van-nav-bar title="充值确认" left-arrow @click-left="handleBack" class="custom-nav-bar" />
        <main class="page-content">
            <div class="amount-section">
                <div class="amount-title">充值金额</div>
                <div class="amount-value">{{ rechargeAmount }} USDT</div>
            </div>

            <!-- 支付信息卡片 -->
            <div class="payment-section">
                <div class="section-title">支付信息</div>

                <!-- 二维码区域 -->
                <div class="qr-section">
                    <div class="qr-container">
                        <div class="qr-code">
                            <div class="qr-placeholder">
                                <van-icon name="qr" size="2rem" color="#EA3EC5" />
                                <div class="qr-text">二维码</div>
                            </div>
                        </div>
                        <div class="qr-tip">请使用TRC20网络扫码支付</div>
                    </div>
                </div>

                <!-- 支付地址 -->
                <div class="address-section">
                    <div class="address-title">支付地址</div>
                    <div class="address-container">
                        <div class="address-text">{{ trcAddress }}</div>
                        <div class="copy-btn" @click="copyAddress">
                            <van-icon name="copy-o" />
                            复制
                        </div>
                    </div>
                </div>

                <!-- 支付说明 -->
                <div class="payment-tips">
                    <div class="tips-title">支付说明</div>
                    <div class="tips-list">
                        <div class="tip-item">
                            <van-icon name="info-o" />
                            <span>请确保使用TRC20网络进行转账</span>
                        </div>
                        <div class="tip-item">
                            <van-icon name="info-o" />
                            <span>转账金额必须与订单金额完全一致</span>
                        </div>
                        <div class="tip-item">
                            <van-icon name="info-o" />
                            <span>转账成功后，余额将在1-3分钟内到账</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 订单信息 -->
            <div class="order-section">
                <div class="section-title">订单信息</div>
                <div class="order-info">
                    <div class="order-item">
                        <span class="order-label">订单号</span>
                        <span class="order-value">{{ orderNumber }}</span>
                    </div>
                    <div class="order-item">
                        <span class="order-label">创建时间</span>
                        <span class="order-value">{{ createTime }}</span>
                    </div>
                    <div class="order-item">
                        <span class="order-label">支付状态</span>
                        <span class="order-status">待支付</span>
                    </div>
                </div>
            </div>


        </main>
        <!-- 操作按钮 -->
        <div class="action-buttons">
            <div class="refresh-btn" @click="refreshOrder">
                <van-icon name="success" />
                我已支付
            </div>
            <div class="cancel-btn" @click="cancelOrder">
                取消订单
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const rechargeAmount = ref(Number(route.query.amount) || 0)
const trcAddress = ref('TRC7nYFEjK9X85UpgrJgTm3ehvFwujBMMS')
const orderNumber = ref('')
const createTime = ref('')

const handleBack = () => history.back()

const copyAddress = async () => {
    try {
        await navigator.clipboard.writeText(trcAddress.value)
        console.log('地址已复制到剪贴板')
    } catch (err) {
        console.error('复制失败:', err)
    }
}

const generateOrderNumber = () => {
    const timestamp = Date.now()
    const random = Math.floor(Math.random() * 1000)
    orderNumber.value = `R${timestamp}${random}`
}

const formatTime = () => {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const seconds = String(now.getSeconds()).padStart(2, '0')
    createTime.value = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

const refreshOrder = () => console.log('刷新订单状态')
const cancelOrder = () => router.push('/recharge')

onMounted(() => {
    generateOrderNumber()
    formatTime()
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

    &::after {
        border-bottom-width: 0 !important;
    }
}

.amount-section {
    background: linear-gradient(180deg, #EA3EC5 0%, #F573B2 100%);
    border-radius: .51rem;
    padding: .8rem;
    margin: .4rem 0;
    text-align: center;
    color: #FFFFFF;
}

.amount-title {
    font-size: .32rem;
    opacity: 0.9;
    margin-bottom: .27rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.amount-value {
    font-size: .8rem;
    font-weight: 600;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

// 支付信息卡片
.payment-section {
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

// 二维码区域
.qr-section {
    margin-bottom: .53rem;
}

.qr-container {
    text-align: center;
}

.qr-code {
    width: 6.4rem;
    height: 6.4rem;
    margin: 0 auto .32rem;
    border: 2px solid #E2E5F8;
    border-radius: .27rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #F8F9FA;
}

.qr-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .27rem;
}

.qr-text {
    font-size: .32rem;
    color: #9CA3AF;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.qr-tip {
    font-size: .29rem;
    color: #6B7280;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

// 地址区域
.address-section {
    margin-bottom: .53rem;
}

.address-title {
    font-size: .32rem;
    color: #33384B;
    margin-bottom: .27rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.address-container {
    display: flex;
    align-items: center;
    gap: .27rem;
    background: #F5F5F5;
    border-radius: .27rem;
    padding: .32rem;
}

.address-text {
    flex: 1;
    font-size: .29rem;
    color: #33384B;
    word-break: break-all;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.copy-btn {
    display: flex;
    align-items: center;
    gap: .11rem;
    padding: .16rem .27rem;
    background: #EA3EC5;
    color: #FFFFFF;
    border-radius: .21rem;
    font-size: .27rem;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    font-family: 'PingFang', 'PingFang SC', sans-serif;

    &:active {
        transform: scale(0.95);
    }
}

// 支付说明
.payment-tips {
    margin-bottom: .53rem;
}

.tips-title {
    font-size: .32rem;
    color: #33384B;
    margin-bottom: .27rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.tips-list {
    display: flex;
    flex-direction: column;
    gap: .21rem;
}

.tip-item {
    display: flex;
    align-items: flex-start;
    gap: .16rem;
    font-size: .29rem;
    color: #6B7280;
    font-family: 'PingFang', 'PingFang SC', sans-serif;

    .van-icon {
        margin-top: .05rem;
        color: #EA3EC5;
    }
}

// 订单信息
.order-section {
    background: #FFFFFF;
    border-radius: .51rem;
    padding: .53rem;
    margin-bottom: .4rem;
}

.order-info {
    display: flex;
    flex-direction: column;
    gap: .32rem;
}

.order-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.order-label {
    font-size: .32rem;
    color: #6B7280;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.order-value {
    font-size: .32rem;
    color: #33384B;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.order-status {
    font-size: .32rem;
    color: #EA3EC5;
    font-weight: 500;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

// 操作按钮
.action-buttons {
    display: flex;
    gap: .32rem;
    padding:  .4rem;
}

.refresh-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: .16rem;
    height: 1.07rem;
    background: linear-gradient(180deg, #EA3EC5 0%, #F573B2 100%);
    border: none;
    border-radius: .53rem;
    font-size: .37rem;
    color: #FFFFFF;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    font-family: 'PingFang', 'PingFang SC', sans-serif;

    &:active {
        transform: scale(0.95);
        background: linear-gradient(180deg, #D032A8 0%, #E065A0 100%);
    }
}

.cancel-btn {
    flex: 1;
    height: 1.07rem;
    background: #FFFFFF;
    border: 1px solid #E5E7EB;
    border-radius: .53rem;
    font-size: .37rem;
    color: #33384B;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    text-align: center;
    line-height: 1.07rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;

    &:active {
        transform: scale(0.95);
        background: #F5F5F5;
    }
}
</style>
