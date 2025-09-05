<template>
    <div class="invite-card" @click="handleBtnShare">
        <div class="invite-content">
            <div class="invite-title">
                <span>喊上搭子来</span>
                <span>「赚」</span>
            </div>
            <div class="invite-subtitle">
                <span>奖励翻倍</span>
                <span>更热闹！</span>
            </div>
            <div class="invite-btn" @click="handleInvite">
                邀请明细
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
    invite: []
}>()

const handleInvite = () => {
    emit('invite')
}

const handleBtnShare = () => {
    emit('share')
}
</script>

<style lang="less" scoped>
.invite-card {
            background: url("@/assets/images/yq.webp") no-repeat center;
    background-size: cover;
    border-radius: .37rem;
    height: 2.91rem;
    position: relative;
    margin: .51rem auto;
}

.invite-content {
    position: relative;
    z-index: 1;
    height: 100%;

}

.invite-title {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    margin-left: 1.09rem;
    padding-top: .27rem;
}

.invite-title span:nth-child(1) {
    font-family: YouSheBiaoTiHei;
    font-size: .48rem;
    color: #FFFFFF;
    text-shadow: 0px 1px 2px #FF27BB;
}

.invite-title span:nth-child(2) {
    font-family: YouSheBiaoTiHei;
    font-size: .83rem;
    color: #FDFF60;
    text-shadow: 0px 1px 2px #FF27BB;
}

.invite-subtitle {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    margin-left: 35px;
}

.invite-subtitle span:nth-child(1) {
    font-family: YouSheBiaoTiHei;
    font-size: .72rem;
    color: #FFFFFF;
    text-shadow: 0px 1px 2px #FF27BB;
    margin-right: .05rem;
}

.invite-subtitle span:nth-child(2) {
    font-family: YouSheBiaoTiHei;
    font-size: .48rem;
    color: #FFFFFF;
    text-shadow: 0px 1px 2px #FF27C0;
}


.invite-btn {
            background: url("@/assets/images/share.webp") no-repeat center;
    background-size: 100% 100%;
    width: 1.55rem;
    height: .53rem;
    margin-left: 2.21rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-size: .24rem;
    color: #FFFFFF;
    text-shadow: 0px 1px 2px #FF27BB;
    text-align: center;
    line-height: .53rem;
}
</style>
