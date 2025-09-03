<template>
  <div class="vip-bottom-button">
    <div class="button-container">
      <van-button 
        type="primary" 
        class="purchase-button"
        @click="handlePurchase"
        :loading="loading"
      >
        <span class="button-text">立即开通 VIP</span>
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  currentLevel?: number
  price?: string
}

interface Emits {
  (e: 'purchase', level: number): void
}

const props = withDefaults(defineProps<Props>(), {
  currentLevel: 0,
  price: '¥99'
})

const emit = defineEmits<Emits>()

const loading = ref(false)

const handlePurchase = async () => {
  loading.value = true
  try {
    // 模拟购买流程
    await new Promise(resolve => setTimeout(resolve, 1000))
    emit('purchase', props.currentLevel)
  } catch (error) {
    console.error('购买失败:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="less" scoped>
.vip-bottom-button {
  background: rgba(255, 255, 255, 0.1);
  padding: .4rem;
  z-index: 100;
}

.button-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.purchase-button {
  width: 100%;
  height: 1.2rem;
  border-radius: .6rem;
  background: linear-gradient(135deg, #EA3EC5 0%, #4E00FD 100%);
  border: none;
  font-size: .36rem;
  font-weight: 600;
  color: #FFFFFF;
  font-family: 'PingFang', 'PingFang SC', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .2rem;
  box-shadow: 0 .2rem .8rem rgba(234, 62, 197, 0.3);
  transition: all 0.3s ease;

  &:active {
    transform: scale(0.98);
    box-shadow: 0 .1rem .4rem rgba(234, 62, 197, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    transform: none;
  }
}

.button-icon {
  font-size: .4rem;
}

.button-text {
  font-size: .36rem;
  font-weight: 600;
}


</style>
