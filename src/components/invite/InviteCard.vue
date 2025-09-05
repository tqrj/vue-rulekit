<template>
    <div class="invite-wapper">
        <div class="list-tabs">
            <div class="list-tabs-item" :class="{ 'active': activeTab === 'invite' }" @click="handleTabClick('invite')">
                <span>邀请明细</span>
            </div>
            <div class="list-tabs-item" :class="{ 'active': activeTab === 'consume' }"
                @click="handleTabClick('consume')">
                <span>消费明细</span>
            </div>
        </div>
        <div class="list-content">
            <div class="content-wrapper"
                :style="{ transform: `translateX(-${activeTab === 'consume' ? '50%' : '0%'})` }"
                @touchstart="handleTouchStart" @touchend="handleTouchEnd">
                <!-- 邀请明细内容 -->
                <div class="content-item invite-content" @scroll="handleScroll">
                    <!-- 表头 -->
                    <div class="list-header invite-header">
                        <div class="header-time">邀请时间</div>
                        <div class="header-id">好友ID</div>
                    </div>

                    <!-- 空状态提示 -->
                    <div v-if="!isLoading && inviteList.length === 0" class="empty-state">
                        <van-empty description="暂无邀请记录" />
                    </div>

                    <!-- 列表项 -->
                    <div v-else-if="inviteList.length > 0" class="invite-item" v-for="invite in inviteList"
                        :key="invite.id">
                        <div class="item-time">{{ formatTime(invite.register_time) }}</div>
                        <div class="item-friend">
                            <div class="friend-avatar">
                                <img :src="invite.avatar || avatar" :alt="invite.nick_name" />
                            </div>
                            <div class="friend-id">{{ invite.uid }}</div>
                        </div>
                    </div>

                    <!-- 加载更多提示 -->
                    <div v-if="hasMore && inviteList.length > 0" class="loading-more">
                        <van-loading type="spinner" size="16px" color="#EB57C8" />
                        <span>加载中...</span>
                    </div>
                </div>

                <!-- 消费明细内容 -->
                <div class="content-item invite-content" @scroll="handleConsumerScroll">
                    <!-- 表头 -->
                    <div class="list-header consume-header">
                        <div class="header-amount">消费金额</div>
                        <div class="header-user">用户信息</div>
                    </div>
                    <!-- 空状态提示 -->
                    <div v-if="!isConsumerLoading && consumerList.length === 0" class="empty-state">
                        <van-empty description="暂无消费记录" />
                    </div>

                    <!-- 列表项 -->
                    <div v-else-if="consumerList.length > 0" class="consumer-item" v-for="consumer in consumerList"
                        :key="consumer.id">
                        <div class="item-amount">
                            {{ consumer.amount }}
                        </div>
                        <div class="item-user">
                            <div class="user-avatar">
                                <img :src="consumer.avatar || avatar" :alt="consumer.nick_name" />
                            </div>
                            <div class="user-id">{{ consumer.uid }}</div>
                        </div>
                    </div>

                    <!-- 加载更多提示 -->
                    <div v-if="hasConsumerMore && consumerList.length > 0" class="loading-more">
                        <van-loading type="spinner" size="16px" color="#EB57C8" />
                        <span>加载中...</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

import { getInvitationRecords, getInvitationConsumerRecords } from '@/api/home'
import { formatTime } from '@/utils/date'
import avatar from '@/assets/images/meinv.webp'

const activeTab = ref('invite')
const startX = ref(0)
const currentX = ref(0)
const isDragging = ref(false)
const touchStartTime = ref(0)

// 邀请记录相关状态
const inviteList = ref<any[]>([])
const isLoading = ref(false)
const hasMore = ref(true)
const currentPage = ref(0)
const pageSize = 10

// 消费记录相关状态
const consumerList = ref<any[]>([])
const isConsumerLoading = ref(false)
const hasConsumerMore = ref(true)
const currentConsumerPage = ref(0)
const consumerPageSize = 10

const handleTabClick = (tab: string) => {
    activeTab.value = tab

    // 根据标签页加载对应数据
    if (tab === 'invite' && inviteList.value.length === 0) {
        loadInvitationRecords()
    } else if (tab === 'consume' && consumerList.value.length === 0) {
        loadConsumerRecords()
    }
}

// 触摸开始事件
const handleTouchStart = (e: TouchEvent) => {
    startX.value = e.touches[0].clientX
    currentX.value = startX.value
    isDragging.value = true

    // 记录触摸开始时间，用于区分点击和滑动
    touchStartTime.value = Date.now()
}

// 触摸结束事件
const handleTouchEnd = (e: TouchEvent) => {
    if (!isDragging.value) return

    const diffX = currentX.value - startX.value
    const touchEndTime = Date.now()
    const touchDuration = touchEndTime - touchStartTime.value
    const threshold = 50 // 滑动阈值

    // 只有在滑动距离足够大且时间足够短时才认为是有效的滑动
    if (Math.abs(diffX) > threshold && touchDuration < 300) {
        if (diffX > 0 && activeTab.value === 'consume') {
            // 向右滑动，切换到邀请明细
            activeTab.value = 'invite'
        } else if (diffX < 0 && activeTab.value === 'invite') {
            // 向左滑动，切换到消费明细
            activeTab.value = 'consume'
        }
    }

    isDragging.value = false
}

// 使用更安全的触摸事件处理
let contentWrapper: HTMLElement | null = null

onMounted(() => {
    contentWrapper = document.querySelector('.content-wrapper')
    if (contentWrapper) {
        // 使用 passive: false 来允许阻止默认行为，但添加事件可取消检查
        contentWrapper.addEventListener('touchmove', handleTouchMoveSafe, { passive: false })
    }

    // 页面加载时获取邀请记录
    loadInvitationRecords()

    // 页面加载时获取消费记录
    loadConsumerRecords()
})

onUnmounted(() => {
    if (contentWrapper) {
        contentWrapper.removeEventListener('touchmove', handleTouchMoveSafe)
    }
})

// 安全的触摸移动处理函数
const handleTouchMoveSafe = (e: TouchEvent) => {
    if (!isDragging.value) return

    currentX.value = e.touches[0].clientX
    const diffX = currentX.value - startX.value

    // 只有在水平滑动距离足够大且事件可取消时才阻止默认行为
    if (Math.abs(diffX) > 15 && e.cancelable) {
        e.preventDefault()
    }
}

// 获取邀请记录
const loadInvitationRecords = async (isLoadMore = false) => {
    try {
        if (isLoadMore) {
            // 加载更多时不显示loading，保持滚动流畅
        } else {
            isLoading.value = true
        }

        const result = await getInvitationRecords({
            offset: currentPage.value * pageSize,
            limit: pageSize
        })

        if (result.code === 200) {
            // 安全处理 list 为 null 的情况
            const listData = result.data?.list || []

            if (isLoadMore) {
                // 加载更多，追加数据（过滤掉null值）
                if (Array.isArray(listData) && listData.length > 0) {
                    inviteList.value.push(...listData)
                }
            } else {
                // 首次加载，替换数据（确保是数组）
                inviteList.value = Array.isArray(listData) ? listData : []
            }

            // 检查是否还有更多数据
            const total = result.data?.total || 0
            hasMore.value = inviteList.value.length < total

            console.log('邀请记录加载成功:', {
                total: total,
                currentCount: inviteList.value.length,
                hasMore: hasMore.value,
                listData: listData
            })
        }

    } finally {
        isLoading.value = false
    }
}

// 获取消费记录
const loadConsumerRecords = async (isLoadMore = false) => {
    try {
        if (isLoadMore) {
            // 加载更多时不显示loading，保持滚动流畅
        } else {
            isConsumerLoading.value = true
        }

        const result = await getInvitationConsumerRecords({
            offset: currentConsumerPage.value * consumerPageSize,
            limit: consumerPageSize
        })

        if (result.code === 200) {
            // 安全处理 list 为 null 的情况
            const listData = result.data?.list || []

            if (isLoadMore) {
                // 加载更多，追加数据（过滤掉null值）
                if (Array.isArray(listData) && listData.length > 0) {
                    consumerList.value.push(...listData)
                }
            } else {
                // 首次加载，替换数据（确保是数组）
                consumerList.value = Array.isArray(listData) ? listData : []
            }

            // 检查是否还有更多数据
            const total = result.data?.total || 0
            hasConsumerMore.value = consumerList.value.length < total

            console.log('消费记录加载成功:', {
                total: total,
                currentCount: consumerList.value.length,
                hasMore: hasConsumerMore.value,
                listData: listData
            })
        }

    } finally {
        isConsumerLoading.value = false
    }
}

// 无线滚动加载更多
const handleScroll = (e: Event) => {
    const target = e.target as HTMLElement
    if (!target) return

    // 检查是否滚动到底部
    const { scrollTop, scrollHeight, clientHeight } = target
    const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100 // 距离底部100px时触发（增加距离）

    if (isNearBottom && hasMore.value && !isLoading.value) {
        // 添加防抖，避免频繁触发
        if ((handleScroll as any).debounceTimer) {
            clearTimeout((handleScroll as any).debounceTimer)
        }

        (handleScroll as any).debounceTimer = setTimeout(() => {
            // 再次检查状态，避免重复加载
            if (hasMore.value && !isLoading.value) {
                currentPage.value++
                loadInvitationRecords(true)
                console.log('触发加载更多，当前页:', currentPage.value)
            }
        }, 500) // 500ms 防抖延迟
    }
}; (handleScroll as any).debounceTimer = null

// 无线滚动加载更多
const handleConsumerScroll = (e: Event) => {
    const target = e.target as HTMLElement
    if (!target) return

    // 检查是否滚动到底部
    const { scrollTop, scrollHeight, clientHeight } = target
    const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100 // 距离底部100px时触发（增加距离）

    if (isNearBottom && hasConsumerMore.value && !isConsumerLoading.value) {
        // 添加防抖，避免频繁触发
        if ((handleConsumerScroll as any).debounceTimer) {
            clearTimeout((handleConsumerScroll as any).debounceTimer)
        }

        (handleConsumerScroll as any).debounceTimer = setTimeout(() => {
            // 再次检查状态，避免重复加载
            if (hasConsumerMore.value && !isConsumerLoading.value) {
                currentConsumerPage.value++
                loadConsumerRecords(true)
                console.log('触发加载更多，当前页:', currentConsumerPage.value)
            }
        }, 500) // 500ms 防抖延迟
    }
}; (handleConsumerScroll as any).debounceTimer = null
</script>

<style lang="less" scoped>
.invite-wapper {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    /* 确保flex子元素可以收缩 */
}

.list-tabs {
    display: flex;
    align-items: center;
    justify-content: space-around;
    flex-shrink: 0;
    /* 防止tabs被压缩 */
}

.list-tabs-item {
    font-family: PingFang, PingFang SC, sans-serif;
    font-weight: 400;
    font-size: .37rem;
    color: #33384B;
    position: relative;

    span {
        position: relative;
        z-index: 1;
    }

    &.active {
        span {
            font-weight: 500;
            font-size: .37rem;
            color: #33384B;
        }
    }
}

.list-tabs-item.active::after {
    content: '';
    display: block;
    width: 100%;
    height: .21rem;
    background: linear-gradient(180deg, #F78AEF 0%, #EC52DB 100%);
    border-radius: 0.11rem;
    position: absolute;
    bottom: 0;
    z-index: 0;
}

.list-content {
    background: #FFFFFF;
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    border-radius: .37rem;
    flex: 1;
    margin: .51rem .4rem;
    overflow: hidden;
    min-height: 0;
    /* 确保flex子元素可以收缩 */
}

.content-wrapper {
    display: flex;
    width: 200%;
    height: 100%;
    transition: transform 0.3s ease;
    user-select: none;
    /* 防止文本选择 */
    touch-action: pan-y;
    /* 只允许垂直滚动，水平滑动由JavaScript处理 */
}

.content-item {
    width: 50%;
    height: 100%;
    overflow-y: auto;
    padding: 0 .16rem;
    -webkit-overflow-scrolling: touch;
    /* 增强iOS滚动体验 */
}

// 基础表头样式
.list-header {
    display: flex;
    padding-top: .45rem;
    padding-bottom: .43rem;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .32rem;
    color: #C0C2CA;
    position: sticky;
    top: 0;
    background: #FFFFFF;
    z-index: 10;
}

// 邀请明细表头样式
.invite-header {
    justify-content: space-around;
}

// 消费明细表头样式
.consume-header {
    justify-content: space-around;
}


.header-time {
    text-align: left;
}

.header-id {
    text-align: right;
}


.header-amount {
    text-align: left;
}

.header-user {
    text-align: right;
}

// 加载更多提示样式
.loading-more {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: .4rem 0;
    gap: .2rem;

    span {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: .28rem;
        color: #C0C2CA;
    }
}

.invite-item {
    border-radius: .56rem;
    height: 1.12rem;
    display: flex;
    justify-content: space-around;
    align-items: center;
    margin-bottom: .27rem;

    &:nth-child(odd) {
        background: #FFF6FE;
    }

    &:nth-child(even) {
        background: #F6F7FF;
    }
}

.item-time {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .35rem;
    color: #33384B;
}

.item-friend {
    display: flex;
    align-items: center;
    gap: .2rem;
}

.friend-avatar {
    width: .6rem;
    height: .6rem;
    border-radius: 50%;
    overflow: hidden;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
}

.friend-id {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .35rem;
    color: #33384B;
}

.consumer-item {
    border-radius: .56rem;
    height: 1.5rem;
    display: flex;
    justify-content: space-around;
    align-items: center;
    margin-bottom: .27rem;

    &:nth-child(odd) {
        background: #FFF6FE;
    }

    &:nth-child(even) {
        background: #F6F7FF;
    }
}

.item-amount {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .35rem;
    color: #EB5757; /* 统一使用红色 */
}

.item-user {
    display: flex;
    align-items: center;
    gap: .2rem;
}

.user-avatar {
    width: .6rem;
    height: .6rem;
    border-radius: 50%;
    overflow: hidden;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
}

.user-id {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .35rem;
    color: #33384B;
}
</style>
