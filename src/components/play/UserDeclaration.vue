<template>
    <div class="user-declaration">
        <div class="declaration-title">{{ title }}</div>
        <div class="more-video" v-show="!showAll" @click="handleShowMore">
            <div class="more-video-title">查看更多</div>
        </div>
        <div class="declaration-content" v-html="content" v-show="showAll"></div>

    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
interface Props {
    title?: string
    content?: string
}

withDefaults(defineProps<Props>(), {
    title: '交友宣言',
    content: '可可爱爱的娱乐陪玩，陪你聊天，陪你无聊可可爱爱的娱乐陪玩，陪你聊天，陪你无聊'
})

const showAll = ref(false)

// 处理查看更多
const handleShowMore = () => {
    showAll.value = true
}

</script>

<style lang="less" scoped>
.declaration-title {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: .37rem;
    color: #33384B;
    margin-bottom: 0.4rem;
}

.declaration-content {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .37rem;
    color: #7C7C7F;
    margin-top: .11rem;
    white-space: pre-wrap;
    margin-bottom: 0.4rem;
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
