<template>
  <div class="tabbar">
    <van-tabbar :model-value="active" @change="onChange" safe-area-inset-bottom>
      <van-tabbar-item to="/">
        <template #icon="props">
          <!-- 首页图标 -->
          <img v-if="!props.active" src="@/assets/images/home.svg" alt="">
          <img src="@/assets/images/home-active.svg" v-else alt="">

        </template>
        <span class="nav-text">{{ $t('tabbar.home') }}</span>
      </van-tabbar-item>
      <van-tabbar-item to="/personal">
        <template #icon="props">
          <!-- 收藏图标 -->
          <img v-if="!props.active" src="@/assets/images/shoucang.svg" alt="">
          <img src="@/assets/images/shoucang-active.svg" v-else alt="">
        </template>
        <span class="nav-text">{{ $t('tabbar.discover') }}</span>
      </van-tabbar-item>
      <van-tabbar-item :url="basicStore.customerServiceAddress || '#'">
        <template #icon="props">
          <!-- 客服标 -->
          <img v-if="!props.active" src="@/assets/images/play.svg" alt="">
          <img src="@/assets/images/play-active.svg" v-else alt="">

        </template>
        <span class="nav-text">客服</span>
      </van-tabbar-item>
      <van-tabbar-item to="/profile">
        <template #icon="props">
          <!-- 个人图标 -->
          <img v-if="!props.active" src="@/assets/images/my.svg" alt="">
          <img src="@/assets/images/my-active.svg" v-else alt="">
        </template>
        <span class="nav-text">{{ $t('tabbar.profile') }}</span>
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useBasicStore } from '@/stores/basic'

const route = useRoute()
const basicStore = useBasicStore()

// 根据当前路由计算active状态
const active = computed(() => {
  const path = route.path
  if (path === '/') return 0
  if (path === '/personal') return 1
  if (path === '/featured') return 2
  if (path === '/profile') return 3
  return 0
})

const onChange = (index: number) => {
  console.log('切换到标签:', index)
}
</script>

<style lang="less" scoped>
.tabbar {
  height: 1.76rem;
  border-radius: .43rem .43rem 0px 0px;
}

:deep(.van-tabbar) {
  height: 1.76rem;
  border-radius: .43rem .43rem 0px 0px;
  overflow: hidden;

}

// 自定义SVG图标样式
.tabbar-icon {
  width: 0.44rem;
  height: 0.44rem;
  margin-bottom: .13rem;
  color: #969799; // 默认颜色
  transition: all 0.3s ease;
}

// 覆盖Vant默认样式
:deep(.van-tabbar-item) {
  color: #8D919E;
  font-size: .29rem;
  overflow: hidden;
  font-family: 'PingFang', 'PingFang SC', sans-serif;

  &.van-tabbar-item--active {
    color: @primary-color;
    font-weight: 600;

    .tabbar-icon {
      color: @primary-color;
    }
  }
}

:deep(.van-tabbar-item__icon) {
  font-size: 0.44rem;
  margin-bottom: .16rem;
}
</style>
