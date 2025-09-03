<template>
  <div class="matchRecommend">
    <div v-for="(item, index) in matchList" :key="index" class="matchRecommend-item"
      @click="handleItemClick(item, index)">
      <div class="matchRecommend-item-title font-youshe">{{ item.title }}</div>
      <div class="matchRecommend-item-desc font-pingfang">{{ item.desc }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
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
    { title: '玩伴匹配', desc: '5秒 速配游戏cp' },
    { title: '心动信号', desc: '一键即发' }
  ]
})

const emit = defineEmits<Emits>()

const handleItemClick = (item: MatchItem, index: number) => {
  emit('item-click', item, index)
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
  background-image: url('@/assets/images/matchRecommend.png');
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

  &:hover {
    transform: scale(1.02);
  }
}

.matchRecommend-item:nth-child(2) {
  background-image: url('@/assets/images/xdxh.png');
  box-shadow: 0 1px .32rem 0 rgba(171, 27, 128, 0.594);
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
</style>
