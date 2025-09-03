<template>
    <div class="page-container">
        <!-- 使用 Vant 的 van-nav-bar 组件 -->
        <van-nav-bar title="钱包明细" left-arrow @click-left="handleBack" class="custom-nav-bar" />
        <main class="page-content">
            <!-- 筛选区域 -->
            <FilterTabs @tab-change="handleTabChange" />
            <!-- 明细列表 -->
            <div class="detail-list">
                <DetailCard v-for="detail in detailList" :key="detail.id" :detail="detail" />
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import FilterTabs from '@/components/wallet/WalletFilterTabs.vue'
import DetailCard from '@/components/wallet/DetailCard.vue'
import walletleft from '@/assets/images/walletleft.png'

// 返回上一页
const handleBack = () => {
    history.back()
}

// 处理筛选标签变化
const handleTabChange = (tabKey: string) => {
    console.log('筛选标签变化:', tabKey)
    // 这里可以根据筛选条件过滤数据
}

// 模拟明细数据
const detailList = ref([
    {
        id: 1,
        icon: walletleft,
        type: '充值',
        amount: 1000.00,
        time: '2025.8.20 12:00:12',
        remark: '银行卡充值'
    },
    {
        id: 2,
        icon: walletleft,
        type: '提现',
        amount: -500.00,
        time: '2025.8.19 15:30:25',
        remark: '提现到银行卡'
    },
    {
        id: 3,
        icon: walletleft,
        type: '收益',
        amount: 25.50,
        time: '2025.8.18 09:15:30',
        remark: '投资理财收益'
    },
    {
        id: 4,
        icon: walletleft,
        type: '消费',
        amount: -23.34,
        time: '2025.8.17 14:20:18',
        remark: '购买商品'
    }
])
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
    background: url("@/assets/images/topbg.png") no-repeat 100% 100%;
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
