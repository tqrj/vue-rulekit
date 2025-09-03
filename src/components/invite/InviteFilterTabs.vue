<template>
    <div class="card-tabs">
        <div class="card-tab">
            <div class="card-tab-title">12人</div>
            <div class="card-tab-subtitle">累计邀请好友</div>
        </div>
        <div class="card-tab">
            <div class="card-tab-title">¥888</div>
            <div class="card-tab-subtitle">累计收益</div>
        </div>
    </div>
</template>

<script setup lang="ts">
// 当前组件只用于显示统计卡片，不需要交互逻辑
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
    background: url('@/assets/images/mx.png') no-repeat center center;
    background-size: 100% 100%;
    flex: 1;
}

.card-tab:nth-child(2) {
    background: url('@/assets/images/sy.png') no-repeat center center;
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
