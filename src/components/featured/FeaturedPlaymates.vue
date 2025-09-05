<template>
    <div class="featured-playmates">
        <van-list v-model:loading="loading" :finished="finished" @load="onLoad" :immediate-check="true" :offset="200">
            <div class="playmates-grid">
                <div v-for="(playmate, index) in displayList" :key="playmate.id || index" class="playmate-card"
                    @click="handlePlaymateClick(playmate, index)">
                    <!-- 位置标签 -->
                    <div class="location-tag">{{ playmate.location }}</div>

                    <!-- 收藏图标 -->
                    <div class="favorite-icon">
                        <img v-if="!playmate.isCollected" src="@/assets/images/collect.svg" alt="">
                        <img v-else src="@/assets/images/Collected.svg" alt="">
                    </div>

                    <!-- 头像 -->
                    <div class="avatar-wrapper">
                        <img src="@/assets/images/meinv.webp" class="avatar" alt="">
                    </div>

                    <!-- 用户信息 -->
                    <div class="user-info">
                        <div class="username">{{ playmate.name }}</div>

                        <!-- 标签组 -->
                        <div class="tags-group">
                            <div class="tag gender-tag" :class="playmate.gender">
                                <img v-if="playmate.gender == 'female'" src="@/assets/images/female.svg"
                                    class="gender-icon" alt="" />
                                <img v-else src="@/assets/images/male.svg" class="gender-icon" alt="" />
                            </div>
                            <div class="tag age-tag" :class="playmate.gender">{{ playmate.age }}岁</div>
                            <div class="tag zodiac-tag">{{ playmate.zodiac }}</div>
                            <div class="tag height-tag">{{ playmate.height }}</div>
                        </div>

                        <!-- 描述 -->
                        <div class="description">{{ playmate.description }}</div>
                    </div>
                </div>
            </div>
        </van-list>
    </div>
</template>

<script setup lang="ts">
interface Playmate {
    id?: string | number
    name: string
    location: string
    age: number
    gender: 'male' | 'female'
    zodiac: string
    height: string
    description: string
    avatarColor: string
    isCollected: boolean
}

interface Props {
    playmatesList?: Playmate[]
}

interface Emits {
    (e: 'playmate-click', playmate: Playmate, index: number): void
}

import { ref, computed } from 'vue'

const props = withDefaults(defineProps<Props>(), {

})

const emit = defineEmits<Emits>()

// 无限滚动相关状态
const loading = ref(false)
const finished = ref(false)
const page = ref(1)
const pageSize = 10

// 本地数据列表
const localPlaymatesList = ref<Playmate[]>([])

// 显示列表
const displayList = computed(() => {
    return localPlaymatesList.value
})

// 初始化数据
const initData = () => {
    if (props.playmatesList && props.playmatesList.length > 0) {
        localPlaymatesList.value = [...props.playmatesList]
    }
}

// 模拟加载更多数据
const onLoad = async () => {
    console.log('触发加载更多，当前数据量:', localPlaymatesList.value.length)
    loading.value = true

    // 模拟异步请求
    setTimeout(() => {
        // 这里可以调用API获取更多数据
        // 示例：如果数据少于50条，继续加载
        if (localPlaymatesList.value.length < 50) {
            // 模拟添加更多数据
            const newData = generateMoreData(page.value, pageSize)
            // 将新数据添加到本地列表
            localPlaymatesList.value.push(...newData)
            console.log('加载更多数据:', newData.length, '条')
        } else {
            finished.value = true
            console.log('数据加载完成')
        }

        page.value++
        loading.value = false
        console.log('加载完成，当前数据量:', localPlaymatesList.value.length)
    }, 1000)
}

// 监听props变化，初始化数据
import { watch } from 'vue'
watch(() => props.playmatesList, () => {
    initData()
}, { immediate: true })

// 生成更多测试数据
const generateMoreData = (page: number, size: number): Playmate[] => {
    const data: Playmate[] = []
    const names = ['小可爱', '游戏达人', '技术大神', '萌妹子', '帅气小哥']
    const locations = ['北京', '上海', '广州', '深圳', '杭州', '成都']
    const descriptions = [
        '专业陪玩，技术过硬，带你上分',
        '温柔可爱，声音甜美，陪你聊天',
        '游戏高手，各种游戏都会玩',
        '技术流玩家，专业带飞',
        '娱乐陪玩，让你开心每一天'
    ]

    for (let i = 0; i < size; i++) {
        const randomName = names[Math.floor(Math.random() * names.length)]
        const randomLocation = locations[Math.floor(Math.random() * locations.length)]
        const randomDesc = descriptions[Math.floor(Math.random() * descriptions.length)]

        data.push({
            id: `playmate_${page}_${i}`,
            name: `${randomName}${page}_${i}`,
            location: randomLocation,
            age: 20 + Math.floor(Math.random() * 10),
            gender: Math.random() > 0.5 ? 'female' : 'male',
            zodiac: '摩羯座',
            height: `${160 + Math.floor(Math.random() * 30)}cm`,
            description: randomDesc,
            avatarColor: `hsl(${Math.random() * 360}, 70%, 80%)`,
            isCollected: Math.random() > 0.7
        })
    }

    return data
}

const handlePlaymateClick = (playmate: Playmate, index: number) => {
    emit('playmate-click', playmate, index)
}
</script>

<style lang="less" scoped>
.featured-playmates {
    padding: 0 .48rem;
    margin-top: .51rem;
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
    display: flex;
    flex-wrap: wrap;
    gap: .29rem;
}

.playmate-card {
    background: @bg-card;
    border-radius: @border-radius-lg;
    position: relative;
    box-shadow: @card-shadow;
    cursor: pointer;
    padding-bottom: .4rem;
    display: flex;
    flex-direction: column;
    margin-bottom: @spacing-md;
    width: calc(50% - .145rem);
    flex-shrink: 0;
    align-self: flex-start;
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

    img {
        width: .29rem;
        height: .29rem;
    }
}

.avatar-wrapper {
    width: 100%;
    height: 4.45rem;
    margin-bottom: .13rem;
    overflow: hidden;
    border-radius: @border-radius-lg @border-radius-lg 0 0;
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
        margin-bottom: .12rem;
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
</style>
