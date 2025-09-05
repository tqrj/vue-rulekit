<template>
  <div class="top-nav">
    <div class="top-nav-left">
      <button class="back-btn" @click="handleBack">
        <van-icon name="arrow-left" size="20" />
      </button>
      <div class="nav-title">浏览历史</div>
    </div>
    <div class="top-nav-right">
      <div class="nav-actions">
        <button class="action-btn" @click="handleClearHistory">
          <van-icon name="delete-o" size="20" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Emits {
  (e: 'back'): void
  (e: 'clear-history'): void
}

const emit = defineEmits<Emits>()

const handleBack = () => {
  emit('back')
}

const handleClearHistory = () => {
  emit('clear-history')
}
</script>

<style lang="less" scoped>
.top-nav {
  height: 1.28rem;
  padding: 0 .35rem;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}

.top-nav-left {
  display: flex;
  align-items: center;
  height: 100%;
}

.back-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: .2rem;
  border-radius: 50%;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: rgba(167, 139, 250, 0.1);
  }
  
  &:active {
    background: rgba(167, 139, 250, 0.2);
  }
}

.nav-title {
  font-family: YouSheBiaoTiHei;
  font-size: .61rem;
  color: #333;
  line-height: 46px;
  font-weight: 600;
}

.top-nav-right {
  display: flex;
  align-items: center;
}

.nav-actions {
  display: flex;
  gap: .3rem;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: .2rem;
  border-radius: 50%;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: rgba(167, 139, 250, 0.1);
  }
  
  &:active {
    background: rgba(167, 139, 250, 0.2);
  }
}
</style>
