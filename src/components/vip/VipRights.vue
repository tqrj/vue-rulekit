<template>
    <div class="vip-rights">
        <div class="rights-header">
            <div class="title-line"></div>
            <h2 class="rights-title">权益介绍</h2>
            <div class="title-line"></div>
        </div>

        <div class="rights-table">
            <!-- 表头 -->
            <div class="table-header">
                <div class="header-cell benefit-cell">权益内容</div>
                <div class="header-cell level-cell" v-for="level in membershipLevels" :key="level.id">
                    <img :src="getLevelIcon(level.id)" :alt="level.name" class="level-icon">
                    <div class="level-name">{{ level.name }}</div>
                </div>
            </div>

            <!-- 权益行 -->
            <div class="table-row" v-for="benefit in benefits" :key="benefit.id">
                <div class="header-cell benefit-cell">{{ benefit.name }}</div>
                <div class="header-cell check-cell" v-for="level in membershipLevels" :key="level.id">
                    <img :src="getBenefitStatus(benefit.id, level.id) ? '/src/assets/images/yes.png' : '/src/assets/images/no.png'"
                        :alt="getBenefitStatus(benefit.id, level.id) ? '支持' : '不支持'" class="check-icon">
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface MembershipLevel {
    id: number
    name: string
}

interface Benefit {
    id: number
    name: string
    levels: number[] // 支持该权益的会员等级ID数组
}

// 会员等级数据
const membershipLevels: MembershipLevel[] = [
    { id: 0, name: '普通会员' },
    { id: 1, name: '黄金会员' },
    { id: 2, name: '星钻会员' }
]

// 权益数据
const benefits: Benefit[] = [
    { id: 1, name: '权益名称权益名称', levels: [0, 2] },
    { id: 2, name: '权益名称权益名称', levels: [0, 1, 2] },
    { id: 3, name: '权益名称权益名称', levels: [1, 2] },
    { id: 4, name: '权益名称权益名称', levels: [1, 2] },
    { id: 5, name: '权益名称权益名称', levels: [1, 2] },
    { id: 6, name: '权益名称权益名称', levels: [1, 2] }
]

// 获取等级图标
const getLevelIcon = (levelId: number): string => {
    const iconMap: Record<number, string> = {
        0: '/src/assets/images/qy0.png',
        1: '/src/assets/images/qy1.png',
        2: '/src/assets/images/qy2.png'
    }
    return iconMap[levelId] || '/src/assets/images/qy0.png'
}

// 判断某个权益是否支持某个会员等级
const getBenefitStatus = (benefitId: number, levelId: number): boolean => {
    const benefit = benefits.find(b => b.id === benefitId)
    return benefit ? benefit.levels.includes(levelId) : false
}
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

.rights-table {
    padding: 0 .27rem;
}

.table-header {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    background: rgba(255, 255, 255, 0.1);
    align-items: center;
    border-radius: 6px;
}

.table-row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    align-items: center;
}

.header-cell {
    text-align: center;
    font-size: .32rem;
    font-weight: 600;
    color: #FFFFFF;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .2rem;
}

.benefit-cell {
    text-align: left;
    justify-content: flex-start;
    font-weight: 400;
    color: #f6f6ff98;
}

.level-cell {
    flex-direction: column;
    padding: .32rem 0;
}

.check-cell {
    flex-direction: column;
    padding: .48rem 0;
}

.level-icon {
    width: .48rem;
    height: .45rem;
}

.level-name {
    font-size: .28rem;
    font-weight: 500;
}

.check-icon {
    width: .4rem;
    height: .4rem;
}
</style>