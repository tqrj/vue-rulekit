<template>
    <div class="page-container">
        <!-- 使用 Vant 的 van-nav-bar 组件 -->
        <van-nav-bar :class="['custom-nav-bar', { 'nav-fixed': isNavFixed }]" left-arrow @click-left="handleBack" />
        <main class="page-content" @scroll="handleScroll">
            <!-- 轮播组件 -->
            <PlayCarousel :carousel-items="playmateData.media && playmateData.media.length > 0 ? playmateData.media.map((img, index) => ({
                id: index + 1,
                src: img
            })) : []" />
            <!-- Card 覆盖在轮播组件上方 -->
            <div class="User-card">
                <!-- 用户基本信息 -->
                <div class="user-wapper">
                    <UserAvatar
                        :avatar-src="playmateData.media && playmateData.media.length > 0 ? playmateData.media[0] : '/src/assets/images/meinv.png'"
                        :alt="playmateData.channel_name" />
                    <UserInfo :user-name="playmateData.id" gender="female" />
                    <UserGroup :location="`${playmateData.province}${playmateData.city ? '·' + playmateData.city : ''}`"
                        :user-id="playmateData.id" @copy="handleCopyId" />
                    <div class="user-line"></div>
                </div>
                <!-- 交友宣言 -->
                <UserDeclaration title="交友宣言"
                    :content="playmateData.filterText" />
                <!-- 基本信息 -->
                <BasicInfo title="基本信息" :info-items="[
                    { label: '年龄', value: `${playmateData.age}岁`, type: 'age' },
                    { label: '身高', value: `${playmateData.height}cm`, type: 'height' },
                    { label: '体重', value: `${playmateData.weight}kg`, type: 'weight' }
                ]" />
                <!-- 籍贯-职业-兴趣爱好 -->
                <UserMarks :mark-items="[
                    { label: '籍贯', value: `${playmateData.province}${playmateData.city}` },
                    { label: '职业', value: playmateData.job || '未知' },
                    { label: '罩杯', value: playmateData.bra_size || '未知' },
                    { label: '特殊标签', value: `${playmateData.virgin ? '非处' : '处女'} | ${playmateData.no_condom_after_test ? '可无套' : '戴套'}` }
                ]" />
                <div class="user-line"></div>
                <!-- 个人动态 -->
                <UserDynamic title="个人动态" :dynamic-items="playmateData.media && playmateData.media.length > 0 ? playmateData.media.map((img, index) => ({
                    imageSrc: img,
                    alt: `${playmateData.channel_name}的动态图片${index + 1}`
                })) : []" v-show="playmateData.media && playmateData.media.length > 0" />
                <!-- 视频认证 -->
                <UserVideo title="视频认证" :video-items="playmateData.video && playmateData.video.length > 0 ? playmateData.video.map((video, index) => ({
                    videoSrc: video,
                    alt: `${playmateData.channel_name}的视频认证${index + 1}`
                })) : []" v-show="playmateData.video && playmateData.video.length > 0" />
            </div>
        </main>
        <div class="footer-wapper">
            <div class="footer-left">
                <img src="@/assets/images/collet.png" class="footer-left-collection" alt="">
                <div class="footer-left-collection-title">收藏</div>
            </div>
            <div class="footer-like" @click="handleChat">私聊TA</div>

        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import PlayCarousel from '@/components/play/PlayCarousel.vue'
import UserAvatar from '@/components/play/UserAvatar.vue'
import UserInfo from '@/components/play/UserInfo.vue'
import UserGroup from '@/components/play/UserGroup.vue'
import UserDeclaration from '@/components/play/UserDeclaration.vue'
import BasicInfo from '@/components/play/BasicInfo.vue'
import UserMarks from '@/components/play/UserMarks.vue'
import UserDynamic from '@/components/play/UserDynamic.vue'
import UserVideo from '@/components/play/UserVideo.vue'


// 路由实例
const route = useRoute()

// 接收传递过来的数据
const playmateData = ref({
    id: '',
    channel_name: '',
    age: '',
    height: '',
    weight: '',
    bra_size: '',
    virgin: '',
    no_condom_after_test: '',
    province: '',
    city: '',
    job: '',
    media: [] as string[],
    video: [] as string[],
    filterText: ''
})

// 页面加载时获取数据
onMounted(() => {
    // 从sessionStorage中获取传递的数据
    try {
        const storedData = sessionStorage.getItem('currentPlaymateData')
        if (storedData) {
            const parsedData = JSON.parse(storedData)
            playmateData.value = {
                id: parsedData.id || '',
                channel_name: parsedData.channel_name || '',
                age: parsedData.age || '',
                height: parsedData.height || '',
                weight: parsedData.weight || '',
                bra_size: parsedData.bra_size || '',
                virgin: parsedData.virgin || '',
                no_condom_after_test: parsedData.no_condom_after_test || '',
                province: parsedData.province || '',
                city: parsedData.city || '',
                job: parsedData.job || '',
                media: parsedData.media || [],
                video: parsedData.video || [],
                filterText: parsedData.filterText || ''
            }

            console.log('接收到的陪玩数据:', playmateData.value)

            // 清除sessionStorage中的数据，避免数据泄露
            sessionStorage.removeItem('currentPlaymateData')
        } else {
            console.warn('未找到陪玩数据，可能需要重新选择')
        }
    } catch (error) {
        console.error('解析陪玩数据失败:', error)
    }
})

// 返回上一页
const handleBack = () => {
    history.back()
}

// 导航栏固定状态
const isNavFixed = ref(false)

// 处理滚动事件
const handleScroll = (event: Event) => {
    const target = event.target as HTMLElement
    const scrollTop = target.scrollTop

    // User-card 距离顶部的距离：50vh - 46px
    // 50vh = 50% * 视口高度
    const viewportHeight = window.innerHeight
    const userCardTop = viewportHeight * 0.5 // 50vh
    const threshold = userCardTop - 60 // 距离顶部46px时触发

    isNavFixed.value = scrollTop > threshold
}

// 处理复制ID
const handleCopyId = (userId: string) => {
    // 这里可以添加复制到剪贴板的逻辑
    console.log('复制ID:', userId)
}

// 处理私聊
const handleChat = () => {
    // 这里可以添加私聊逻辑
    console.log('点击私聊')
}
</script>

<style lang="less" scoped>
.page-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    width: 100%;
}

.page-content {
    flex: 1;
    overflow-y: auto;
    position: relative;
}

// Vant 导航栏的自定义样式
.custom-nav-bar {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    background-color: transparent;
    transition: all 0.3s ease;
    z-index: 100;

    // 移除 Vant 导航栏默认的底部边框
    &::after {
        border-bottom-width: 0 !important;
    }

    .van-nav-bar__title,
    .van-nav-bar__text {
        color: #33384B;
    }

    .van-nav-bar__title {
        font-weight: 600;
        font-size: .4rem;
    }

    // 针对左箭头的选择器
    :deep(.van-nav-bar__left .van-icon) {
        color: #fff !important;
    }

    // 固定状态样式
    &.nav-fixed {
        position: fixed;
        background-color: #fff;

        :deep(.van-nav-bar__left .van-icon) {
            color: #33384B !important;
        }

        .van-nav-bar__text {
            color: #33384B;
        }
    }
}

.User-card {
    position: absolute;
    top: 50vh;
    width: 100%;
    background: #FFFFFF;
    border-radius: .51rem .51rem 0 0;
    padding: 0 .4rem;
    z-index: 20;
}

.user-line {
    width: 100%;
    height: 1px;
    background: repeating-linear-gradient(to right,
            #E2E5F8,
            #E2E5F8 3px,
            transparent 6px,
            transparent 6px);
    margin: .43rem auto;
}

.footer-wapper {
    width: 100%;
    height: 1.87rem;
    background: #FFFFFF;
    border-radius: .51rem .51rem 0 0;
    box-shadow: 0px -2px 8px rgba(236, 69, 195, 0.3);
    z-index: 30;
    display: flex;
    align-items: center;
    padding: 0 .4rem;
    justify-content: space-between;

}

.footer-left {
    display: flex;
    align-items: center;
    margin-left: .29rem;

    .footer-left-collection {
        width: .53rem;
        height: .51rem;
        margin-right: .24rem;
    }

    .footer-left-collection-title {
        font-weight: 400;
        font-size: .29rem;
        color: #8D919E;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
    }
}

.footer-like {
    width: 6.32rem;
    height: 1.07rem;
    background: linear-gradient(180deg, #EA3EC5 0%, #F573B2 100%), #D8D8D8;
    border-radius: .53rem;
    text-align: center;
    line-height: 1.07rem;
    font-weight: 500;
    font-size: .4rem;
    color: #FFFFFF;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;

    &:active {
        transform: scale(0.95);
        background: linear-gradient(180deg, #D032A8 0%, #E065A0 100%);
    }

    &:hover {
        background: linear-gradient(180deg, #F045D5 0%, #F783C2 100%);
    }
}
</style>
