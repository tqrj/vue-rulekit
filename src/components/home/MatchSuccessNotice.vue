<template>
  <div class="matchSuccessNotice">
    <van-notice-bar :scrollable="false" background="none">
      <template #left-icon>
        <img src="@/assets/images/laba.png" class="matchIcon" alt="">
      </template>
      <van-swipe 
        vertical 
        class="notice-swipe" 
        :autoplay="3000" 
        :touchable="false" 
        :show-indicators="false"
      >
        <van-swipe-item v-for="(item, index) in noticeList" :key="index">
          <span class="matchSuccessNotice-text">{{ item }}</span>
        </van-swipe-item>
      </van-swipe>
    </van-notice-bar>
  </div>
</template>

<script setup lang="ts">
interface Props {
  noticeList?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  noticeList: () => [
    '赵小星星 玩家 与 张三 玩家匹配成功',
    '赵小星星 玩家 与 李四 玩家匹配成功'
  ]
})
</script>

<style lang="less" scoped>
.matchSuccessNotice {
  // margin-top: .51rem;
  margin: .4rem auto;
}

.matchIcon {
  width: .45rem;
  height: .51rem;
  margin-right: .13rem;
}

.notice-swipe {
  height: .53rem;
  line-height: .53rem;
}

.matchSuccessNotice-text {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: .37rem;
      color: @text-primary;
}
</style>
