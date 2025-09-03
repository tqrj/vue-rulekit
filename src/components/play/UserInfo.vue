<template>
    <div class="User-info">
        <div class="User-name">{{ userName }}</div>
        <div class="user-sexs">
            <img :src="genderIcon" :alt="gender">
        </div>
    </div>
</template>

<script setup lang="ts">
import femaleIcon from '@/assets/images/female.svg'

interface Props {
    userName?: string
    gender?: string
    genderIcon?: string
}

withDefaults(defineProps<Props>(), {
    userName: 'Qn.因子.温柔话多',
    gender: 'female',
    genderIcon: femaleIcon
})
</script>

<style lang="less" scoped>
.User-info {
    display: flex;
    align-items: center;
    margin-top: .83rem;

    .User-name {
        font-weight: 500;
        font-size: .43rem;
        color: #33384B;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        margin-right: .11rem;
    }

    .user-sexs {
        width: .37rem;
        height: .37rem;

        img {
            width: 100%;
        }
    }
}
</style>
