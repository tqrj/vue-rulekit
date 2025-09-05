<template>
    <div class="settings-menu">
        <div class="menu-card">
            <!-- 浏览记录 -->
            <div class="menu-item" @click="handleBrowseHistory">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/liulan.svg" class="help-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">浏览记录</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>

            <!-- 联系我们 -->
            <div class="menu-item" @click="handleContact">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/kefu.webp" class="kefu-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">新手必看</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>

            <!-- 帮助中心 -->
            <div class="menu-item" @click="handleHelp">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/help.webp" class="help-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">交易流程</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>
            <!-- 充值提现 -->
            <div class="menu-item" @click="handleRecharge">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/recharge.webp" class="help-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">实力介绍</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>


            <!-- 交流社群 -->
            <!-- <div class="menu-item" @click="handleCommunity">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/group.webp" class="group-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">交流社群</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div> -->

            <!-- 技术支持 -->
            <div class="menu-item" @click="handleSupport">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/support.webp" class="support-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">技术支持</div>
                <div class="menu-sub-text" @click.stop="handleTechnicalSub">{{ technicalSub || '' }}</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useBasicStore } from '@/stores/basic'

const router = useRouter()
const basicStore = useBasicStore()

// 获取土豆公群信息
const technicalSub = basicStore.technicalSub

const emit = defineEmits<{
    contact: []
    help: []
    'browse-history': []
    recharge: []
    community: []
    support: []
}>()

const handleContact = () => {
    // 跳转到文章详情页，参数为1（新手必看）
    router.push({
        name: 'ArticleDetail',
        query: { id: 1 }
    })
}

const handleHelp = () => {
    // 跳转到文章详情页，参数为2（交易流程）
    router.push({
        name: 'ArticleDetail',
        query: { id: 2 }
    })
}

const handleRecharge = () => {
    // 跳转到文章详情页，参数为3（实力介绍）
    router.push({
        name: 'ArticleDetail',
        query: { id: 3 }
    })
}

const handleBrowseHistory = () => {
    emit('browse-history')
}

const handleCommunity = () => {
    emit('community')
}

const handleSupport = () => {
    emit('support')
}

const handleTechnicalSub = () => {
    // 获取技术支持链接并打开新窗口
    const technicalSupportUrl = basicStore.technicalSupport
    if (technicalSupportUrl) {
        window.open(technicalSupportUrl, '_blank')
    } else {
        console.warn('技术支持链接为空')
    }
}
</script>

<style lang="less" scoped>
.settings-menu {
    padding: 0 .4rem;
    margin-bottom: .4rem;
}

.menu-card {
    background: #FFFFFF;
    border-radius: .51rem;
    overflow: hidden;
}

.menu-item {
    display: flex;
    align-items: center;
    padding: .53rem .43rem;
    border-bottom: 1px solid #F5F5F5;
    cursor: pointer;
    transition: all 0.2s ease;

    &:last-child {
        border-bottom: none;
    }

    &:active {
        background: #F8F9FA;
    }
}

.menu-icon {
    margin-right: .43rem;

    .icon-bg {
        width: .8rem;
        height: .8rem;
        background: #F5F5F5;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;

        .kefu-icon,
        .help-icon,
        .recharge-icon,
        .group-icon,
        .support-icon {
            width: .4rem;
            height: .4rem;
        }
    }
}

.menu-text {
    flex: 1;
    font-size: .37rem;
    color: #33384B;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.menu-sub-text {
    font-size: .28rem;
    color: #999;
    margin-right: .2rem;
    cursor: pointer;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    
    &:hover {
        color: #666;
    }
}

.menu-arrow {
    color: #C7CCD6;
    font-size: .32rem;
}
</style>
