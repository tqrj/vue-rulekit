<template>
    <div class="mark-wapper">
        <div class="mark-item" v-for="item in markItems" :key="item.label">
            <div class="mark-label">{{ item.label }}</div>
            <div class="mark-value">{{ item.value }}</div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface MarkItem {
    label: string
    value: string
}

interface Props {
    markItems?: MarkItem[]
}

withDefaults(defineProps<Props>(), {
    markItems: () => [
        { label: '籍贯', value: '江苏省连云港市' },
        { label: '职业', value: '设计师' },
        { label: '兴趣爱好', value: '绘画、摄影、旅游、游泳、羽毛球' }
    ]
})
</script>

<style lang="less" scoped>
.mark-wapper {
    margin-top: .43rem;
}

.mark-item {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: .91rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;

    &:last-child {
        margin-bottom: 0;
    }
}

.mark-label {
    font-weight: 400;
    font-size: .37rem;
    color: #C0C2CA;
    flex-shrink: 0;
    width: 2rem;
}

.mark-value {
    font-weight: 400;
    font-size: .37rem;
    color: #33384B;
    text-align: right;
    flex: 1;
    line-height: 1.4;
}
</style>
