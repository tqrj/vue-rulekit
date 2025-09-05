<template>
    <div class="featured-playmates">
        <div class="featured-playmates-header">
            <div class="featured-title">精选陪玩</div>
            <div class="search" @click="openFilter">
                <img src="@/assets/images/search.svg" alt="" class="search-icon">
                <div class="search-text">筛选</div>
            </div>
        </div>
        <van-list v-model:loading="loading" :finished="finished" @load="onLoad" :immediate-check="true" :offset="500">

            <!-- 空状态显示 -->
            <van-empty v-if="!loading && displayList.length === 0" description="暂无数据" />
            <!-- 加载状态 -->
            <div v-if="loading && displayList.length === 0" class="loading-container">
                <div class="skeleton-grid">
                    <div v-for="i in 6" :key="i" class="skeleton-card">
                        <div class="skeleton-avatar"></div>
                        <div class="skeleton-content">
                            <div class="skeleton-title"></div>
                            <div class="skeleton-tags">
                                <div class="skeleton-tag"></div>
                                <div class="skeleton-tag"></div>
                                <div class="skeleton-tag"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else class="playmates-grid">
                <div v-for="(playmate, index) in displayList" :key="playmate.id || index" class="playmate-card" :class="{
                    'animate-in': !playmate.isNew,
                    'animate-in-fast': playmate.isNew
                }" :style="{ animationDelay: playmate.isNew ? `${playmate.animationDelay}s` : `${Math.min(index * 0.05, 1)}s` }"
                    @click="handlePlaymateClick(playmate, index)">
                    <!-- 位置标签 -->
                    <div class="location-tag">
                        <img src="@/assets/images/ipicon.webp" class="ip-icon" alt="">
                        <span>{{ playmate.location }}</span>
                    </div>
                    <!-- 日期 -->
                    <!-- 收藏图标 -->
                    <div class="favorite-icon" @click.stop="handleFavoriteClick(playmate)">
                        <img v-if="!playmate.isCollected" src="@/assets/images/collect.svg" alt="">
                        <img v-else src="@/assets/images/Collected.svg" alt="">
                    </div>

                    <!-- 头像 -->
                    <div class="avatar-wrapper">
                        <img :src="playmate.avatar || '/src/assets/images/meinv.webp'" class="avatar" alt="">
                        <div class="date">{{ formatDateOnly(playmate.created_at || '') }}</div>

                    </div>

                    <!-- 用户信息 -->
                    <div class="user-info">
                        <!-- 标签组 -->
                        <div class="tags-group">
                            <div class="tag age-tag" :class="playmate.gender">{{ playmate.age }}岁</div>
                            <div class="tag zodiac-tag">{{ playmate.bra_size }}</div>
                            <div class="tag height-tag">{{ playmate.height }}</div>
                            <div class="tag special-tag virgin-tag">{{ playmate.virgin ? '处女' : '非处' }}</div>
                            <div class="tag special-tag condom-tag">{{ playmate.no_condom_after_test ? '可无套' : '戴套' }}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </van-list>
        <FilterModal v-model:show="showFilterModal" @confirm="handleFilterConfirm" />
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getGirls, toggleFavorite, removeFavorite } from '@/api/home'
import { showConfirmDialog, showToast } from 'vant'
import type { Girl } from '@/types/api'
import FilterModal from '@/components/home/FilterModal.vue'
import { formatDateOnly } from '@/utils/date'
import { useBasicStore } from '@/stores/basic'

// ==================== 类型定义 ====================
interface Playmate {
    id: string
    name: string
    location: string
    age: number
    gender: 'male' | 'female'
    height: string
    description: string
    isCollected: boolean
    avatar?: string
    bra_size: string
    virgin: boolean
    no_condom_after_test: boolean
    isNew?: boolean
    animationDelay?: number
    created_at?: string
    originalGirl?: Girl  // 添加原始Girl数据字段
}

interface FilterParams {
    keyword?: string
    age_min?: number
    age_max?: number
    height_min?: number
    height_max?: number
    weight_min?: number
    weight_max?: number
    bra_size?: string
    virgin?: boolean
    no_condom_after_test?: boolean
}

interface Props { }
interface Emits {
    (e: 'playmate-click', playmate: Playmate, index: number): void
}

// ==================== 组件定义 ====================
const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 获取 basic store
const basicStore = useBasicStore()

// ==================== 响应式状态 ====================
// 数据相关
const localPlaymatesList = ref<Playmate[]>([])
const total = ref(0)

// 分页相关
const page = ref(1)
const pageSize = 30
const loading = ref(false)
const finished = ref(false)
const error = ref<string | null>(null)

// 筛选相关
const currentFilters = ref<FilterParams>({})
const showFilterModal = ref(false)

// 筛选状态
const isFiltering = ref(false)

// ==================== 计算属性 ====================
const displayList = computed(() => localPlaymatesList.value)

// ==================== 工具函数 ====================
// 收藏状态管理
const getFavoriteStatus = (id: string): boolean => {
    try {
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
        return favorites.includes(id)
    } catch {
        return false
    }
}

const saveFavoriteStatus = (id: string, isCollected: boolean) => {
    try {
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
        if (isCollected) {
            if (!favorites.includes(id)) {
                favorites.push(id)
            }
        } else {
            const index = favorites.indexOf(id)
            if (index > -1) {
                favorites.splice(index, 1)
            }
        }
        localStorage.setItem('favorites', JSON.stringify(favorites))
    } catch (error) {
        console.error('保存收藏状态失败:', error)
    }
}

// 数据转换
const transformGirlToPlaymate = (girl: Girl): Playmate => {
    return {
        id: girl.id,
        name: girl.channel_name,
        location: `${girl.province} ${girl.city}`,
        age: girl.age,
        gender: 'female',
        height: `${girl.height}cm`,
        description: girl.filterText,
        isCollected: getFavoriteStatus(girl.id),
        avatar: girl.media && girl.media.length > 0 ? girl.media[0] : undefined,
        bra_size: girl.bra_size,
        virgin: girl.virgin || false,
        no_condom_after_test: girl.no_condom_after_test || false,
        created_at: girl.created_at || '',
        originalGirl: girl // 保存原始Girl数据
    }
}

// 为新数据添加动画标记
const addAnimationMarkers = (data: Playmate[]): Playmate[] => {
    return data.map((item, index) => ({
        ...item,
        isNew: true,
        animationDelay: index * 0.05
    }))
}

// ==================== 数据加载逻辑 ====================
// 统一的数据加载函数
const loadData = async (filters: FilterParams = {}, isLoadMore = false) => {
    try {
        // 构建请求参数
        const requestParams = {
            ...filters,
            offset: isLoadMore ? localPlaymatesList.value.length : 0,
            limit: pageSize
        }

        console.log('请求参数:', requestParams)

        // 调用API
        const result = await getGirls(requestParams)

        if (result.code === 200 && result.data.list) {
            const newPlaymates = result.data.list.map(transformGirlToPlaymate)
            if (newPlaymates.length > 0) {
                // 为新数据添加动画标记
                const newPlaymatesWithAnimation = addAnimationMarkers(newPlaymates)
                if (isLoadMore) {
                    // 加载更多：追加数据
                    localPlaymatesList.value.push(...newPlaymatesWithAnimation)
                } else {
                    // 首次加载或筛选：替换数据
                    localPlaymatesList.value = newPlaymatesWithAnimation

                }
                // 第一次请求成功时，将女孩数据存储到 store 中
                if (!basicStore.hasGirlsData()) {
                    // 从女孩数据中随机取一条数据存储到 store 中
                    const randomIndex = Math.floor(Math.random() * result.data.list.length)
                    const randomGirl = result.data.list[randomIndex]
                    basicStore.setGirlsList([randomGirl]) // 只存储一条随机数据
                    console.log('已随机选择一条女孩数据存储到 store 中:', randomGirl)
                }
                // 更新总数
                total.value = result.data.total || 0

                // 判断是否还有更多数据
                finished.value = localPlaymatesList.value.length >= total.value

            } else {
                // 没有数据
                if (!isLoadMore) {
                    localPlaymatesList.value = []
                }
                finished.value = true
            }
        } else {
            throw new Error('API返回异常')
        }

    } catch (err) {
        console.error('数据加载失败:', err)
        error.value = err instanceof Error ? err.message : '数据加载失败'
        if (isLoadMore) {
            // 加载更多失败时回退页码
            page.value--
        }
        finished.value = true
    } finally {
        loading.value = false
    }
}



// 加载更多数据
const onLoad = async () => {
    // 防止重复加载
    if (finished.value || isFiltering.value) {
        return
    }
    // 检查是否有筛选条件
    const hasActiveFilters = Object.keys(currentFilters.value).length > 0
    if (hasActiveFilters) {
        // 有筛选条件时，使用筛选接口加载更多
        console.log('使用筛选条件加载更多数据')
        page.value++
        await loadData(currentFilters.value, true)
    } else {
        // 没有筛选条件时，使用普通接口加载更多
        console.log('使用普通接口加载更多数据')
        await loadData({}, true)
    }
}

// ==================== 筛选逻辑 ====================
// 打开筛选弹窗
const openFilter = () => {
    showFilterModal.value = true
}

// 筛选确认事件
const handleFilterConfirm = async (filters: any) => {
    try {
        // 转换筛选参数为API格式，并过滤掉空值和默认值
        const apiFilters: FilterParams = {}

        // 只添加有意义的参数
        if (filters.keyword && filters.keyword.trim()) {
            apiFilters.keyword = filters.keyword.trim()
        }

        if (filters.ageRange && filters.ageRange.length === 2) {
            apiFilters.age_min = filters.ageRange[0]
            apiFilters.age_max = filters.ageRange[1]
        }

        if (filters.heightRange && filters.heightRange.length === 2) {
            apiFilters.height_min = filters.heightRange[0]
            apiFilters.height_max = filters.heightRange[1]
        }

        if (filters.weightRange && filters.weightRange.length === 2) {
            apiFilters.weight_min = filters.weightRange[0]
            apiFilters.weight_max = filters.weightRange[1]
        }

        if (filters.bra_size && filters.bra_size.trim()) {
            apiFilters.bra_size = filters.bra_size.trim()
        }

        if (filters.virgin === true) {
            apiFilters.virgin = true
        }

        if (filters.no_condom_after_test === true) {
            apiFilters.no_condom_after_test = true
        }

        console.log('API格式筛选条件:', apiFilters)

        // 重置分页状态
        page.value = 1
        finished.value = false
        error.value = null

        // 防止重复筛选
        if (isFiltering.value) {
            console.log('筛选进行中，跳过重复请求')
            return
        }

        isFiltering.value = true

        // 保存当前筛选条件
        currentFilters.value = apiFilters

        // 加载筛选数据
        await loadData(apiFilters, false)

        // 关闭筛选弹窗
        showFilterModal.value = false

    } catch (err) {
        console.error('筛选失败:', err)
    } finally {
        // 确保筛选状态正确
        isFiltering.value = false
    }
}

// ==================== 事件处理 ====================
// 陪玩点击
const handlePlaymateClick = (playmate: Playmate, index: number) => {
    console.log('222点击精选陪玩', playmate)
    emit('playmate-click', playmate, index)
}

// 收藏点击
const handleFavoriteClick = async (playmate: Playmate) => {
    try {
        // 防止重复点击
        if (playmate.isCollected === undefined) {
            playmate.isCollected = false
        }

        // 如果已经收藏，显示确认对话框
        if (playmate.isCollected) {
            await showConfirmDialog({
                title: '取消收藏',
                message: '确定要取消收藏吗？',
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                confirmButtonColor: '#EB57C8'
            })

            // 用户确认取消收藏
            await removeFavorite(playmate.id)
            playmate.isCollected = false
            saveFavoriteStatus(playmate.id, false)

        } else {
            // 添加收藏
            await toggleFavorite(playmate.id)
            playmate.isCollected = true
            saveFavoriteStatus(playmate.id, true)
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.log('收藏操作异常:', error)
        }
    }
}
const initData = async () => {
    await loadData()
}

// ==================== 暴露方法给父组件 ====================
defineExpose({
    openFilter
})

// ==================== 生命周期 ====================
onMounted(() => {
    // initData()
})
</script>

<style lang="less" scoped>
.featured-playmates {
    padding: 0 .48rem;
    padding-bottom: .4rem;
}

.featured-title {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 600;
    font-size: @font-size-xl;
    color: @text-primary;
}

// 隐藏van-list的加载提示
:deep(.van-list__loading) {
    display: none !important;
}

:deep(.van-list__finished-text) {
    display: none !important;
}

.playmates-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: .29rem;
    grid-auto-rows: minmax(200px, auto);
    grid-auto-flow: row dense;


}

.playmate-card {
    background: @bg-card;
    border-radius: @border-radius-lg;
    position: relative;
    box-shadow: @card-shadow;
    cursor: pointer;
    padding-bottom: .27rem;
    display: flex;
    flex-direction: column;
    width: 100%;
    transition: all 0.3s ease;
    opacity: 0;
    transform: translateY(20px);

    &.animate-in {
        animation: fadeInUp 0.4s ease-out forwards;
    }

    &.animate-in-fast {
        animation: fadeInUpFast 0.2s ease-out forwards;
    }

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }
}

// 淡入上浮动画
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

// 快速淡入上浮动画（用于新加载的数据）
@keyframes fadeInUpFast {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.location-tag {
    position: absolute;
    top: 0;
    left: 0;
    background: @location-tag-bg;
    color: @location-tag-text;
    font-size: @font-size-xs;
    padding: @spacing-xs .12rem;
    border-radius: @border-radius-lg 0 @border-radius-lg 0px;
    z-index: 2;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: 10px;
    color: @location-tag-text;
    display: flex;
    align-items: center;
    gap: .11rem;

    .ip-icon {
        width: .19rem;
        height: .27rem;
        margin: 0 .05rem;
    }
}

.favorite-icon {
    position: absolute;
    top: @spacing-sm;
    right: @spacing-sm;
    width: .32rem;
    height: .32rem;
    background: @favorite-icon-bg;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        transform: scale(1.1);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }

    &:active {
        transform: scale(0.95);
    }

    img {
        width: .29rem;
        height: .29rem;
        transition: all 0.2s ease;
    }
}

.avatar-wrapper {
    width: 100%;
    height: 4.45rem;
    margin-bottom: .13rem;
    overflow: hidden;
    border-radius: @border-radius-lg @border-radius-lg 0 0;
    flex-shrink: 0;
    position: relative;
}

.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.user-info {
    padding: 0 .24rem;
    flex: 1;
    display: flex;
    flex-direction: column;

    .username {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-weight: 500;
        font-size: 14px;
        color: @text-primary;
        margin-bottom: .11rem;
    }

    .tags-group {
        display: flex;
        flex-wrap: wrap;
        gap: .16rem;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
    }

    .tag {
        display: flex;
        align-items: center;
        padding: .04rem .08rem;
        border-radius: .08rem;
        font-size: .24rem;
        font-weight: 500;

        &.gender-tag {
            .gender-icon {
                width: .32rem;
                height: .32rem;
            }
        }

        &.age-tag {
            border-radius: @border-radius-md;
            padding: 0 .11rem;

            &.female {
                background: @tag-female-bg;
                color: @tag-female-text;
            }

            &.male {
                background: @tag-male-bg;
                color: @tag-male-text;
            }
        }

        &.zodiac-tag {
            border-radius: @border-radius-md;
            padding: 0 .11rem;
            background: @tag-male-bg;
            color: @tag-male-text;
        }

        &.height-tag {
            background: @tag-height-bg;
            color: @tag-height-text;
            border-radius: @border-radius-md;
            padding: 0 .11rem;
        }

        &.special-tag {
            border-radius: @border-radius-md;
            padding: 0 .11rem;

            &.virgin-tag {
                background: #FF6B9D;
                color: white;
            }

            &.condom-tag {
                background: #FF8C42;
                color: white;
            }
        }
    }

    .description {
        font-size: @font-size-sm;
        color: @text-tertiary;
        line-height: @line-height-normal;
        margin-top: .27rem;
        word-break: break-all;
        white-space: normal;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
    }
}



// 骨架屏网格布局
.skeleton-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: .29rem;
    grid-auto-rows: minmax(200px, auto);
    grid-auto-flow: row dense;
}

// 骨架屏卡片
.skeleton-card {
    background: @bg-card;
    border-radius: @border-radius-lg;
    padding-bottom: .27rem;
    overflow: hidden;
    position: relative;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        animation: shimmer 1.5s infinite;
    }
}

// 骨架屏头像
.skeleton-avatar {
    width: 100%;
    height: 4.45rem;
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    margin-bottom: .13rem;
}

// 骨架屏内容
.skeleton-content {
    padding: 0 .24rem;
}

// 骨架屏标题
.skeleton-title {
    width: 60%;
    height: 16px;
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    margin-bottom: .11rem;
    border-radius: 4px;
}

// 骨架屏标签组
.skeleton-tags {
    display: flex;
    gap: .16rem;
    flex-wrap: wrap;
}

// 骨架屏标签
.skeleton-tag {
    width: 40px;
    height: 20px;
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 4px;
}

// 闪烁动画
@keyframes shimmer {
    0% {
        background-position: -200% 0;
    }

    100% {
        background-position: 200% 0;
    }
}

.featured-playmates-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.24rem;
}

.search {
    background: #FFFFFF;
    border-radius: .27rem;
    padding: 0 .27rem;
    height: .8rem;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:active {
        background: #F5F5F5;
    }

    .search-icon {
        width: .32rem;
        height: .32rem;
    }

    .search-text {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-weight: 400;
        font-size: .37rem;
        color: #CACDD6;
        margin-left: .19rem;
    }
}

.date {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .32rem;
    color: #fff;
    position: absolute;
    right: 0;
    bottom: 0;
    background: rgba(102, 102, 102, 0.5);
    padding: 0.08rem 0.12rem;
    border-radius: 0.37rem 0 0 0;
}
</style>
