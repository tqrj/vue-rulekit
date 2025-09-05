<template>
  <div class="top-nav">
    <div class="top-nav-left">
      <div 
        v-for="(item, index) in navItems" 
        :key="index"
        class="top-nav-left-item"
        :class="{ active: activeIndex === index }"
        @click="handleNavClick(index)"
      >
        <span class="text">{{ item }}</span>
      </div>
    </div>
    <div class="top-nav-right">
      <img 
        src="@/assets/images/xiaoxi.svg" 
        class="iconNotice" 
        alt=""
        @click="handleNoticeClick"
        style="cursor: pointer;"
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  activeIndex?: number
}

interface Emits {
  (e: 'nav-change', index: number): void
}
interface Emits {
  (e: 'nav-change', index: number): void
  (e: 'notice-click'): void  // 新增公告点击事件
}
const props = withDefaults(defineProps<Props>(), {
  activeIndex: 0
})

const emit = defineEmits<Emits>()

const navItems = ['首页']
const handleNoticeClick = () => {
  emit('notice-click')
}
const handleNavClick = (index: number) => {
  emit('nav-change', index)
}
</script>

<style lang="less" scoped>
.top-nav {
  height: 1.28rem;
  padding: 0 .35rem;
  width: 100%;
  display: flex;
  align-items: center;
  position: relative;

  .text {
    position: relative;
    z-index: 2;
  }
}

.top-nav-left {
  display: flex;
  align-items: center;
  height: 100%;
}

.top-nav-left-item {
  color: rgba(102, 102, 102, 1);
  font-size: .45rem;
  cursor: pointer;
  font-family: 'PingFang', 'PingFang SC', sans-serif;
  &.active {
    font-family: YouSheBiaoTiHei;
    font-size: .61rem;
    color: @text-primary;
    line-height: 46px;
    text-align: right;
    font-style: normal;
    text-transform: uppercase;
    position: relative;
  }

  &.active::after {
    content: '';
    display: block;
    width: 100%;
    height: 8px;
    background: @primary-gradient;
    border-radius: .11rem;
    position: absolute;
    bottom: 10px;
    z-index: 0;
  }
}

.top-nav-left div:not(:first-child) {
  margin-left: 1.23rem;
}

.top-nav-right {
  margin-left: auto;
}

.iconNotice {
  width: .4rem;
  height: .53rem;
}
</style>
