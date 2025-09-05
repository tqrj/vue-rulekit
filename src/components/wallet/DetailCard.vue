<template>
    <div class="detail-card">
        <div class="card-header">
            <div class="type-icon">
                <img src="@/assets/images/walletleft.webp" alt="">
            </div>
            <div class="type-name">{{ getTypeName(detail.type) }}</div>
            <div class="amount" :class="{ 'positive': detail.type === 1, 'negative': detail.type !== 1 }">
                {{ detail.type === 1 ? '+' : '-' }}{{ Math.abs(Number(detail.amount)).toFixed(2) }}
            </div>
        </div>
        <div class="card-time">消费时间：{{ detail.create_time || '未知时间' }}</div>
        <div class="card-divider"></div>
        <div class="card-remark">消费备注：{{ detail.description || '无备注' }}</div>
    </div>
</template>

<script setup lang="ts">
interface DetailItem {
    id: number
    type: number
    type_name: string
    amount: string
    balance: string
    description: string
    status: number
    create_time: string
}

defineProps<{
    detail: DetailItem
}>()

// 根据type字段映射类型名称
const getTypeName = (type: number): string => {
    switch (type) {
        case 1:
            return '充值'
        case 2:
            return '消费'
        case 3:
            return '奖励'
        default:
            return '未知类型'
    }
}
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
    }
}

.type-icon-placeholder {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #EA3EC5 0%, #F573B2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFFFFF;
    font-size: .24rem;
    font-weight: 600;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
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
        // color: #FF4D4F;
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
