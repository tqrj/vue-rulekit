<template>
    <div class="user-group">
        <div class="ip-item">
            <div class="ip-item-icon">
                <img :src="ipIcon" alt="位置">
            </div>
            <div class="ip-item-title">{{ location }}</div>
        </div>
        <div class="id-item" v-if="false">
            ID：{{ userId }}
        </div>
        <div class="copy-item" @click="handleCopy" v-if="false">
            <div class="copy-item-icon">|</div>
            <div class="copy-item-title">复制</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import ipIcon from '@/assets/images/ip.webp'

interface Props {
    location?: string
    userId?: string
    ipIcon?: string
}

const emit = defineEmits<{
    copy: [userId: string]
}>()

withDefaults(defineProps<Props>(), {
    location: '江苏·连云港',
    userId: '1234567890',
    ipIcon: ipIcon
})

const handleCopy = () => {
    emit('copy', '1234567890')
}
</script>

<style lang="less" scoped>
.user-group {
    display: flex;
    align-items: center;
    margin-top: .27rem;
}

.ip-item {
    display: flex;
    align-items: center;

    .ip-item-icon {
        width: .24rem;
        height: .35rem;
        margin-right: .11rem;

        img {
            width: 100%;
        }
    }

    .ip-item-title {
        font-weight: 400;
        font-size: .35rem;
        color: #7C7C7F;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
    }
}

.id-item {
    font-weight: 400;
    font-size: .35rem;
    color: #7C7C7F;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    margin-left: .61rem;
}

.copy-item {
    display: flex;
    align-items: end;
    cursor: pointer;

    .copy-item-icon {
        font-weight: 400;
        font-size: .35rem;
        color: #7C7C7F;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        margin: 0 .27rem;
    }

    .copy-item-title {
        font-weight: 400;
        font-size: .32rem;
        color: #59C0FF;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
    }
}
</style>
