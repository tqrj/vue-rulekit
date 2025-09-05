<template>
  <div class="matchSuccessNotice">
    <van-notice-bar  background="none">
      <template #left-icon>
        <img src="@/assets/images/laba.webp" class="matchIcon" alt="">
      </template>
      <span class="matchSuccessNotice-text">{{ noticeList }}</span>
    </van-notice-bar>
  </div>
</template>

<script setup lang="ts">
interface Props {
  noticeList?: string
}

const props = withDefaults(defineProps<Props>(), {
  noticeList: () => ""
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
