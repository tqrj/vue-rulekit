import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../pages/Home.vue'),
    meta: {
      title: '首页'
    }
  },
  {
    path: '/featured',
    name: 'Featured',
    component: () => import('../pages/Featured.vue'),
    meta: {
      title: '精选'
    }
  },
  {
    path: '/personal',
    name: 'Personal',
    component: () => import('../pages/Personal.vue'),
    meta: {
      title: '发现'
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../pages/Profile.vue'),
    meta: {
      title: '我的'
    }
  },
  {
    path: '/wallet-detail',
    name: 'WalletDetail',
    component: () => import('../pages/WalletDetail.vue'),
    meta: {
      title: '钱包明细'
    }
  },
  {
    path: '/invite-detail',
    name: 'InviteDetail',
    component: () => import('../pages/InviteDetail.vue'),
    meta: {
      title: '邀请明细'
    }
  },
  {
    path: '/play-detail',
    name: 'PlayDetail',
    component: () => import('../pages/PlayDetail.vue'),
    meta: {
      title: '陪玩详情'
    }
  },
  {
    path: '/recharge',
    name: 'Recharge',
    component: () => import('../pages/Recharge.vue'),
    meta: {
      title: '充值'
    }
  },
  {
    path: '/recharge-confirm',
    name: 'RechargeConfirm',
    component: () => import('../pages/RechargeConfirm.vue'),
    meta: {
      title: '充值确认'
    }
  },
  {
    path: '/vip',
    name: 'Vip',
    component: () => import('../pages/Vip.vue'),
    meta: {
      title: 'VIP会员'
    }
  },
  {
    path: '/test-announcement',
    name: 'TestAnnouncement',
    component: () => import('../pages/TestAnnouncement.vue'),
    meta: {
      title: '公告测试'
    }
  },
  {
    path: '/browse-history',
    name: 'BrowseHistory',
    component: () => import('../pages/BrowseHistory.vue'),
    meta: {
      title: '浏览历史'
    }
  },
  {
    path: '/test-browse-history',
    name: 'TestBrowseHistory',
    component: () => import('../pages/TestBrowseHistory.vue'),
    meta: {
      title: '测试浏览历史'
    }
  },
  {
    path: '/article-detail',
    name: 'ArticleDetail',
    component: () => import('../pages/ArticleDetail.vue'),
    meta: {
      title: '文章详情'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, _from, next) => {
  // 设置页面标题
  const title = to.meta?.title as string || 'Vue 移动端项目'
  document.title = title
  next()
})

export default router
