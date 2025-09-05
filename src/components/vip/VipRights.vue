<template>
    <div class="vip-rights">
        <div class="rights-header">
            <div class="title-line"></div>
            <h2 class="rights-title">权益介绍</h2>
            <div class="title-line"></div>
        </div>

        <div class="rights-content">
            <div class="current-package" v-if="currentPackage">
                <div class="package-info">
                    <div class="package-level">{{ currentPackage.level_name }} · {{ currentPackage.days }}天</div>
                </div>
                <div class="package-description" v-html="formattedDescription"></div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface Props {
    currentLevel?: number // 当前选中的VIP等级
}

const props = withDefaults(defineProps<Props>(), {
    currentLevel: () => 0
})

import { computed } from 'vue'
import { useVipStore } from '@/stores/vip'
import type { VipPackage } from '@/types/api'

const vipStore = useVipStore()

// 获取当前选中的VIP套餐
const currentPackage = computed(() => {
    // 根据传入的currentLevel获取对应的套餐
    if (props.currentLevel > 0) {
        return vipStore.sortedPackages.find(pkg => pkg.level === props.currentLevel)
    }
    // 如果没有传入等级或等级为0，返回第一个套餐
    return vipStore.sortedPackages[0]
})

// 解析描述内容为行数组
const descriptionLines = computed(() => {
    if (!currentPackage.value?.description) return []
    
    return currentPackage.value.description
        .split('\n')
        .filter(line => line.trim())
        .map(line => line.trim())
})

// 格式化描述内容，添加换行和缩进
const formattedDescription = computed(() => {
    if (!currentPackage.value?.description) return ''
    return currentPackage.value.description
        .replace(/\n/g, '<br>') // 替换换行符为<br>
        .replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;') // 替换制表符为空格
})
</script>

<style lang="less" scoped>
.vip-rights {
    width: 100%;
    background: rgba(255, 255, 255, 0.2);
    border-radius: .37rem .37rem 0 0;
}

.rights-header {
    text-align: center;
    padding: .59rem 0 .43rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.rights-title {
    font-size: .4rem;
    font-weight: 600;
    color: #FFFFFF;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    margin: 0;
}

.title-line {
    width: 2.69rem;
    height: .05rem;
    margin: 0 .69rem;
    border: 1px solid;
    border-image: linear-gradient(63deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.5)) 1 1;

    &:last-child {
        border-image: linear-gradient(63deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0)) 1 1;
    }
}

.rights-content {
    padding: 0 .4rem .4rem .4rem;
}

.current-package {
    background: rgba(255, 255, 255, 0.1);
    border-radius: .27rem;
    padding: .53rem;
}

.package-info {
    margin-bottom: .43rem;
}

.package-level {
    font-size: .32rem;
    color: #f6f6ff98;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    padding: .16rem .27rem;
    background: rgba(255, 255, 255, 0.2);
    border-radius: .2rem;
    display: inline-block;
}

.package-description {
    font-size: .32rem;
    color: #f6f6ff98;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    line-height: 1.5;
    
    :deep(br) {
        margin-bottom: .27rem;
    }
}
</style>