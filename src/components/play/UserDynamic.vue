<template>
    <div class="user-dynamic">
        <div class="declaration-title">{{ title }}</div>
        <div class="dynamic-content">
            <div class="dynamic-item" v-for="(item, index) in displayedItems" :key="index" @click="handleImageClick(index)">
                <img :src="item.imageSrc" :alt="item.alt">
            </div>
        </div>
        <div class="more-dynamic" v-if="!showAll && props.dynamicItems.length > 4" @click="handleShowMore">
            <div class="more-dynamic-title">查看更多</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { showImagePreview } from 'vant'
import lunboImg from '@/assets/images/lunbo.png'

interface DynamicItem {
    imageSrc: string
    alt: string
}

interface Props {
    title?: string
    dynamicItems?: DynamicItem[]
}

const props = withDefaults(defineProps<Props>(), {
    title: '个人动态',
    dynamicItems: () => [
        { imageSrc: lunboImg, alt: '动态图片1' },
        { imageSrc: lunboImg, alt: '动态图片2' },
        { imageSrc: lunboImg, alt: '动态图片3' },
        { imageSrc: lunboImg, alt: '动态图片4' },
        { imageSrc: lunboImg, alt: '动态图片5' }
    ]
})

// 控制显示状态
const showAll = ref(false)

// 计算显示的图片数量
const displayedItems = computed(() => {
    if (showAll.value) {
        return props.dynamicItems
    } else {
        return props.dynamicItems.slice(0, 4)
    }
})

// 处理查看更多
const handleShowMore = () => {
    showAll.value = true
}

// 处理图片点击，打开预览
const handleImageClick = (startPosition: number) => {
    // 获取所有图片的URL数组
    const imageUrls = displayedItems.value.map(item => item.imageSrc)
    
    // 使用Vant的ImagePreview组件预览图片
    showImagePreview({
        images: imageUrls,
        startPosition: startPosition,
        closeable: true,
        closeIconPosition: 'top-right',
        swipeDuration: 300,
        showIndex: true,
        showIndicators: true
    })
}
</script>

<style lang="less" scoped>
.declaration-title {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: .37rem;
    color: #33384B;
}

.dynamic-content {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: .27rem;
    margin: .4rem auto;

    .dynamic-item {
        width: 100%;
        height: 2.13rem;
        border-radius: .29rem;
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.2s ease, box-shadow 0.2s ease;

        &:hover {
            transform: scale(1.05);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }
}

.more-dynamic {
    margin: 0 auto;
    margin-top: .59rem;
    margin-bottom: .77rem;
    width: 3.52rem;
    height: .61rem;
    border-radius: .48rem;
    border: 1px solid #EB57C8;
    text-align: center;
    line-height: .61rem;

    .more-dynamic-title {
        font-weight: 400;
        font-size: .29rem;
        color: #EB57C8;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
    }
}
</style>
