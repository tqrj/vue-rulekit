# 多语言国际化指南

## 概述

本项目使用 Vue I18n 实现多语言国际化支持，目前支持中文（zh-CN）和英文（en-US）。

## 目录结构

```
src/i18n/
├── index.ts          # i18n 配置文件
└── locales/          # 语言包目录
    ├── zh-CN.ts      # 中文语言包
    └── en-US.ts      # 英文语言包
```

## 使用方法

### 1. 在模板中使用

```vue
<template>
  <div>
    <h1>{{ $t('nav.home') }}</h1>
    <p>{{ $t('common.loading') }}</p>
    <button>{{ $t('common.confirm') }}</button>
  </div>
</template>
```

### 2. 在脚本中使用

```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

// 获取翻译文本
const message = t('message.saveSuccess')

// 切换语言
const switchLanguage = (newLocale: string) => {
  locale.value = newLocale
  localStorage.setItem('locale', newLocale)
}
</script>
```

### 3. 使用语言管理工具

```vue
<script setup lang="ts">
import { useLanguage } from '@/utils/language'
import type { SupportedLocale } from '@/i18n'

const { locale, switchLanguage, isChinese, isEnglish } = useLanguage()

// 切换语言
const changeLanguage = (newLocale: SupportedLocale) => {
  switchLanguage(newLocale)
}

// 检查当前语言
if (isChinese()) {
  console.log('当前是中文')
}
</script>
```

## 语言包结构

### 中文语言包 (zh-CN.ts)

```typescript
export default {
  common: {
    confirm: '确认',
    cancel: '取消',
    // ...
  },
  nav: {
    home: '首页',
    profile: '个人中心',
    // ...
  },
  tabbar: {
    home: '首页',
    peripheral: '外围',
    discover: '发现',
    service: '客服'
  },
  // ...
}
```

### 英文语言包 (en-US.ts)

```typescript
export default {
  common: {
    confirm: 'Confirm',
    cancel: 'Cancel',
    // ...
  },
  nav: {
    home: 'Home',
    profile: 'Profile',
    // ...
  },
  tabbar: {
    home: 'Home',
    peripheral: 'Peripheral',
    discover: 'Discover',
    service: 'Service'
  },
  // ...
}
```

## 添加新的翻译

1. 在 `src/i18n/locales/zh-CN.ts` 中添加中文翻译
2. 在 `src/i18n/locales/en-US.ts` 中添加英文翻译
3. 在组件中使用 `$t('key.path')` 或 `t('key.path')` 获取翻译

## 语言切换

### 使用 LanguageSwitcher 组件

```vue
<template>
  <LanguageSwitcher />
</template>

<script setup lang="ts">
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
</script>
```

### 手动切换语言

```typescript
import { useLanguage } from '@/utils/language'
import type { SupportedLocale } from '@/i18n'

const { switchLanguage } = useLanguage()

// 切换到中文
switchLanguage('zh-CN')

// 切换到英文
switchLanguage('en-US')
```

## 语言持久化

用户选择的语言会自动保存到 localStorage 中，下次访问时会自动应用上次选择的语言。

## 浏览器语言检测

如果用户没有手动选择语言，系统会自动检测浏览器语言：
- 中文浏览器 → 使用中文
- 其他语言浏览器 → 使用英文

## 支持的语言

- `zh-CN`: 中文（简体）
- `en-US`: 英文（美式）

## 注意事项

1. 所有用户可见的文本都应该使用多语言翻译
2. 翻译键名应该具有描述性，便于维护
3. 新增翻译时，确保中英文语言包都有对应的翻译
4. 使用嵌套结构组织翻译，避免键名冲突
