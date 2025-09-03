<template>
    <Teleport to="body">
        <div v-if="visible" class="fullscreen-player-overlay" @click="handleClose">
            <div class="fullscreen-player-container" @click.stop>
                <video :src="videoSrc" :poster="posterSrc" :alt="alt" preload="metadata" muted @play="handlePlay"
                    @pause="handlePause" @ended="handleEnded" class="fullscreen-video-player" autoplay ref="videoRef"
                    @click="togglePlayPause">
                    您的浏览器不支持视频播放
                </video>

                <!-- 播放状态指示器 -->
                <div class="play-indicator" v-if="!isPlaying">
                    <van-icon name="play" />
                </div>
                
                <!-- 关闭按钮 -->
                <button class="control-btn close-btn" @click="handleClose">
                    <van-icon name="cross" />
                </button>
            </div>
        </div>
    </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

interface Props {
    visible: boolean
    videoSrc: string
    posterSrc?: string
    alt: string
}

interface Emits {
    (e: 'close'): void
    (e: 'play'): void
    (e: 'pause'): void
    (e: 'ended'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const videoRef = ref<HTMLVideoElement>()
const isPlaying = ref(false)

// 监听visible变化，当显示时自动播放
watch(() => props.visible, async (newVisible) => {
    if (newVisible && videoRef.value) {
        await nextTick()
        try {
            await videoRef.value.play()
            isPlaying.value = true
        } catch (error) {
            console.error('视频自动播放失败:', error)
        }
    }
})

// 切换播放/暂停
const togglePlayPause = () => {
    if (!videoRef.value) return

    if (isPlaying.value) {
        videoRef.value.pause()
    } else {
        videoRef.value.play()
    }
}

// 处理播放
const handlePlay = () => {
    isPlaying.value = true
    emit('play')
}

// 处理暂停
const handlePause = () => {
    isPlaying.value = false
    emit('pause')
}

// 处理播放结束
const handleEnded = () => {
    isPlaying.value = false
    emit('ended')
}

// 关闭全屏播放器
const handleClose = () => {
    if (videoRef.value && !videoRef.value.paused) {
        videoRef.value.pause()
    }
    emit('close')
}
</script>

<style lang="less" scoped>
.fullscreen-player-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.95);
    z-index: 2000;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    animation: fadeIn 0.3s ease-out;
    /* 确保在最顶层，不受父级影响 */
    isolation: isolate;
    transform: translateZ(0);
    /* 重置可能被继承的样式 */
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    color: inherit;
}

.fullscreen-player-container {
    position: relative;
    width: 100%;
    height: 100%;
    cursor: default;
}

.fullscreen-video-player {
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: #000;
    cursor: pointer;
}

.play-indicator {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 90999;
    pointer-events: none;
    
    .van-icon {
        font-size: 1.2rem;
        color: white;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
    }
}

.control-btn {
    width: .8rem;
    height: .8rem;
    background: rgba(0, 0, 0, 0.7);
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    color: white;
    font-weight: bold;

    /* Vant 图标样式 */
    .van-icon {
        font-size: .4rem;
        color: white;
    }
}

/* 关闭按钮样式 */
.close-btn {
    position: absolute;
    top: .4rem;
    left: .4rem;
    z-index: 90999;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}
</style>
