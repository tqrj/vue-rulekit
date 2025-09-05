<template>
  <div class="matchRecommend">
    <div class="matchRecommend-item" @click="handleItemClick(matchList[0], 0)">
      <div class="matchRecommend-item-title font-youshe">{{ matchList[0]?.title }}</div>
      <div class="matchRecommend-item-desc font-pingfang">{{ matchList[0]?.desc }}</div>
    </div>

    <div class="matchRecommend-item matchRecommend-item-second" @click="handleItemClick(matchList[1], 1)">
      <div class="matchRecommend-item-title font-youshe">{{ matchList[1]?.title }}</div>
      <div class="matchRecommend-item-desc font-pingfang">{{ matchList[1]?.desc }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBasicStore } from '@/stores/basic'
import { useRouter } from 'vue-router'
import { getGirls } from '@/api/home'

interface MatchItem {
  title: string
  desc: string
  id?: string | number
}

interface Props {
  matchList?: MatchItem[]
}

interface Emits {
  (e: 'item-click', item: MatchItem, index: number): void
}

const props = withDefaults(defineProps<Props>(), {
  matchList: () => [

  ]
})

const emit = defineEmits<Emits>()

// 获取 basic store
const basicStore = useBasicStore()
const router = useRouter()

const handleItemClick = async (item: MatchItem, index: number) => {
  // 如果是第一个item，随机获取一条女孩数据
  if (index === 0) {
    // 其他情况触发原有的item-click事件
    emit('item-click', item, index)
  }
  // 如果是第二个item且有女孩数据，跳转到play-detail页面
  else if (index === 1 && basicStore.firstGirl) {
    // 随机获取一条女孩数据
    await fetchRandomGirl()
    // 将女孩数据存储到localStorage中

    const playmateData = {
      id: basicStore.firstGirl.id || '',
      channel_name: basicStore.firstGirl.channel_name || '',
      age: basicStore.firstGirl.age || '',
      height: basicStore.firstGirl.height || '',
      weight: basicStore.firstGirl.weight || '',
      bra_size: basicStore.firstGirl.bra_size || '',
      virgin: basicStore.firstGirl.virgin ? '处女' : '非处',
      no_condom_after_test: basicStore.firstGirl.no_condom_after_test || false,
      province: basicStore.firstGirl.province || '',
      city: basicStore.firstGirl.city || '',
      job: basicStore.firstGirl.job || '',
      media: basicStore.firstGirl.media || [],
      video: basicStore.firstGirl.video || [],
      filterText: basicStore.firstGirl.filterText || ''
    }

    localStorage.setItem('currentPlaymateData', JSON.stringify(playmateData))

    // 跳转到play-detail页面
    router.push({
      name: 'PlayDetail'
    })
  }
}

// 随机获取一条女孩数据
const fetchRandomGirl = async () => {
  try {
    // 调用API获取女孩数据
    const response = await getGirls({ limit: 30, offset: Math.floor(Math.random() * 30) })

    if (response.code === 200 && response.data.list && response.data.list.length > 0) {
      // 从获取到的女孩列表中随机选择一条
      const randomIndex = Math.floor(Math.random() * response.data.list.length)
      const randomGirl = response.data.list[randomIndex]
      // 更新store中的女孩数据
      basicStore.setGirlsList([randomGirl])
      console.log('随机获取到新的女孩数据:', randomGirl)
    }
  } catch (error) {
    console.error('获取随机女孩数据失败:', error)
  }
}
</script>

<style lang="less" scoped>
.matchRecommend {
  width: 100%;
  padding: 0 .35rem;
  margin-top: .61rem;
  display: flex;
  align-items: center;
  gap: .21rem;
}

.matchRecommend-item {
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  width: 100%;
  height: 2.19rem;
  cursor: pointer;
  transition: transform 0.2s ease;
  box-shadow: 0 1px .27rem 0 rgba(198, 52, 59, 0.594);
  border-radius: .4rem;
  overflow: hidden;
  padding: 0 .43rem;
  display: flex;
  flex-direction: column;
  justify-content: center;

  &:active {
    transform: scale(1.02);
  }
}

.matchRecommend-item:nth-child(1) {
  background-image: url('@/assets/images/matchRecommend.webp');

}

.matchRecommend-item:nth-child(2) {
  box-shadow: 0 1px .32rem 0 rgba(171, 27, 128, 0.594);

}

.matchRecommend-item-second {
  background-image: url('@/assets/images/xdxh.webp');
}

.matchRecommend-item-title {
  font-size: .53rem;
  color: #fff;
  margin-bottom: .1rem;
}

.matchRecommend-item-desc {
  font-size: .32rem;
  color: #ffffffd2;
  font-weight: 400;
  font-size: .27rem;
}

.matchRecommend-item-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: relative;
}

// 骨架屏样式
.matchRecommend-item-skeleton {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #f5f5f5;
  border-radius: .4rem;
  overflow: hidden;
}

.skeleton-avatar {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: .2rem;
}



// 闪烁动画
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }

  100% {
    background-position: 200% 0;
  }
}

// 图片遮罩层样式
.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  box-sizing: border-box;
  z-index: 1;
  pointer-events: none; // 让遮罩层不影响点击事件
}

.ip-tag {
  display: flex;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 0 0 .27rem 0;
  padding: .08rem .27rem;
  font-size: .27rem;
  color: #fff;
  font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.ip-icon {
  width: .19rem;
  height: .2rem;
  margin-right: .05rem;
}

.date-tag {
  position: absolute;
  bottom: 0;
  right: 0;
  padding: 0 .27rem;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: .27rem 0 0 0;
  font-size: .27rem;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  font-family: 'PingFang', 'PingFang SC', sans-serif;
}
</style>
