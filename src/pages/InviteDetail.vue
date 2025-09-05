<template>
    <div class="page-container">
        <!-- 使用 Vant 的 van-nav-bar 组件 -->
        <van-nav-bar title="邀请明细" left-arrow @click-left="handleBack" class="custom-nav-bar" />
        <main class="page-content">
            <!-- 统计卡片区域 -->
            <FilterTabs />

            <!-- 明细列表 -->
            <InviteCard />
        </main>
    </div>
</template>

<script setup lang="ts">
// 移除未使用的导入
import FilterTabs from '@/components/invite/InviteFilterTabs.vue'
import InviteCard from '@/components/invite/InviteCard.vue'

// 返回上一页
const handleBack = () => {
    history.back()
}

// 当前FilterTabs组件只用于显示统计卡片，不需要事件处理

// 数据已移到InviteCard组件内部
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
    overflow: hidden; /* 改为hidden，让子组件自己处理滚动 */
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 0; /* 确保flex子元素可以收缩 */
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
</style>
