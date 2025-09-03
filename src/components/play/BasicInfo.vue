<template>
    <div class="user-info-wapper">
        <div class="declaration-title">{{ title }}</div>
        <div class="info-content">
            <div class="in-item" v-for="item in infoItems" :key="item.label">
                <div class="item-value" :class="item.type">{{ item.value }}</div>
                <div class="item-label">{{ item.label }}</div>
            </div>
        </div>
        <div class="user-line"></div>
    </div>
</template>

<script setup lang="ts">
interface InfoItem {
    label: string
    value: string
    type: 'age' | 'height' | 'weight'
}

interface Props {
    title?: string
    infoItems?: InfoItem[]
}

withDefaults(defineProps<Props>(), {
    title: '基本信息',
    infoItems: () => [
        { label: '年龄', value: '24岁', type: 'age' },
        { label: '身高', value: '160cm', type: 'height' },
        { label: '体重', value: '50kg', type: 'weight' }
    ]
})
</script>

<style lang="less" scoped>
.declaration-title {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: .37rem;
    color: #33384B;
}

.info-content {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: .32rem;
    margin-top: .37rem;

    .in-item {
        height: 1.84rem;
        background: #F5F6FF;
        border-radius: .29rem;
        border: 1px solid #FFFFFF;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .item-value {
        font-weight: 500;
        font-size: .37rem;
        margin-bottom: .13rem;
    }

    .age {
        color: #EB57C8;
    }

    .height {
        color: #FFCC06;
    }

    .weight {
        color: #1B9FF6;
    }

    .item-label {
        font-weight: 400;
        font-size: .29rem;
        color: #C0C2CA;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
    }
}

.user-line {
    width: 100%;
    height: 1px;
    background: repeating-linear-gradient(to right,
            #E2E5F8,
            #E2E5F8 3px,
            transparent 6px,
            transparent 6px);
    margin: .43rem auto;
}
</style>
