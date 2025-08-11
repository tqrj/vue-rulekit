<template>
  <div class="tabbar"> 
  <van-tabbar v-model="active" @change="onChange" safe-area-inset-bottom >
    <van-tabbar-item icon="home-o" to="/">首页</van-tabbar-item>
    <van-tabbar-item icon="user-o" to="/personal">个人</van-tabbar-item>
    <van-tabbar-item icon="setting-o" to="/profile">我的</van-tabbar-item>
  </van-tabbar>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const active = ref(0)

const onChange = (index: number) => {
  console.log('切换到标签:', index)
}
</script>

<style lang="less" scoped>

.tabbar{
  flex: 0 0 1.33rem; // 固定高度50px，不收缩

}
</style>
