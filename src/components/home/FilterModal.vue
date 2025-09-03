<template>
    <van-popup :show="show" position="bottom" :style="{ height: '80%' }" round @click-overlay="closeFilter">
        <div class="filter-container">
            <!-- 头部 -->
            <div class="filter-header">
                <h3 class="filter-title">筛选</h3>
                <van-icon name="cross" class="close-icon" @click="closeFilter" />
            </div>

            <!-- 筛选内容 -->
            <div class="filter-content">
                <!-- 地区 -->
                <div class="search-section">
                    <div class="search-input">
                        <van-icon name="search" class="search-icon" />
                        <input v-model="filterData.keyword" type="text" placeholder="请输入关键词" class="search-field" />
                    </div>
                </div>

                <!-- 年龄 -->
                <div class="filter-section">
                    <h4 class="section-title">年龄</h4>
                    <div class="range-container">
                        <span class="range-label">{{ filterData.ageRange[0] }}岁</span>
                        <van-slider v-model="filterData.ageRange" range :min="18" :max="40" class="range-slider"
                            :step="1" @change="handleAgeChange" />
                        <span class="range-label">{{ filterData.ageRange[1] }}岁</span>
                    </div>
                </div>

                <!-- 身高 -->
                <div class="filter-section">
                    <h4 class="section-title">身高</h4>
                    <div class="range-container">
                        <span class="range-label">{{ filterData.heightRange[0] }}CM</span>
                        <van-slider v-model="filterData.heightRange" range :min="150" :max="190" class="range-slider"
                            @change="handleHeightChange" />
                        <span class="range-label">{{ filterData.heightRange[1] }}CM</span>
                    </div>
                </div>

                <!-- 体重 -->
                <div class="filter-section">
                    <h4 class="section-title">体重</h4>
                    <div class="range-container">
                        <span class="range-label">{{ filterData.weightRange[0] }}斤</span>
                        <van-slider v-model="filterData.weightRange" range :min="60" :max="140" class="range-slider"
                            @change="handleWeightChange" />
                        <span class="range-label">{{ filterData.weightRange[1] }}斤</span>
                    </div>
                </div>

                <!-- 罩杯 -->
                <div class="filter-section">
                    <h4 class="section-title">罩杯</h4>
                    <div class="tag-container">
                        <div v-for="cup in cupSizes" :key="cup" :class="{ active: filterData.bra_size === cup }"
                            @click="toggleCupSize(cup)" class="option-tag">
                            <span class="tag-text">{{ cup }}</span>
                            <van-icon v-if="filterData.bra_size === cup" name="success" class="tag-check" />
                        </div>
                    </div>
                </div>

                <!-- 其他 -->
                <div class="filter-section">
                    <h4 class="section-title">其他</h4>
                    <div class="tag-container">
                        <div class="option-tag" :class="{ active: filterData.virgin }" @click="toggleVirgin">
                            <span class="tag-text">处女</span>
                            <van-icon v-if="filterData.virgin" name="success" class="tag-check" />
                        </div>
                        <div class="option-tag" :class="{ active: filterData.no_condom_after_test }"
                            @click="toggleNoCondom">
                            <span class="tag-text">无套</span>
                            <van-icon v-if="filterData.no_condom_after_test" name="success" class="tag-check" />
                        </div>
                    </div>
                </div>
            </div>

            <!-- 底部按钮 -->
            <div class="filter-footer">
                <van-button class="reset-btn" @click="resetFilter">重置</van-button>
                <van-button class="confirm-btn" @click="confirmFilter">确定</van-button>
            </div>
        </div>
    </van-popup>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'

interface FilterData {
    keyword: string
    ageRange: [number, number]
    heightRange: [number, number]
    weightRange: [number, number]
    bra_size: string
    virgin: boolean
    no_condom_after_test: boolean
}

interface Props {
    show: boolean
}

interface Emits {
    (e: 'update:show', value: boolean): void
    (e: 'confirm', data: FilterData): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 罩杯选项
const cupSizes = ['A', 'B', 'C', 'D', 'E', 'F']


// 筛选数据
const filterData = reactive<FilterData>({
    keyword: '',
    ageRange: [18, 40],
    heightRange: [150, 190],
    weightRange: [60, 140],
    bra_size: '',
    virgin: false,
    no_condom_after_test: false
})

// 备份原始数据用于重置
const originalData = reactive<FilterData>({
    keyword: '',
    ageRange: [18, 40],
    heightRange: [150, 190],
    weightRange: [60, 140],
    bra_size: '',
    virgin: false,
    no_condom_after_test: false
})

// 关闭筛选
const closeFilter = () => {
    emit('update:show', false)
}

// 切换罩杯选择
const toggleCupSize = (cup: string) => {
    if (filterData.bra_size === cup) {
        // 如果点击的是已选中的罩杯，则取消选中
        filterData.bra_size = ''
    } else {
        // 否则选中新的罩杯
        filterData.bra_size = cup
    }
}



// 切换处女状态
const toggleVirgin = () => {
    filterData.virgin = !filterData.virgin
}

// 切换无套状态
const toggleNoCondom = () => {
    filterData.no_condom_after_test = !filterData.no_condom_after_test
}

// 重置筛选
const resetFilter = () => {
    // 重置到默认状态
    filterData.keyword = ''
    filterData.ageRange = [18, 40]
    filterData.heightRange = [150, 190]
    filterData.weightRange = [60, 140]
    filterData.bra_size = ''
    filterData.virgin = false
    filterData.no_condom_after_test = false
}

// 确认筛选
const confirmFilter = () => {
    emit('confirm', { ...filterData })
    closeFilter()
}

// 处理年龄滑块变化
const handleAgeChange = (value: [number, number]) => {
    // 确保左右滑块不能重叠，最小间隔为1
    if (value[1] - value[0] < 1) {
        return // 如果间隔太小，直接返回，不更新值
    }
    filterData.ageRange = value
}

// 处理身高滑块变化
const handleHeightChange = (value: [number, number]) => {
    // 确保左右滑块不能重叠，最小间隔为5
    if (value[1] - value[0] < 5) {
        return // 如果间隔太小，直接返回，不更新值
    }
    filterData.heightRange = value
}

// 处理体重滑块变化
const handleWeightChange = (value: [number, number]) => {
    // 确保左右滑块不能重叠，最小间隔为5
    if (value[1] - value[0] < 5) {
        return // 如果间隔太小，直接返回，不更新值
    }
    filterData.weightRange = value
}

// 监听show变化，初始化数据
watch(() => props.show, (newVal) => {
    if (newVal) {
        // 每次打开弹窗时，保存当前筛选条件作为重置基准
        // 这样重置时能回到打开弹窗时的状态
        Object.assign(originalData, {
            keyword: filterData.keyword,
            ageRange: [...filterData.ageRange],
            heightRange: [...filterData.heightRange],
            weightRange: [...filterData.weightRange],
            bra_size: filterData.bra_size,
            virgin: filterData.virgin,
            no_condom_after_test: filterData.no_condom_after_test
        })
    }
})
</script>

<style lang="less" scoped>
.filter-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #fff;
}

.filter-header {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: .53rem .43rem;
    border-bottom: 1px solid #f5f5f5;
    position: relative;
    background: #FFFFFF;
    border-radius: .53rem .53rem 0 0;
    flex-shrink: 0;

    .filter-title {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: .43rem;
        font-weight: 500;
        color: #33384B;
        margin: 0;
    }

    .close-icon {
        position: absolute;
        right: .43rem;
        font-size: .48rem;
        color: #CACDD6;
        cursor: pointer;
    }
}

.filter-content {
    flex: 1;
    padding: .43rem;
    overflow-y: auto;
    background: #FFFFFF;
}

.filter-section {
    margin-bottom: .59rem;

    .section-title {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: 0.43rem;
        font-weight: 500;
        color: #333333;
        margin-bottom: 0.37rem;
    }
}

.search-section {
    flex-shrink: 0;
    margin-bottom: .53rem;

    .search-input {
        position: relative;
        display: flex;
        align-items: center;
        background: #F3F5FF;
        border-radius: 0.27rem;
        height: 1.07rem;
        padding: 0 .53rem;

        .search-icon {
            font-size: 0.43rem;
            color: #CACDD6;
            margin-right: 0.27rem;
        }

        .search-field {
            flex: 1;
            border: none;
            background: transparent;
            font-family: 'PingFang', 'PingFang SC', sans-serif;
            font-size: .37rem;
            color: #333333;
            outline: none;

            &::placeholder {
                color: #CACDD6;
            }
        }
    }
}

.range-container {
    display: flex;
    align-items: center;
    gap: .37rem;
    background: #FFFFFF;
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    border-radius: .37rem;
    padding: .32rem;
    height: 1.81rem;

    .range-label {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: .27rem;
        color: #EB57C8;
        font-weight: 500;
        min-width: .8rem;
        width: 1.33rem;
        text-align: center;
    }

    .range-slider {
        flex: 1;

        :deep(.van-slider__bar) {
            background: linear-gradient(90deg, #F78AEF 0%, #EC52DB 100%);
            border-radius: 2px;
            height: 4px;
        }

        :deep(.van-slider__button) {
            width: .32rem;
            height: .32rem;
            background: #EC52DB;
            border: 1px solid #fff;
            border-radius: 50%;
            box-shadow: none;
        }

        :deep(.van-slider__track) {
            background: #E5E7EB;
            border-radius: 2px;
            height: 4px;
        }
    }
}

.tag-container {
    display: flex;
    flex-wrap: wrap;
    gap: .37rem;

    .option-tag {
        position: relative;
        flex: 1;
        min-width: calc(25% - 0.28rem);
        max-width: calc(25% - 0.28rem);
        height: .83rem;
        padding: 0 .53rem;
        background: #FFFFFF;
        box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
        border-radius: .37rem;
        transition: all 0.3s ease;
        text-align: center;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;

        .tag-text {
            font-family: 'PingFang', 'PingFang SC', sans-serif;
            font-size: .32rem;
            font-weight: 400;
            color: #333333;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 100%;
        }

        .tag-check {
            position: absolute;
            bottom: 0;
            right: 0;
            font-size: 0.27rem;
            color: #FFFFFF;
            background: #EA3EC5;
            border-radius: 50%;
            border: 2px solid #fff;
            width: 0.4rem;
            height: 0.4rem;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        &.active {
            background: linear-gradient(224deg, #EA3EC5 0%, #F573B2 100%);
            box-shadow: 0px 2px .53rem 0px rgba(236, 69, 195, 0.3);

            .tag-text {
                color: #FFFFFF;
            }
        }

        &:hover {
            transform: translateY(-1px);
            box-shadow: 0px 2px .53rem 0px rgba(236, 69, 195, 0.25);
        }
    }
}

.filter-footer {
    display: flex;
    gap: .37rem;
    padding: .24rem .43rem;
    background: #FFFFFF;
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    border-radius: .43rem .43rem 0px 0px;
    flex-shrink: 0;

    .reset-btn {
        flex: 1;
        height: 1.07rem;
        border-radius: .43rem;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: .37rem;
        font-weight: 500;
        background: #FFFFFF;
        color: #666;
        border: 1px solid #E0E0E0;
        box-shadow: 0px 1px .32rem 0px rgba(0, 0, 0, 0.1);
    }

    .confirm-btn {
        flex: 1;
        height: 1.07rem;
        border-radius: .43rem;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: .37rem;
        font-weight: 500;
        background: linear-gradient(224deg, #EA3EC5 0%, #F573B2 100%);
        color: #FFFFFF;
        border: none;
        box-shadow: 0px 2px .53rem 0px rgba(236, 69, 195, 0.3);

        &:active {
            opacity: 0.8;
        }
    }
}
</style>
