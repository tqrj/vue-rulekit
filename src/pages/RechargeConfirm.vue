<template>
    <div class="page-container">
        <van-nav-bar title="充值确认" left-arrow @click-left="handleBack" class="custom-nav-bar" />
        <main class="page-content">

            <!-- 支付信息卡片 -->
            <div class="payment-section">
                <div class="section-title">支付信息</div>

                <!-- 二维码区域 -->
                <div class="qr-section">
                    <div class="qr-container">
                        <div class="qr-code">
                            <div v-if="isGeneratingQR" class="qr-loading">
                                <van-icon name="loading" size="2rem" color="#EA3EC5" />
                                <div class="qr-text">生成中...</div>
                            </div>
                            <div v-else-if="qrCodeDataUrl" class="qr-image">
                                <img :src="qrCodeDataUrl" alt="支付二维码" />
                            </div>
                            <div v-else class="qr-placeholder">
                                <van-icon name="qr" size="2rem" color="#EA3EC5" />
                                <div class="qr-text">二维码</div>
                            </div>
                        </div>
                        <div class="qr-tip">请使用{{ networkName }}扫码支付</div>
                    </div>
                </div>

                <!-- 支付地址 -->
                <div class="address-section">
                    <div class="address-title">支付地址</div>
                    <div class="address-container">
                        <div class="address-text">{{ paymentAddress }}</div>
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
                            <span>请确保使用{{ networkName }}进行转账</span>
                        </div>
                        <div class="tip-item">
                            <van-icon name="info-o" />
                            <span>转账金额必须与订单金额完全一致</span>
                        </div>
                        <div class="tip-item">
                            <van-icon name="info-o" />
                            <span>转账成功后，余额将在1-30分钟内到账</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 订单信息 -->
            <div class="order-section">
                <div class="section-title">订单信息</div>
                <div class="order-info">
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
        <!-- 底部按钮 -->
        <div class="footer-wapper">
            <div class="footer-left" @click="handleCancelPayment">
                <div class="footer-left-title">取消支付</div>
            </div>
            <div class="footer-right" @click="handlePaymentComplete">
                我已支付
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useBasicStore } from '@/stores/basic'
import QRCode from 'qrcode'
import { showToast } from 'vant'

const route = useRoute()
const basicStore = useBasicStore()

const selectedNetwork = ref(route.query.network as string || 'TRC20')
const createTime = ref('')
const qrCodeDataUrl = ref('')
const isGeneratingQR = ref(false)

// 根据选择的网络获取对应的地址
const paymentAddress = computed(() => {
    const paymentInfo = basicStore.paymentInfo
    if (!paymentInfo || typeof paymentInfo === 'string' || 'msg' in paymentInfo) return ''

    switch (selectedNetwork.value) {
        case 'BTC':
            return paymentInfo.wallet_bit || ''
        case 'ERC20':
            return paymentInfo.wallet_erc20 || ''
        case 'TRC20':
            return paymentInfo.wallet_trc20 || ''
        default:
            return paymentInfo.wallet_trc20 || ''
    }
})

// 根据选择的网络获取网络名称
const networkName = computed(() => {
    switch (selectedNetwork.value) {
        case 'BTC':
            return 'BTC网络'
        case 'ERC20':
            return 'ERC20网络'
        case 'TRC20':
            return 'TRC20网络'
        default:
            return 'TRC20网络'
    }
})

// 生成二维码
const generateQRCode = async (address: string) => {
    if (!address) return

    try {
        isGeneratingQR.value = true
        const qrDataUrl = await QRCode.toDataURL(address, {
            width: 200,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        })
        qrCodeDataUrl.value = qrDataUrl
    } catch (error) {
        console.error('生成二维码失败:', error)
    } finally {
        isGeneratingQR.value = false
    }
}

// 监听支付地址变化，自动生成二维码
watch(paymentAddress, (newAddress) => {
    if (newAddress) {
        generateQRCode(newAddress)
    }
})

const handleBack = () => history.back()

const copyAddress = async () => {
    try {
        await navigator.clipboard.writeText(paymentAddress.value)
        showToast({
            message: '地址已复制到剪贴板',
            duration: 2000,
            position: 'bottom'
        })
    } catch (err) {
        console.error('复制失败:', err)
    }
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

// 取消支付
const handleCancelPayment = () => {
    history.back()
}

// 我已支付 - 打开客服链接
const handlePaymentComplete = () => {
    const paymentInfo = basicStore.basicInfo
    console.log(paymentInfo)
    if (paymentInfo && typeof paymentInfo === 'object' && 'customer_service_address' in paymentInfo && typeof paymentInfo.customer_service_address === 'string' && paymentInfo.customer_service_address) {
        // 打开新链接
        window.open(paymentInfo.customer_service_address, '_blank')
    } else {
        console.log('客服地址不存在')
    }
}

onMounted(() => {
    formatTime()
    // 如果已有支付地址，生成二维码
    if (paymentAddress.value) {
        generateQRCode(paymentAddress.value)
    }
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



// 支付信息卡片
.payment-section {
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

// 二维码区域
.qr-section {
    margin-bottom: .53rem;
}

.qr-container {
    text-align: center;
}

.qr-code {
    width: 4.8rem;
    height: 4.8rem;
    margin: 0 auto .32rem;
    border: 2px solid #E2E5F8;
    border-radius: .27rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #F8F9FA;
}

.qr-placeholder,
.qr-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .27rem;
}

.qr-image {
    display: flex;
    align-items: center;
    justify-content: center;

    img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: .13rem;
    }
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
    border-radius: .27rem;
    padding: .53rem;
    margin-bottom: .4rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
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

// 底部按钮
.footer-wapper {
    width: 100%;
    height: 1.87rem;
    background: #FFFFFF;
    border-radius: .51rem .51rem 0 0;
    box-shadow: 0px -2px 8px rgba(236, 69, 195, 0.3);
    z-index: 30;
    display: flex;
    align-items: center;
    padding: 0 .4rem;
    justify-content: space-between;
}

.footer-left {
    display: flex;
    align-items: center;
    margin-left: .29rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &:active {
        transform: scale(0.95);
    }

    .footer-left-title {
        font-weight: 400;
        font-size: .29rem;
        color: #8D919E;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        margin-left: .24rem;
    }
}

.footer-right {
    width: 6.32rem;
    height: 1.07rem;
    background: linear-gradient(180deg, #EA3EC5 0%, #F573B2 100%);
    border-radius: .53rem;
    text-align: center;
    line-height: 1.07rem;
    font-weight: 500;
    font-size: .4rem;
    color: #FFFFFF;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    font-family: 'PingFang', 'PingFang SC', sans-serif;

    &:active {
        transform: scale(0.95);
        background: linear-gradient(180deg, #D032A8 0%, #E065A0 100%);
    }

    &:hover {
        background: linear-gradient(180deg, #F045D5 0%, #F783C2 100%);
    }
}
</style>
