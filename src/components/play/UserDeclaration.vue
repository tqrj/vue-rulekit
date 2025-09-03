<template>
    <div class="user-declaration">
        <div class="declaration-title">{{ title }}</div>
        <div class="declaration-content" v-html="content"></div>
        <div class="user-line"></div>
    </div>
</template>

<script setup lang="ts">
interface Props {
    title?: string
    content?: string
}

withDefaults(defineProps<Props>(), {
    title: '交友宣言',
    content: '可可爱爱的娱乐陪玩，陪你聊天，陪你无聊可可爱爱的娱乐陪玩，陪你聊天，陪你无聊'
})
</script>

<style lang="less" scoped>
.declaration-title {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: .37rem;
    color: #33384B;
}

.declaration-content {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .37rem;
    color: #7C7C7F;
    margin-top: .11rem;
    white-space: pre-wrap;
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
</style>
