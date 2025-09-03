<template>
    <div class="filter-tabs">
        <div 
            v-for="tab in tabs" 
            :key="tab.key"
            class="filter-tab"
            :class="{ 'active': activeTab === tab.key }"
            @click="handleTabClick(tab.key)"
        >
            <span class="tab-text">{{ tab.label }}</span>
            <img :src="tab.icon" class="tab-icon"  />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import typeIcon from '@/assets/images/type-icon.svg'
import amountIcon from '@/assets/images/amount-icon.svg'

const emit = defineEmits<{
    tabChange: [key: string]
}>()

const activeTab = ref('all')

const tabs = [
    { key: 'all', label: '消费类型', icon: typeIcon },
    { key: 'amount', label: '消费金额', icon: amountIcon },
    { key: 'time', label: '消费时间', icon: amountIcon }
]

const handleTabClick = (key: string) => {
    activeTab.value = key
    emit('tabChange', key)
}
</script>

<style lang="less" scoped>
.filter-tabs {
    display: flex;
    justify-content: space-between;
    width: 100%;
    margin: .37rem auto;
    padding: 0 .4rem;
}

.filter-tab {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        opacity: 0.8;
    }
}

.tab-text {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-size: .35rem;
    color: #33384B;
}

.tab-icon {
    width: .21rem;
    height: .21rem;
    margin-left: .08rem;
    object-fit: contain;
}

.filter-tab.active {
    .tab-text {
        color: #EB57C8;
        font-weight: 500;
    }

    .tab-icon {
        filter: brightness(0) saturate(100%) invert(47%) sepia(85%) saturate(2878%) hue-rotate(295deg) brightness(95%) contrast(95%);
    }
}
</style>
