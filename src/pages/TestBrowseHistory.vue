<template>
  <div class="test-page">
    <h1>测试浏览历史页面</h1>
    <router-link to="/browse-history" class="test-link">
      跳转到浏览历史页面
    </router-link>
  </div>
</template>

<script setup lang="ts">
// 测试页面
</script>

<style scoped>
.test-page {
  padding: 2rem;
  text-align: center;
}

.test-link {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background: #a78bfa;
  color: white;
  text-decoration: none;
  border-radius: 0.5rem;
}
</style>
