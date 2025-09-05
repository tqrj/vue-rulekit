<template>
  <div class="page-container">
    <!-- 导航栏 -->
    <van-nav-bar 
      left-arrow 
      :title="articleData.title || '文章详情'"
      @click-left="handleBack" 
      class="custom-nav-bar"
    />
    
    <main class="page-content" v-html="articleData.content">
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleDetail } from '@/api/home'
import type { ArticleDetail } from '@/types/api'

// 路由实例
const route = useRoute()

// 文章数据
const articleData = ref<ArticleDetail>({
  id: 0,
  title: '',
  content: '',
  author: '',
  created_at: '',
  updated_at: '',
  view_count: 0,
  like_count: 0,
  share_count: 0,
  tags: [],
  category: '',
  cover_image: '',
  summary: ''
})

// 页面加载时获取数据
onMounted(async () => {
  try {
    const articleId = route.query.id as string
    if (articleId) {
      console.log('获取文章ID:', articleId)
      const response = await getArticleDetail({ id: parseInt(articleId) })
      if (response.data) {
        articleData.value = response.data
        console.log('文章详情数据:', articleData.value)
      }
    } else {
      console.warn('未找到文章ID')
    }
  } catch (error) {
    console.error('获取文章详情失败:', error)
  }
})

// 格式化日期
const formatDate = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 返回上一页
const handleBack = () => {
  history.back()
}
</script>

<style lang="less" scoped>
.page-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #EFF1FE 0%, #EFF1FE 30%, rgba(239, 241, 254, 0.8) 60%, rgba(239, 241, 254, 0.6) 80%, rgba(239, 241, 254, 0.3) 100%);
  width: 100%;
  position: relative;
}

.page-container::before {
  content: '';
  position: absolute;
  top: 0;
  height: 7.36rem;
  background: url("@/assets/images/topbg.webp") no-repeat 100% 100%;
  background-size: 100% 100%;
  pointer-events: none;
  width: 100%;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  padding: .4rem;
  padding-bottom: .4rem;
  position: relative;
  z-index: 1;
}

// 文章内容样式
.page-content {
  font-size: .37rem;
  line-height: 1.6;
  color: #33384B;
  font-family: 'PingFang', 'PingFang SC', sans-serif;

  :deep(p) {
    margin-bottom: .32rem;
  }

  :deep(img) {
    max-width: 100%;
    height: auto;
    border-radius: .15rem;
    margin: .3rem 0;
  }
}

// 导航栏样式
.custom-nav-bar {
  background: transparent;
  position: relative;
  z-index: 2;

  :deep(.van-nav-bar__title) {
    font-weight: 600;
    font-size: .48rem;
    font-family: YouSheBiaoTiHei;
  }

  :deep(.van-nav-bar__left .van-icon) {
    color: #000;
    font-size: .48rem;
  }

  // 移除 Vant 导航栏默认的底部边框
  &::after {
    border-bottom-width: 0 !important;
  }
}

// 文章容器
.article-container {
  background: #FFFFFF;
  border-radius: .27rem;
  padding: .53rem;
  margin-bottom: .4rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

// 文章头部
.article-header {
  margin-bottom: .43rem;
}

.article-title {
  font-size: .48rem;
  font-weight: 600;
  color: #33384B;
  line-height: 1.4;
  margin-bottom: .32rem;
  font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.article-meta {
  display: flex;
  flex-direction: column;
  gap: .2rem;
}

.meta-item {
  display: flex;
  align-items: center;
  font-size: .32rem;
  color: #8D919E;
  font-family: 'PingFang', 'PingFang SC', sans-serif;
}

.meta-label {
  font-weight: 500;
  margin-right: .15rem;
}

.meta-value {
  color: #33384B;
}

// 分割线
.article-line {
  width: 100%;
  height: 1px;
  background: repeating-linear-gradient(to right,
      #E2E5F8,
      #E2E5F8 3px,
      transparent 6px,
      transparent 6px);
  margin: .43rem 0;
}

// 文章正文
.article-content {
  font-size: .37rem;
  line-height: 1.6;
  color: #33384B;
  margin: .43rem 0;
  font-family: 'PingFang', 'PingFang SC', sans-serif;

  p {
    margin-bottom: .32rem;
  }
}
</style>
