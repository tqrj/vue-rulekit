<template>
    <div class="filter-tabs">
        <div 
            v-for="tab in tabs" 
            :key="tab.key"
            class="filter-tab"
            @click="handleTabClick(tab.key)"
        >
            <span class="tab-text">{{ tab.label }}</span>
            <img :src="tab.icon" class="tab-icon" :class="{ 'sort-icon': tab.key === 'amount' || tab.key === 'time' }" />
        </div>
    </div>

    <!-- 消费类型选择弹窗 -->
    <van-action-sheet
        v-model:show="showTypeSheet"
        title="选择消费类型"
        :actions="typeActions"
        @select="handleTypeSelect"
        cancel-text="取消"
        class="custom-action-sheet"
    />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import typeIcon from '@/assets/images/type-icon.svg'
import amountIcon from '@/assets/images/amount-icon.svg'
import sortIcon from '@/assets/images/sort.webp'
import sortUpIcon from '@/assets/images/sortUp.webp'
import sortDownIcon from '@/assets/images/sortdown.webp'

const emit = defineEmits<{
    tabChange: [key: string]
    typeChange: [type: number]
    amountSort: [order: 'asc' | 'desc' | null]
    timeSort: [order: 'asc' | 'desc' | null]
}>()

const activeTab = ref('all')
const showTypeSheet = ref(false)
const selectedType = ref(0) // 0: 全部, 1: 充值, 2: 消费, 3: 奖励
const amountSortOrder = ref<'asc' | 'desc' | null>(null) // 金额排序状态
const timeSortOrder = ref<'asc' | 'desc' | null>(null) // 时间排序状态

// 重置所有排序状态
const resetSorts = () => {
    amountSortOrder.value = null
    timeSortOrder.value = null
}

// 暴露方法给父组件调用
defineExpose({
    resetSorts,
    amountSortOrder,
    timeSortOrder
})

// 消费类型选项
const typeActions = [
    { name: '全部', value: 0 },
    { name: '充值', value: 1 },
    { name: '消费', value: 2 },
    { name: '奖励', value: 3 }
]

// 获取消费类型标签文本
const getTypeLabel = () => {
    switch (selectedType.value) {
        case 0: return '消费类型'
        case 1: return '充值'
        case 2: return '消费'
        case 3: return '奖励'
        default: return '消费类型'
    }
}

// 获取金额排序图标
const getAmountSortIcon = () => {
    switch (amountSortOrder.value) {
        case 'asc': return sortUpIcon
        case 'desc': return sortDownIcon
        default: return sortIcon
    }
}

// 获取时间排序图标
const getTimeSortIcon = () => {
    switch (timeSortOrder.value) {
        case 'asc': return sortUpIcon
        case 'desc': return sortDownIcon
        default: return sortIcon
    }
}

const tabs = computed(() => [
    { key: 'all', label: getTypeLabel(), icon: typeIcon },
    { key: 'amount', label: '消费金额', icon: getAmountSortIcon() },
    { key: 'time', label: '消费时间', icon: getTimeSortIcon() }
])

const handleTabClick = (key: string) => {
    activeTab.value = key
    emit('tabChange', key)
    
    // 如果点击的是消费类型标签，打开弹窗
    if (key === 'all') {
        showTypeSheet.value = true
    }
    
    // 如果点击的是消费金额标签，切换排序状态
    if (key === 'amount') {
        toggleAmountSort()
    }
    
    // 如果点击的是消费时间标签，切换排序状态
    if (key === 'time') {
        toggleTimeSort()
    }
}

// 处理消费类型选择
const handleTypeSelect = (action: any) => {
    selectedType.value = action.value
    emit('typeChange', action.value)
    showTypeSheet.value = false
}

// 切换金额排序状态
const toggleAmountSort = () => {
    let newOrder: 'asc' | 'desc' | null
    
    if (amountSortOrder.value === null) {
        newOrder = 'asc'
    } else if (amountSortOrder.value === 'asc') {
        newOrder = 'desc'
    } else {
        newOrder = null
    }
    
    // 更新状态
    amountSortOrder.value = newOrder
    timeSortOrder.value = null
    
    // 只发送一次事件，包含新的排序状态
    emit('amountSort', newOrder)
}

// 切换时间排序状态
const toggleTimeSort = () => {
    let newOrder: 'asc' | 'desc' | null
    
    if (timeSortOrder.value === null) {
        newOrder = 'asc'
    } else if (timeSortOrder.value === 'asc') {
        newOrder = 'desc'
    } else {
        newOrder = null
    }
    
    // 更新状态
    timeSortOrder.value = newOrder
    amountSortOrder.value = null
    
    // 只发送一次事件，包含新的排序状态
    emit('timeSort', newOrder)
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

.sort-icon {
    width: .27rem;
    height: .32rem;
    transition: all 0.3s ease;
    
    &:hover {
        transform: scale(1.1);
    }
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

// 消费类型标签特殊样式
.filter-tab:first-child {
    position: relative;
    
    &::after {
        content: '';
        position: absolute;
        right: -.1rem;
        top: 50%;
        transform: translateY(-50%);
        width: 0;
        height: 0;
        border-left: .08rem solid transparent;
        border-right: .08rem solid transparent;
        border-top: .08rem solid #33384B;
        transition: all 0.3s ease;
    }
    
    &:hover::after {
        border-top-color: #EB57C8;
    }
}

// ActionSheet 自定义样式
.custom-action-sheet {
    :deep(.van-action-sheet__header) {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: .37rem;
        font-weight: 500;
        color: #33384B;
    }
    
    :deep(.van-action-sheet__item) {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: .35rem;
        color: #33384B;
    }
    
    :deep(.van-action-sheet__cancel) {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: .35rem;
        color: #6B7280;
    }
}
</style>
