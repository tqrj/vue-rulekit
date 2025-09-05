<template>
    <div class="page-container">
        <!-- 使用 Vant 的 van-nav-bar 组件 -->
        <van-nav-bar title="钱包明细" left-arrow @click-left="handleBack" class="custom-nav-bar" />
        <main class="page-content">
            <!-- 筛选区域 -->
            <FilterTabs 
                ref="filterTabsRef"
                @tab-change="handleTabChange" 
                @type-change="handleTypeChange" 
                @amount-sort="handleAmountSort" 
                @time-sort="handleTimeSort" 
            />
            <!-- 明细列表 -->
            <div 
                class="detail-list" 
                ref="detailListRef"
                @scroll="handleScroll"
            >
                <!-- 空数据状态 -->
                <div v-if="detailList.length === 0 && !loading" class="empty-state">
                    <van-empty description="暂无消费记录" />
                </div>
                
                <!-- 数据列表 -->
                <DetailCard v-else v-for="detail in detailList" :key="detail.id" :detail="detail" />
                
             
                
             
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import FilterTabs from '@/components/wallet/WalletFilterTabs.vue'
import DetailCard from '@/components/wallet/DetailCard.vue'
import { getUserConsumerRecords } from '@/api/home'
import type { ConsumerRecord } from '@/types/api'

// 创建 FilterTabs 组件的引用
const filterTabsRef = ref<InstanceType<typeof FilterTabs>>()

// 创建明细列表的引用
const detailListRef = ref<HTMLDivElement>()

// 返回上一页
const handleBack = () => {
    history.back()
}

// 页面加载时获取初始数据
onMounted(() => {
    // 默认只传递分页参数，不传递排序和筛选参数
    fetchConsumerRecords({
        offset: 0,
        limit: pageSize
    })
})

// 处理筛选标签变化
const handleTabChange = (tabKey: string) => {
    console.log('筛选标签变化:', tabKey)
    // 这里可以根据筛选条件过滤数据
}

// 处理消费类型变化
const handleTypeChange = (type: number) => {
    console.log('消费类型变化:', type)
    // 根据选择的类型筛选数据
    filterDetailsByType(type)
}

// 根据消费类型筛选明细
const filterDetailsByType = (type: number) => {
    console.log(`筛选类型 ${type} 的明细数据`)
    
    // 设置加载状态
    loading.value = true
    
    // 重置分页状态
    currentOffset.value = 0
    finished.value = false
    
    // 更新筛选类型状态
    currentFilterType.value = type === 0 ? undefined : type
    
    // 清空列表，显示加载状态
    detailList.value = []
    
    // 构建筛选参数
    const filterParams: any = {
        offset: 0,
        limit: pageSize,
        type: currentFilterType.value
    }
    
    // 如果当前有排序状态，保持排序参数
    if (currentSortOrder.value.order_by && currentSortOrder.value.sort) {
        filterParams.order_by = currentSortOrder.value.order_by
        filterParams.sort = currentSortOrder.value.sort
    }
    
    // 调用API获取筛选后的数据
    fetchConsumerRecords(filterParams)
}

// 处理金额排序
const handleAmountSort = (order: 'asc' | 'desc' | null) => {
    console.log('金额排序变化:', order)
    // 根据排序状态对明细数据进行排序
    sortDetailsByAmount(order)
    
    // 如果金额排序被重置，同时重置时间排序状态
    if (order === null) {
        filterTabsRef.value?.resetSorts()
    }
}

// 根据金额排序明细
const sortDetailsByAmount = (order: 'asc' | 'desc' | null) => {
    if (!order) {
        // 重置为原始顺序
        console.log('重置为原始顺序')
        currentSortOrder.value = {}
        // 重置分页状态
        currentOffset.value = 0
        finished.value = false
        // 设置加载状态并清空列表
        loading.value = true
        detailList.value = []
        
        // 重新获取数据
        fetchConsumerRecords({
            offset: 0,
            limit: pageSize
        })
        return
    }
    
    console.log(`按金额${order === 'asc' ? '升序' : '降序'}排序完成`)
    // 设置加载状态
    loading.value = true
    // 重置分页状态
    currentOffset.value = 0
    finished.value = false
    // 更新排序状态
    currentSortOrder.value = {
        order_by: 'amount',
        sort: order
    }
    // 清空列表，显示加载状态
    detailList.value = []
    
    // 构建排序参数
    const sortParams: any = {
        offset: 0,
        limit: pageSize,
        order_by: 'amount',
        sort: order
    }
    
    // 如果当前有筛选类型，保持筛选参数
    if (currentFilterType.value !== undefined && currentFilterType.value !== 0) {
        sortParams.type = currentFilterType.value
    }
    
    // 调用API获取排序后的数据
    fetchConsumerRecords(sortParams)
}

// 处理时间排序
const handleTimeSort = (order: 'asc' | 'desc' | null) => {
    console.log('时间排序变化:', order)
    // 根据排序状态对明细数据进行排序
    sortDetailsByTime(order)
    
    // 如果时间排序被重置，同时重置金额排序状态
    if (order === null) {
        filterTabsRef.value?.resetSorts()
    }
}

// 根据时间排序明细
const sortDetailsByTime = (order: 'asc' | 'desc' | null) => {
    if (!order) {
        // 重置为原始顺序
        console.log('重置为原始顺序')
        currentSortOrder.value = {}
        // 重置分页状态
        currentOffset.value = 0
        finished.value = false
        // 设置加载状态并清空列表
        loading.value = true
        detailList.value = []
        
        // 重新获取数据
        fetchConsumerRecords({
            offset: 0,
            limit: pageSize
        })
        return
    }
    
    console.log(`按时间${order === 'asc' ? '升序' : '降序'}排序完成`)
    // 设置加载状态
    loading.value = true
    // 重置分页状态
    currentOffset.value = 0
    finished.value = false
    // 更新排序状态
    currentSortOrder.value = {
        order_by: 'create_time',
        sort: order
    }
    // 清空列表，显示加载状态
    detailList.value = []
    
    // 构建排序参数
    const sortParams: any = {
        offset: 0,
        limit: pageSize,
        order_by: 'create_time',
        sort: order
    }
    
    // 如果当前有筛选类型，保持筛选参数
    if (currentFilterType.value !== undefined && currentFilterType.value !== 0) {
        sortParams.type = currentFilterType.value
    }
    
    // 调用API获取排序后的数据
    fetchConsumerRecords(sortParams)
}

// 消费记录数据
const detailList = ref<ConsumerRecord[]>([])
const loading = ref(false)
const finished = ref(false)
const total = ref(0)
const currentOffset = ref(0)
const pageSize = 10

// 当前排序状态
const currentSortOrder = ref<{
    order_by?: 'create_time' | 'amount' | 'type'
    sort?: 'asc' | 'desc'
}>({})

// 当前筛选类型
const currentFilterType = ref<number | undefined>(undefined)

// 获取消费记录数据
const fetchConsumerRecords = async (params?: {
    offset?: number
    limit?: number
    order_by?: 'create_time' | 'amount' | 'type'
    sort?: 'asc' | 'desc'
    type?: number
}) => {
    try {
        // 设置加载状态
        loading.value = true
        
        // 构建请求参数，只传递有值的参数
        const requestParams: any = {
            offset: params?.offset ?? currentOffset.value,
            limit: params?.limit ?? pageSize
        }
        
        // 只有当明确指定时才添加排序和筛选参数
        if (params?.order_by) {
            requestParams.order_by = params.order_by
        }
        if (params?.sort) {
            requestParams.sort = params.sort
        }
        if (params?.type !== undefined && params.type !== 0) {
            requestParams.type = params.type
        }
        
        const response = await getUserConsumerRecords(requestParams)
        
        if (response.code === 200) {
            // 如果是第一页数据，直接替换；否则追加数据
            if (params?.offset === 0 || !params?.offset) {
                detailList.value = response.data?.list || []
            } else {
                detailList.value = [...detailList.value, ...(response.data?.list || [])]
            }
            total.value = response.data?.total || 0
            
            // 判断是否还有更多数据
            if (response.data?.list?.length < pageSize) {
                finished.value = true
            } else {
                finished.value = false
            }
        } else {
            console.error('API返回错误:', response.msg || '未知错误')
            detailList.value = []
            total.value = 0
            finished.value = true
        }
    } catch (error) {
        console.error('获取消费记录失败:', error)
        finished.value = true
    } finally {
        loading.value = false
    }
}

// 处理滚动事件，实现无限滚动
const handleScroll = (event: Event) => {
    const target = event.target as HTMLDivElement
    if (!target) return
    
    // 检查是否滚动到底部
    const { scrollTop, scrollHeight, clientHeight } = target
    const isBottom = scrollTop + clientHeight >= scrollHeight - 50 // 距离底部50px时触发
    
    if (isBottom && !loading.value && !finished.value) {
        loadMore()
    }
}

// 加载更多数据
const loadMore = () => {
    // 防止重复请求
    if (loading.value || finished.value) {
        return
    }
    
    // 先增加 offset，再构建参数
    currentOffset.value += pageSize
    
    // 获取当前筛选条件
    const currentFilterParams: any = {
        offset: currentOffset.value,
        limit: pageSize
    }
    if (currentFilterType.value !== undefined && currentFilterType.value !== 0) {
        currentFilterParams.type = currentFilterType.value
    }
    if (currentSortOrder.value.order_by && currentSortOrder.value.sort) {
        currentFilterParams.order_by = currentSortOrder.value.order_by
        currentFilterParams.sort = currentSortOrder.value.sort
    }

    // 调用 API
    fetchConsumerRecords(currentFilterParams)
}
</script>

<style lang="less" scoped>
.page-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #EFF1FE;
    width: 100%;
}

.page-content {
    flex: 1;
    overflow: auto;
    position: relative;
    display: flex;
    flex-direction: column;
}

.page-container::before {
    content: '';
    position: absolute;
    top: 0;
    height: 14.69rem;
            background: url("@/assets/images/topbg.webp") no-repeat 100% 100%;
    background-size: 100% 100%;
    pointer-events: none;
    width: 100%;
}

// 新增 Vant 导航栏的自定义样式
.custom-nav-bar {
    background-color: transparent; // 设置透明背景

    // 移除 Vant 导航栏默认的底部边框
    &::after {
        border-bottom-width: 0 !important;
    }

    .van-nav-bar__title,
    .van-nav-bar__text {
        color: #33384B; // 调整标题颜色以匹配图片
    }

    .van-nav-bar__title {
        font-weight: 600; // 标题加粗
        font-size: .4rem; // 调整字体大小，使其更符合视觉效果，如果需要更小可以调整
    }
    :deep(.van-icon) {
        color: #000000 !important; // 箭头颜色改为黑色，使用!important确保优先级
        font-size: .48rem; // 调整箭头大小
    }
    // 更具体的选择器
    :deep(.van-nav-bar .van-icon) {
        color: #000000 !important;
    }
    // 针对左箭头的选择器
    :deep(.van-nav-bar__left .van-icon) {
        color: #000000 !important;
    }
}


.detail-list {
    padding: 0 .3rem;
    margin-top: .27rem;
    width: 100%;
    flex: 1;
    overflow-y: auto;
}

.loading-state {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem 0;
    color: #EA3EC5;
    font-size: .29rem;
}

.empty-state {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem 0;
}

.finished-state {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem 0;
    color: #C0C2CA;
    font-size: .29rem;
}
</style>
