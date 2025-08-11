<template>
  <div class="page-container">
    <!-- 顶部区域 -->
    <header class="page-header">
      <van-nav-bar title="首页" />
    </header>

    <!-- 中间内容区域 -->
    <main class="page-content">
      <div class="home-content">
        <h1>{{ $t('nav.home') }}</h1>
        <p>{{ $t('common.loading') }}</p>

        <!-- 语言切换按钮 -->
        <div class="language-switch">
          <van-button @click="changeLocale('zh-CN')" :type="locale === 'zh-CN' ? 'primary' : 'default'">
            中文
          </van-button>
          <van-button @click="changeLocale('en-US')" :type="locale === 'en-US' ? 'primary' : 'default'">
            English
          </van-button>
        </div>
      </div>
    </main>

    <!-- 底部Tabbar -->
    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { SupportedLocale } from '@/i18n'
import TabBar from '@/components/TabBar.vue'

const { locale } = useI18n()

// 切换语言
const changeLocale = (newLocale: SupportedLocale) => {
  locale.value = newLocale
  localStorage.setItem('locale', newLocale)
}
</script>

<style lang="less" scoped>
.page-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: @background-color;

  .page-header {
    flex-shrink: 0; // 固定高度，不收缩
  }

  .page-content {
    flex: 1; // 占据剩余空间
    overflow-y: auto; // 内容过多时可滚动
    padding: @padding-md;
  }

}

.home-content {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  height: 100%;

  h1 {
    color: @text-color;
    margin-bottom: @padding-lg;
    font-size: @font-size-xl;
  }

  p {
    color: @text-color-3;
    font-size: @font-size-md;
    margin-bottom: @padding-xl;
  }

  .language-switch {
    display: flex;
    gap: @padding-md;

    .van-button {
      min-width: 1.2rem;
    }
  }
}
</style>
