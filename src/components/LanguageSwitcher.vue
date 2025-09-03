<template>
  <div class="language-switcher">
    <van-button 
      size="small" 
      :type="currentLocale === 'zh-CN' ? 'primary' : 'default'"
      @click="switchLanguage('zh-CN')"
    >
      中文
    </van-button>
    <van-button 
      size="small" 
      :type="currentLocale === 'en-US' ? 'primary' : 'default'"
      @click="switchLanguage('en-US')"
    >
      English
    </van-button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '@/utils/language'

const { locale, switchLanguage } = useLanguage()

const currentLocale = computed(() => locale.value)
</script>

<style lang="less" scoped>
.language-switcher {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem;
  
  .van-button {
    min-width: 3rem;
  }
}
</style>
