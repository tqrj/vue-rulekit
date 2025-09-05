<template>
    <div class="page-header-avatar">
        <div class="page-header-avatar-box">
            <div class="page-header-avatar-img">
                <img :src="userStore.avatar || meinvIcon" >
                <div class="page-header-right-huangguan">
                    <img :src="huangguanIcon" alt="">
                </div>
            </div>
        </div>
        <div class="vip-box"  >
            <div class="vip-box-item">vip{{ userStore.vipLevel }}</div>
        </div>
        <div class="page-header-avatar-name">
            {{ userStore.nickName || userStore.username || '用户名' }}
        </div>
        <div class="page-header-avatar-id">
            ID: {{ userStore.uid || '--' }}
        </div>
        <div class="wallet-box">
            <div class="wallet-left">
                <img :src="walletleftIcon" class="wallet-left-img" alt="">
            </div>
            <div class="wallet-center">
                <div class="wallet-center-wallet">
                    我的钱包
                </div>
                <div class="wallet-center-money">
                    {{ userStore.balance || '0.00' }}U
                </div>
            </div>
            <div class="wallet-right">
                <div class="wallet-right-item" @click="handleRecharge">
                    充值
                </div>
                <div class="wallet-right-detail" @click="handleDetail">
                    明细
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import meinvIcon from '@/assets/images/meinv.webp'
import huangguanIcon from '@/assets/images/huangguan.webp'
import walletleftIcon from '@/assets/images/walletleft.webp'

const userStore = useUserStore()

const emit = defineEmits<{
    recharge: []
    detail: []
}>()

const handleRecharge = () => {
    emit('recharge')
}

const handleDetail = () => {
    emit('detail')
}
</script>

<style lang="less" scoped>
.page-header-avatar {
            background: url("@/assets/images/userbg.webp") no-repeat center top;
    background-size: 100% 100%;
    width: 100%;
    margin-top: 2.4rem;
    min-height: 4.03rem;
    position: relative;
    border-top: 1px solid transparent;
}

.page-header-avatar-box {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translate(-50%, -50%);
}

.page-header-avatar-img {
    width: 1.81rem;
    height: 1.81rem;
    border-radius: 100%;
    border: 3px solid #fff;
    margin: 0 auto;
    position: relative;

    img {
        width: 100%;
        height: 100%;
        border-radius: 100%;
        object-fit: cover;
    }
}

.page-header-right-huangguan {
    position: absolute;
    right: -0.24rem;
    top: -0.35rem;
    transform: rotate(7deg);
    width: .72rem;
    height: .64rem;
}

.vip-box {
    width: 1.04rem;
    height: .4rem;
            background-image: url(/src/assets/images/vip.webp);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
    margin: 0 auto;
    margin-top: 1.04rem;
    text-align: center;

    .vip-box-item {
        font-size: .24rem;
        color: #FDFF60;
        padding-left: .27rem;
    }
}

.page-header-avatar-name {
    font-weight: 500;
    font-size: .37rem;
    color: #FFFFFF;
    text-align: center;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    margin-top: .13rem;
}

.page-header-avatar-id {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .27rem;
    color: rgba(255, 255, 255, 0.5);
    text-align: center;
    margin-top: .16rem;
}

.wallet-box {
            background-image: url(/src/assets/images/wallet.webp);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
    width: calc(100% - .64rem);
    height: 2.08rem;
    margin: 0 auto;
    left: 50%;
    bottom: -50%;
    transform: translate(-50%, -50%);
    position: absolute;
    display: flex;
    align-items: center;
}

.wallet-left {
    width: 1.17rem;
    height: 1.07rem;
    background: #FFFFFF;
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    border-radius: .37rem .37rem .37rem .91rem;
    opacity: 0.7;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: .64rem;

    .wallet-left-img {
        width: .48rem;
        height: .59rem;
    }
}

.wallet-center {
    margin-left: .27rem;
}

.wallet-center-wallet {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .29rem;
    color: #33384B;
}

.wallet-center-money {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: .4rem;
    color: #EB57C8;
    margin-top: .11rem;
}

.wallet-right {
    margin-left: auto;
    margin-right: .64rem;
    text-align: center;
}

.wallet-right-item {
    height: .53rem;
    background: linear-gradient(180deg, #EA3EC5 0%, #F573B2 100%);
    border-radius: .32rem;
    padding: 0 .48rem;
    font-weight: 500;
    font-size: .29rem;
    color: #FFFFFF;
    line-height: 0.53rem;
    text-align: center;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(234, 62, 197, 0.3);
    }
}

.wallet-right-detail {
    margin-top: .21rem;
    font-weight: 400;
    font-size: .24rem;
    color: #EB57C8;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        color: #EA3EC5;
        transform: translateY(-1px);
    }
}
</style>
