<template>
    <div class="user-video">
        <div class="declaration-title">{{ title }}</div>
        <div class="video-content">
            <div class="video-item" v-for="(item, index) in displayedItems" :key="index">
                <video 
                    :src="item.videoSrc" 
                    :poster="item.posterSrc"
                    :alt="item.alt"
                    preload="metadata"
                    muted
                    @click="handleVideoClick(item, index)"
                    @play="handleVideoPlay(index)"
                    @pause="handleVideoPause(index)"
                    @ended="handleVideoEnded(index)"
                    class="video-player"
                >
                    您的浏览器不支持视频播放
                </video>
                <!-- 播放按钮覆盖层 -->
                <div class="play-overlay" 
                     @click="handleOverlayClick(item, index)"
                     :class="{ 'hidden': videoPlayingStates[index] }">
                    <!-- VIP用户可以播放 -->
                    <div v-if="isVipUser" class="play-icon">▶</div>
                    <!-- 非VIP用户提示开通 -->
                    <div v-else class="vip-lock">
                        <van-icon name="lock" class="lock-icon" />
                        <div class="vip-text">开通VIP</div>
                    </div>
                </div>
            </div>
        </div>
        <div class="more-video" v-if="!showAll && props.videoItems.length > 4" @click="handleShowMore">
            <div class="more-video-title">查看更多</div>
        </div>
        
        <!-- 全屏播放器组件 -->
        <FullscreenVideoPlayer
            :visible="currentFullscreenIndex !== null"
            :video-src="currentFullscreenVideo?.videoSrc || ''"
            :poster-src="currentFullscreenVideo?.posterSrc"
            :alt="currentFullscreenVideo?.alt || ''"
            @close="closeFullscreen"
            @play="handleFullscreenPlay"
            @pause="handleFullscreenPause"
            @ended="handleFullscreenEnded"
        />
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import lunboImg from '@/assets/images/lunbo.png'
import FullscreenVideoPlayer from './FullscreenVideoPlayer.vue'
import { useUserStore } from '@/stores/user'

interface VideoItem {
    videoSrc: string
    posterSrc?: string
    alt: string
}

interface Props {
    title?: string
    videoItems?: VideoItem[]
}

const props = withDefaults(defineProps<Props>(), {
    title: '视频认证',
    videoItems: () => [
        { videoSrc: '/src/assets/videos/sample.mp4', posterSrc: lunboImg, alt: '视频1' },
    ]
})

// 获取用户store
const userStore = useUserStore()

// 控制显示状态
const showAll = ref(false)

// 视频播放状态管理
const videoPlayingStates = ref<{ [key: number]: boolean }>({})

// 当前全屏播放器的索引
const currentFullscreenIndex = ref<number | null>(null)

// 当前全屏播放器的视频数据
const currentFullscreenVideo = computed(() => {
    if (currentFullscreenIndex.value !== null) {
        return displayedItems.value[currentFullscreenIndex.value]
    }
    return null
})

// 判断是否为VIP用户
const isVipUser = computed(() => {
    return userStore.vipLevel !== 0
})

// 计算显示的图片数量
const displayedItems = computed(() => {
    if (showAll.value) {
        return props.videoItems
    } else {
        return props.videoItems.slice(0, 4)
    }
})

// 处理查看更多
const handleShowMore = () => {
    showAll.value = true
}

// 处理遮罩层点击
const handleOverlayClick = (item: VideoItem, index: number) => {
    if (isVipUser.value) {
        // VIP用户可以播放视频
        handleVideoClick(item, index)
    } else {
        // 非VIP用户跳转到VIP开通页面
        handleVipUpgrade()
    }
}

// 处理视频点击
const handleVideoClick = (item: VideoItem, index: number) => {
    // 打开全屏播放器
    currentFullscreenIndex.value = index
}

// 处理VIP开通
const handleVipUpgrade = () => {
    // 跳转到VIP开通页面
    // 这里可以根据你的路由配置来跳转
    // 例如：router.push('/vip-upgrade') 或 router.push('/membership')
    console.log('跳转到VIP开通页面')
    // 如果需要使用router，需要先导入 useRouter
    // const router = useRouter()
    // router.push('/vip-upgrade')
}

// 关闭全屏播放器
const closeFullscreen = () => {
    currentFullscreenIndex.value = null
}

// 处理全屏播放器的播放事件
const handleFullscreenPlay = () => {
    // 全屏播放器的播放状态不影响缩略图的遮罩层
    // 缩略图遮罩层只在缩略图本身播放时才隐藏
}

// 处理全屏播放器的暂停事件
const handleFullscreenPause = () => {
    // 全屏播放器的暂停状态不影响缩略图的遮罩层
}

// 处理全屏播放器的播放结束事件
const handleFullscreenEnded = () => {
    if (currentFullscreenIndex.value !== null) {
        // 播放结束后自动关闭全屏
        currentFullscreenIndex.value = null
    }
}

// 处理视频开始播放
const handleVideoPlay = (index: number) => {
    videoPlayingStates.value[index] = true
}

// 处理视频暂停
const handleVideoPause = (index: number) => {
    videoPlayingStates.value[index] = false
}

// 处理视频播放结束
const handleVideoEnded = (index: number) => {
    videoPlayingStates.value[index] = false
}

// 页面加载时的初始化逻辑（如果需要的话）
onMounted(() => {
    // 可以在这里添加其他初始化逻辑
})

// 页面卸载时的清理逻辑（如果需要的话）
onUnmounted(() => {
    // 可以在这里添加其他清理逻辑
})
</script>

<style lang="less" scoped>
.declaration-title {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: .37rem;
    color: #33384B;
}

.video-content {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: .27rem;
    margin: .4rem auto;

    .video-item {
        width: 100%;
        height: 2.13rem;
        border-radius: .29rem;
        overflow: hidden;
        position: relative;
        cursor: pointer;

        .video-player {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: .29rem;
        }

        .play-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: .29rem;
            transition: all 0.3s ease;
            opacity: 1;
            visibility: visible;

            &:hover {
                background: rgba(0, 0, 0, 0.5);
            }

            &.hidden {
                opacity: 0;
                visibility: hidden;
            }

            .play-icon {
                color: white;
                font-size: .4rem;
                font-weight: bold;
                text-shadow: 0 1px .08rem rgba(0, 0, 0, 0.5);
            }

            .vip-lock {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: .2rem;

                .lock-icon {
                    font-size: .6rem;
                    color: #EA3EC5;
                }

                .vip-text {
                    font-size: .24rem;
                    color: white;
                    font-weight: bold;
                    text-shadow: 0 1px .08rem rgba(0, 0, 0, 0.8);
                }
            }
        }
    }
}

.more-video {
    margin: 0 auto;
    margin-top: .59rem;
    margin-bottom: .77rem;
    width: 3.52rem;
    height: .61rem;
    border-radius: .48rem;
    border: 1px solid #EB57C8;
    text-align: center;
    line-height: .61rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        background: #EB57C8;
        color: white;
    }

    .more-video-title {
        font-weight: 400;
        font-size: .29rem;
        color: #EB57C8;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        transition: color 0.2s ease;
    }

    &:hover .more-video-title {
        color: white;
    }
}
</style>
