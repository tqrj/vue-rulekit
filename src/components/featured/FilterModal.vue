<template>
    <van-popup v-model:show="show" position="bottom" round @close="handleClose">
        <div class="filter-modal">
            <!-- 搜索框 -->
            <div class="search-section">
                <div class="search-input">
                    <van-icon name="search" class="search-icon" />
                    <input v-model="searchKeyword" type="text" placeholder="请输入关键字词" class="search-field" />
                </div>
            </div>

            <!-- 年龄选择 -->
            <div class="age-section">
                <h4 class="section-title">年龄选择</h4>
                <div class="age-slider">
                    <van-slider v-model="ageRange" range :min="0" :max="100" :step="1" active-color="#EA3EC5"
                        inactive-color="#2c3e5042" bar-height="4px" @change="onAgeChange">
                        <template #left-button>
                            <div class="custom-button age-left" :data-age="ageRange[0] + '岁'">
                            </div>
                        </template>
                        <template #right-button>
                            <div class="custom-button age-right" :data-age="ageRange[1] + '岁'">
                            </div>
                        </template>


                    </van-slider>
                    <div class="age-range-text">
                        <div class="age-range-text-item">0岁</div>
                        <div class="age-range-text-item">100岁</div>
                    </div>
                </div>
            </div>
        <!-- 年龄选择 -->
        <div class="age-section">
                <h4 class="section-title">年龄选择</h4>
                <div class="age-slider">
                    <van-slider v-model="ageRange" range :min="0" :max="100" :step="1" active-color="#EA3EC5"
                        inactive-color="#2c3e5042" bar-height="4px" @change="onAgeChange">
                        <template #left-button>
                            <div class="custom-button age-left" :data-age="ageRange[0] + '岁'">
                            </div>
                        </template>
                        <template #right-button>
                            <div class="custom-button age-right" :data-age="ageRange[1] + '岁'">
                            </div>
                        </template>


                    </van-slider>
                    <div class="age-range-text">
                        <div class="age-range-text-item">0岁</div>
                        <div class="age-range-text-item">100岁</div>
                    </div>
                </div>
            </div>
                    <!-- 年龄选择 -->
                    <div class="age-section">
                <h4 class="section-title">年龄选择</h4>
                <div class="age-slider">
                    <van-slider v-model="ageRange" range :min="0" :max="100" :step="1" active-color="#EA3EC5"
                        inactive-color="#2c3e5042" bar-height="4px" @change="onAgeChange">
                        <template #left-button>
                            <div class="custom-button age-left" :data-age="ageRange[0] + '岁'">
                            </div>
                        </template>
                        <template #right-button>
                            <div class="custom-button age-right" :data-age="ageRange[1] + '岁'">
                            </div>
                        </template>


                    </van-slider>
                    <div class="age-range-text">
                        <div class="age-range-text-item">0岁</div>
                        <div class="age-range-text-item">100岁</div>
                    </div>
                </div>
            </div>
            <!-- 标签选择 -->
            <div class="tags-section">
                <h4 class="section-title">标签选择</h4>
                <div class="tags-grid">
                    <div v-for="tag in tags" :key="tag.id" class="tag-item"
                        :class="{ active: selectedTags.includes(tag.id) }" @click="toggleTag(tag.id)">
                        <span class="tag-text">{{ tag.name }}</span>
                        <van-icon v-if="selectedTags.includes(tag.id)" name="success" class="tag-check" />
                    </div>
                </div>
            </div>

            <!-- 确认按钮 -->
            <div class="modal-footer">
                <van-button type="primary" block class="confirm-btn" @click="handleConfirm">
                    确定
                </van-button>
            </div>
        </div>
    </van-popup>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, defineEmits } from 'vue'

interface Props {
    show: boolean
}

interface Emits {
    (e: 'update:show', value: boolean): void
    (e: 'confirm', filters: FilterData): void
}

interface FilterData {
    keyword: string
    ageRange: [number, number]
    selectedTags: string[]
}

interface Tag {
    id: string
    name: string
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 计算属性，用于 v-model
const show = computed({
    get: () => props.show,
    set: (value: boolean) => emit('update:show', value)
})

// 搜索关键词
const searchKeyword = ref('')

// 年龄范围
const ageRange = ref<[number, number]>([15, 40])

// 标签数据
const tags: Tag[] = [
    { id: 'yujie1', name: '御姐' },
    { id: 'yujie2', name: '御姐' },
    { id: 'yujie3', name: '御姐' },
    { id: 'yujie4', name: '御姐' },
    { id: 'yujie5', name: '御姐' },
    { id: 'loli', name: '萝莉' },
    { id: 'yujie6', name: '御姐' }
]

// 选中的标签
const selectedTags = ref<string[]>(['yujie2', 'yujie6'])

// 年龄变化处理
const onAgeChange = (value: [number, number]) => {
    ageRange.value = value
}

// 切换标签选择
const toggleTag = (tagId: string) => {
    const index = selectedTags.value.indexOf(tagId)
    if (index > -1) {
        selectedTags.value.splice(index, 1)
    } else {
        selectedTags.value.push(tagId)
    }
}

// 关闭弹窗
const handleClose = () => {
    emit('update:show', false)
}

// 确认筛选
const handleConfirm = () => {
    const filterData: FilterData = {
        keyword: searchKeyword.value,
        ageRange: ageRange.value,
        selectedTags: selectedTags.value
    }
    emit('confirm', filterData)
    emit('update:show', false)
}
</script>

<style lang="less" scoped>
.filter-modal {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #fff;
}

.modal-header {
    padding: 1.07rem 1.07rem 0.8rem;
    background: #FFFFFF;
    border-radius: 0.53rem 0.53rem 0 0;
    flex-shrink: 0;
}

.search-section {
    padding: 0 .43rem;

    flex-shrink: 0;
    margin-top: .53rem;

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

.age-section {
    margin-top: .48rem;
    flex-shrink: 0;
    padding: 0 .43rem;

    .section-title {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: 0.43rem;
        font-weight: 500;
        color: #333333;
        margin-bottom: .37rem;
    }

    .age-slider {
        position: relative;
        background: #FFFFFF;
        box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
        border-radius: .37rem;
        padding: 0 .32rem;
        height: 1.81rem;
        display: flex;
        align-items: center;

        .custom-button {
            width: .32rem;
            height: .32rem;
            border: 1px solid #fff;
            border-radius: 50%;
            background-color: #EA3EC5;
            position: relative;
        }

        .age-left::after {
            content: attr(data-age);
            position: absolute;
            top: -0.27rem;
            left: 50%;
            transform: translate(-50%, -50%);
            font-family: 'PingFang', 'PingFang SC', sans-serif;
            font-weight: 500;
            font-size: 0.27rem;
            color: #EB57C8;
            width: .93rem;
            text-align: center;

        }

        .age-right::after {
            content: attr(data-age);
            position: absolute;
            top: -0.27rem;
            left: 50%;
            transform: translate(-50%, -50%);
            font-family: 'PingFang', 'PingFang SC', sans-serif;
            font-size: 0.27rem;
            font-weight: 500;
            color: #EB57C8;
            width: .93rem;
            text-align: center;

        }

        .age-range-text {
            display: flex;
            justify-content: space-between;
            margin-top: .32rem;
            position: absolute;
            display: flex;
            width: 100%;
            justify-content: space-between;
            left: 0;
            top: .8rem;
            padding: 0 .13rem;
        }

        .age-range-text-item {
            font-family: 'PingFang', 'PingFang SC', sans-serif;
            font-size: 0.27rem;
            font-weight: 400;
            color: #C0C2CA;
        }

    }
}

.tags-section {
    padding: 0 .43rem;
    background: #FFFFFF;
    margin: .59rem 0;
    flex: 1;
    .section-title {
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: 0.43rem;
        font-weight: 500;
        color: #33384B;
        margin-bottom: .37rem;
    }

    .tags-grid {
        display: flex;
        flex-wrap: wrap;
        gap: .37rem;

        .tag-item {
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
}

.modal-footer {
    flex-shrink: 0;
    background: #FFFFFF;
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    border-radius: .43rem .43rem 0px 0px;
    padding: .24rem 0;
    .confirm-btn {
        height: 1.33rem;
        background: linear-gradient(224deg, #EA3EC5 0%, #F573B2 100%);
        border: none;
        border-radius: .53rem;
        font-family: 'PingFang', 'PingFang SC', sans-serif;
        font-size: 0.43rem;
        font-weight: 500;
        color: #FFFFFF;
        width: calc(100% - .86rem);
        margin: 0 auto;
        &:active {
            opacity: 0.8;
        }
    }
}

// 自定义滑块样式
:deep(.van-slider) {
    .van-slider__button {
        width: 12px;
        height: 12px;
        background: #FFFFFF;
        background-color: #EC52DB;
        border-radius: 50%;
        border: 1px solid #fff;
        box-shadow: none;
    }

    .van-slider__bar {
        background: linear-gradient(90deg, #F78AEF 0%, #EC52DB 100%);
        border-radius: 2px;
        height: 4px;
    }

    .van-slider__track {
        background: #E5E7EB;
        border-radius: 2px;
        height: 4px;
    }
}
</style>
