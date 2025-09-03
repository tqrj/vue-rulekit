<template>
    <div class="detail-card">
        <div class="card-header">
            <div class="type-icon">
                <img :src="detail.icon" :alt="detail.type" />
            </div>
            <div class="type-name">{{ detail.type }}</div>
            <div class="amount" :class="{ 'positive': detail.amount > 0, 'negative': detail.amount < 0 }">
                {{ detail.amount > 0 ? '+' : '' }}{{ detail.amount.toFixed(2) }}
            </div>
        </div>
        <div class="card-time">消费时间：{{ detail.time }}</div>
        <div class="card-divider"></div>
        <div class="card-remark">消费备注：{{ detail.remark }}</div>
    </div>
</template>

<script setup lang="ts">
interface DetailItem {
    icon: string
    type: string
    amount: number
    time: string
    remark: string
}

defineProps<{
    detail: DetailItem
}>()
</script>

<style lang="less" scoped>
.detail-card {
    padding: .35rem .43rem .36rem .42rem;
    width: 100%;
    background: #FFFFFF;
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    border-radius: .37rem;
    margin-bottom: .4rem;
}

.card-header {
    display: flex;
    align-items: center;
    margin-left: .01rem;
}

.type-icon {
    width: .48rem;
    height: .53rem;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
}

.type-name {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .37rem;
    color: #33384B;
    margin-left: .19rem;

}

.amount {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: .37rem;
    color: #EB57C8;
    margin-left: auto;

    &.positive {
        color: #EB57C8;
    }

    &.negative {
        color: #FF4D4F;
    }
}

.card-time {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    text-align: left;
    margin-top: .27rem;
    font-weight: 400;
    font-size: .29rem;
    color: #C0C2CA;
    margin-bottom: .32rem;
}

.card-divider {
    width: 100%;
    height: .01rem;
    background: #F0F0F0;
    margin-top: .23rem;
}

.card-remark {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .27rem;
    color: #C0C2CA;
    text-align: left;
    margin-top: .29rem;
}
</style>
