<template>
    <div class="featured-playmates">
        <van-list v-model:loading="loading" :finished="finished" @load="onLoad" :immediate-check="true" :offset="500">
            <!-- 空状态显示 -->
            <van-empty v-if="!loading && displayList.length === 0" description="暂无收藏" />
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
                    'animate-in': !playmate.isNew && !playmate.isRemoving,
                    'animate-in-fast': playmate.isNew,
                    'animate-out': playmate.isRemoving
                }" :style="{ animationDelay: playmate.isNew ? `${playmate.animationDelay}s` : `${Math.min(index * 0.05, 1)}s` }"
                    @click="handlePlaymateClick(playmate, index)">
                    <!-- 位置标签 -->
                    <div class="location-tag">
                        <img src="@/assets/images/ipicon.png" class="ip-icon" alt="">
                        <span>{{ getLocation(playmate) }}</span>
                    </div>
                    <!-- 取消收藏图标 -->
                    <div class="favorite-icon" @click.stop="handleCancelFavorite(playmate)">
                        <img src="@/assets/images/Collected.svg" alt="">
                    </div>

                    <!-- 头像 -->
                    <div class="avatar-wrapper">
                        <img :src="playmate.media && playmate.media.length > 0 ? playmate.media[0] : '/src/assets/images/meinv.png'"
                            class="avatar" alt="">
                    </div>

                    <!-- 用户信息 -->
                    <div class="user-info">
                        <div class="username">{{ playmate.channel_name }}</div>

                        <!-- 标签组 -->
                        <div class="tags-group">
                            <div class="tag age-tag female">{{ playmate.age }}岁</div>
                            <div class="tag zodiac-tag">{{ playmate.bra_size }}</div>
                            <div class="tag height-tag">{{ playmate.height }}cm</div>
                            <div class="tag special-tag virgin-tag">{{ playmate.virgin ? '非处' : '处女' }}</div>
                            <div class="tag special-tag condom-tag">{{ playmate.no_condom_after_test ? '可无套' : '戴套' }}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </van-list>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getFavorites, removeFavorite } from '@/api/home'
import { showConfirmDialog, showToast } from 'vant'
import type { Girl } from '@/types/api'

interface Playmate extends Girl {
    isNew?: boolean
    animationDelay?: number
    isRemoving?: boolean
}



interface Emits {
    (e: 'playmate-click', playmate: Playmate, index: number): void
}



const emit = defineEmits<Emits>()

// 路由实例
const router = useRouter()

// 无限滚动相关状态
const loading = ref(false)
const finished = ref(false)

const pageSize = 30
const total = ref(0) // 添加总数记录

// 本地数据列表
const localPlaymatesList = ref<Playmate[]>([])

// 显示列表
const displayList = computed(() => {
    return localPlaymatesList.value
})

// 计算位置信息
const getLocation = (playmate: Playmate) => {
    return `${playmate.province} ${playmate.city}`
}

// 收藏状态管理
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

// 更新favorites缓存
const updateFavoritesCache = (playmates: Playmate[], isFirstLoad: boolean = false) => {
    try {
        if (isFirstLoad) {
            // 第一次加载：直接覆盖缓存
            const favoriteIds = playmates.map(playmate => playmate.id)
            localStorage.setItem('favorites', JSON.stringify(favoriteIds))
            console.log('首次加载，更新favorites缓存:', favoriteIds)
        } else {
            // 后续加载：追加到缓存
            const existingFavorites = JSON.parse(localStorage.getItem('favorites') || '[]')
            const newFavoriteIds = playmates.map(playmate => playmate.id)

            // 去重合并
            const updatedFavorites = [...new Set([...existingFavorites, ...newFavoriteIds])]
            localStorage.setItem('favorites', JSON.stringify(updatedFavorites))
            console.log('后续加载，追加favorites缓存:', newFavoriteIds, '总数:', updatedFavorites.length)
        }
    } catch (error) {
        console.error('更新favorites缓存失败:', error)
    }
}

// 初始化数据
const initData = async () => {
    try {
        loading.value = true
        const result = await getFavorites({
            offset: 0,
            limit: pageSize
        })

        if (result.code === 200 && result.data.list) {
            const transformedData = result.data.list.map(transformGirlToPlaymate)
            console.log('初始收藏数据加载成功:', transformedData)
            localPlaymatesList.value = transformedData
            total.value = result.data.total || 0

            // 判断是否还有更多数据
            if (transformedData.length >= total.value) {
                finished.value = true
                console.log('初始数据已包含所有收藏，标记完成')
            }
            // 更新favorites缓存
            updateFavoritesCache(transformedData, true)
        }
    } catch (err) {
        console.error('初始收藏数据加载失败:', err)
    } finally {
        loading.value = false
        console.log('初始收藏数据加载完成，当前数据量:', loading.value, finished.value)
    }
}

// 加载更多数据
const onLoad = async () => {
    loading.value = true
    try {
        const result = await getFavorites({
            offset: localPlaymatesList.value.length,
            limit: pageSize
        })

        if (result.code === 200 && result.data.list) {
            const newData = result.data.list.map(transformGirlToPlaymate)

            if (newData.length > 0) {
                // 为新数据添加快速动画标记
                const newDataWithAnimation = newData.map((item, index) => ({
                    ...item,
                    isNew: true,
                    animationDelay: index * 0.05
                }))

                localPlaymatesList.value.push(...newDataWithAnimation)
                console.log('加载更多收藏数据:', newData.length, '条')

                // 更新总数（如果API返回了新的total）
                if (result.data.total) {
                    total.value = result.data.total
                }

                // 判断是否还有更多数据
                if (localPlaymatesList.value.length >= total.value) {
                    finished.value = true
                    console.log('已加载所有收藏数据，标记完成')
                }
                // 更新favorites缓存
                updateFavoritesCache(newData)
            } else {
                // 只有当API明确返回空列表时才标记完成
                if (result.data.total !== undefined && localPlaymatesList.value.length >= result.data.total) {
                    finished.value = true
                    console.log('API返回空列表且已达到总数，标记完成')
                } else {
                    console.log('API返回空列表，但可能还有更多数据，不标记完成')
                }
            }
        } else {
            // API调用失败或状态异常，不标记完成，让用户重试
            console.log('API返回异常，不标记完成')
        }
    } catch (err) {
        console.error('加载更多收藏数据失败:', err)
    } finally {
        loading.value = false
        console.log('加载完成，当前收藏数据量:', localPlaymatesList.value.length, loading.value, finished.value)
    }
}

// 将API数据转换为组件需要的格式
const transformGirlToPlaymate = (girl: Girl): Playmate => {
    return {
        ...girl,
        isNew: false,
        animationDelay: 0
    }
}

// 页面加载时初始化数据
onMounted(() => {
    initData()
})

const handlePlaymateClick = (playmate: Playmate, index: number) => {
    // 将数据存储到sessionStorage中（页面关闭后自动清除）
    sessionStorage.setItem('currentPlaymateData', JSON.stringify({
        id: playmate.id,
        channel_name: playmate.channel_name,
        age: playmate.age,
        height: playmate.height,
        weight: playmate.weight,
        bra_size: playmate.bra_size,
        virgin: playmate.virgin,
        no_condom_after_test: playmate.no_condom_after_test,
        province: playmate.province,
        city: playmate.city,
        job: playmate.job,
        media: playmate.media || [],
        video: playmate.video || [],
        filterText: playmate.filterText || ''
    }))
    
    // 跳转到play-detail页面，只传递ID
    router.push({
        name: 'PlayDetail',
        params: {
            id: playmate.id
        }
    })
    
    // 同时触发emit事件（如果父组件需要的话）
    emit('playmate-click', playmate, index)
}

// 处理取消收藏
const handleCancelFavorite = async (playmate: Playmate) => {
    try {
        showConfirmDialog({
            title: '取消收藏',
            message: `确定要取消收藏吗？`,
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            confirmButtonColor: '#EB57C8'
        }).then(async () => {
            // 用户确认取消收藏
            try {
                await removeFavorite(playmate.id)
                // 从列表中移除这条数据
                const index = localPlaymatesList.value.findIndex(item => item.id === playmate.id)
                if (index > -1) {
                    // 添加移除动画标记
                    const playmateToRemove = localPlaymatesList.value[index]
                    playmateToRemove.isRemoving = true

                    // 等待动画完成后移除数据
                    setTimeout(() => {
                        localPlaymatesList.value.splice(index, 1)
                        // 更新总数
                        total.value = Math.max(0, total.value - 1)

                        // 如果列表为空，标记为完成
                        if (localPlaymatesList.value.length === 0) {
                            finished.value = true
                        }
                        // 更新favorites缓存
                        saveFavoriteStatus(playmate.id, false)
                    }, 300) // 300ms 动画时长
                }
            } catch (error) {
                console.log('取消收藏失败:', error)
            }
        }).catch(() => {
            // 用户取消操作，不做任何处理
            console.log('用户取消操作')
        })
    } catch (error) {
        console.log('取消收藏操作异常:', error)
        showToast('操作失败，请稍后重试')
    }
}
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
    margin-bottom: @spacing-md;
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

    &.animate-out {
        animation: fadeOutShrink 0.3s ease-in forwards;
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

// 淡出收缩动画
@keyframes fadeOutShrink {
    from {
        opacity: 1;
        transform: translateY(0) scale(1);
        max-height: 500px;
        margin-bottom: .29rem;
        padding-bottom: .27rem;
    }

    to {
        opacity: 0;
        transform: translateY(-20px) scale(0.8);
        max-height: 0;
        margin-bottom: 0;
        padding-bottom: 0;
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
</style>
