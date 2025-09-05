<template>
    <div class="User-avatar">
        <img :src="avatarSrc" :alt="alt">
    </div>
</template>

<script setup lang="ts">
import lunboImg from '@/assets/images/lunbo.webp'

interface Props {
    avatarSrc?: string
    alt?: string
}

withDefaults(defineProps<Props>(), {
    avatarSrc: lunboImg,
    alt: '用户头像'
})
</script>

<style lang="less" scoped>
.User-avatar {
    position: absolute;
    top: 0;
    left: .64rem;
    transform: translateY(-50%);
    width: 58px;
    height: 58px;
    border: 2px solid #fff;
    border-radius: 50%;

    img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
    }
}
</style>
