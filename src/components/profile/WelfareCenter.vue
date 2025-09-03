<template>
    <div class="welfare-center">
        <div class="welfare-title">福利中心</div>
        <div class="welfare-cards">
            <!-- 每日签到卡片 -->
            <div class="welfare-card sign-in-card">
                <img src="@/assets/images/sign.png" class="sign-in-img" alt="">
                <div class="card-content">
                    <h3 class="card-title">每日签到</h3>
                    <div class="card-description">
                        <p class="desc-line">每日来签到</p>
                        <p class="desc-line">VIP免费领</p>
                    </div>
                    <button class="card-button sign-in-btn" :class="{ 'signed-in': userStore.isSignin }"
                        @click="handleSignIn" :disabled="userStore.isSignin">
                        {{ getSignInButtonText() }}
                    </button>
                </div>
            </div>

            <!-- 幸运轮盘卡片 -->
            <div class="welfare-card lucky-wheel-card">
                <img src="@/assets/images/lucky.png" class="lucky-img" alt="">
                <div class="card-content">
                    <h3 class="card-title">幸运轮盘</h3>
                    <div class="card-description">
                        <p class="desc-line">最高奖励</p>
                        <p class="desc-line">888USDT</p>
                    </div>
                    <button class="card-button lucky-wheel-btn" @click="handleLuckyWheel">立即参与</button>
                </div>
            </div>

            <!-- VIP卡片 -->
            <div class="welfare-card vip-card">
                <img src="@/assets/images/vips.png" class="vip-img" alt="">
                <div class="card-content">
                    <h3 class="card-title">VIP</h3>
                    <div class="card-description">
                        <p class="desc-line">VIP首单6折</p>
                        <p class="desc-line">享更多福利</p>
                    </div>
                    <button class="card-button vip-btn" @click="handleVip">立即查看</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import { useUserStore } from '@/stores/user'
import { userSignIn } from '@/api/home'
import { showToast } from 'vant'

const userStore = useUserStore()
const isSigningIn = ref(false)

const emit = defineEmits<{
    signIn: []
    luckyWheel: []
    vip: []
}>()

const getSignInButtonText = () => {
    if (userStore.isSignin) {
        return '已签到'
    }
    if (isSigningIn.value) {
        return '签到中...'
    }
    return '立即签到'
}

const handleSignIn = async () => {
    // 如果已经签到，不执行任何操作
    if (userStore.isSignin) {
        return
    }
    try {
        isSigningIn.value = true

        // 调用签到接口
        const result = await userSignIn()

        // 无论成功与否都显示消息
        if (result.code === 200) {
            // 签到成功
            showToast({
                message: result.data.message,
                duration: 2000,
                position: 'bottom'
            })
            // 更新store中的签到状态
            userStore.setSignInStatus(true)
            // 触发父组件的签到事件
            emit('signIn')
        }
    } finally {
        isSigningIn.value = false
    }
}
const handleLuckyWheel = () => {
    emit('luckyWheel')
}

const handleVip = () => {
    emit('vip')
}
</script>

<style lang="less" scoped>
.welfare-center {
    padding: 0 .48rem;
    margin-top: 1.55rem;
}

.welfare-title {
    font-family: PingFangSC, PingFang SC;
    font-weight: 600;
    font-size: .4rem;
    color: #33384B;
    margin-bottom: .27rem;
}

.welfare-cards {
    display: flex;
    gap: .32rem;
    margin-top: .96rem;
}

.welfare-card {
    flex: 1;
    border: 1px solid #FFFFFF;
    border-radius: .37rem;
    position: relative;
    box-shadow: 0px .11rem .43rem rgba(0, 0, 0, 0.08);
    min-height: 3.12rem;
    display: flex;
    flex-direction: column;
    padding: 0 .43rem;
}

.sign-in-card {
    background: linear-gradient(180deg, #FFE4ED 0%, #FFFFFF 100%);
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    position: relative;

}

.lucky-wheel-card {
    background: linear-gradient(180deg, #EFD7FF 0%, #FFFFFF 100%);
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    position: relative;

}

.vip-card {
    background: linear-gradient(180deg, #FFE1CF 0%, #FFFFFF 100%);
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    position: relative;
}



.card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    position: relative;
    z-index: 1;
}

.card-title {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 600;
    font-size: .32rem;
    color: #33384B;
    text-align: center;
    margin-top: .69rem;
    margin-bottom: .13rem;
}

.card-description {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: .21rem;
}

.desc-line {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-size: .27rem;
    color: #FF4343;
    text-align: center;
}

.sign-in-card .desc-line {
    color: #FF4757;
}

.lucky-wheel-card .desc-line {
    color: #8A2BE2;
}

.vip-card .desc-line {
    color: #FF8C00;
}

.card-button {
    width: 100%;
    height: .64rem;
    border: none;
    border-radius: .32rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: .28rem;
    color: #FFFFFF;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.sign-in-btn {
    background: linear-gradient(180deg,
            rgba(255, 60, 32, 1) 0%,
            rgba(255, 136, 131, 1) 100%);

    &:hover:not(.signed-in) {
        transform: translateY(-2px);
        box-shadow: 0 4px .32rem rgba(255, 71, 87, 0.4);
    }

    // 已签到状态样式
    &.signed-in {
        background: #CCCCCC !important;
        color: #666666 !important;
        cursor: not-allowed !important;
        box-shadow: none !important;

        &:hover {
            transform: none !important;
            box-shadow: none !important;
        }
    }
}

.lucky-wheel-btn {
    background: linear-gradient(135deg, #8A2BE2 0%, #7B68EE 100%);

    &:hover {
        background: linear-gradient(135deg, #7B68EE 0%, #6A5ACD 100%);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(138, 43, 226, 0.4);
    }
}

.vip-btn {
    background: linear-gradient(135deg, #FF8C00 0%, #FF7F50 100%);

    &:hover {
        background: linear-gradient(135deg, #FF7F50 0%, #FF6347 100%);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(255, 140, 0, 0.4);
    }
}

.sign-in-img {
    width: 1.28rem;
    height: 1.2rem;
    position: absolute;
    top: 0;
    /* 顶部 */
    left: 50%;
    /* 水平方向到一半 */
    transform: translate(-50%, -50%);

    /* 再往左移自身宽度的一半，实现真正居中 */
}

.lucky-img {
    width: 1.28rem;
    height: 1.33rem;
    position: absolute;
    top: 0;
    left: 50%;
    transform: translate(-50%, -50%);
}

.vip-img {
    width: 1.6rem;
    height: 1.2rem;
    position: absolute;
    top: 0;
    left: 50%;
    transform: translate(-50%, -50%);
}
</style>
