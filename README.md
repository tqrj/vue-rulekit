# Vue 移动端项目

基于 Vue 3 + TypeScript + Vite + Vant 的移动端项目模板。

## 🚀 技术栈

- **框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **UI 组件库**: Vant
- **移动端适配**: lib-flexible
- **组件按需引入**: unplugin-vue-components

## 📁 项目结构

```
src/
├── pages/              # 页面组件
│   └── Home.vue        # 首页示例
├── components/         # 公共组件
│   └── common/         # 通用组件
├── assets/             # 静态资源
│   ├── images/         # 图片资源
│   └── styles/         # 样式文件
├── utils/              # 工具函数
│   └── device.ts       # 设备检测工具
├── types/              # TypeScript 类型定义
├── stores/             # 状态管理
├── router/             # 路由配置
├── main.ts             # 应用入口
├── App.vue             # 根组件
└── style.css           # 全局样式
```

## 🛠️ 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 📱 移动端适配

### lib-flexible 配置
- 设计稿基准：750px
- 基准字体：100px（1rem = 100px）
- 计算公式：rem = px / 100

### 使用示例
```css
/* 推荐写法 */
.container {
  width: 7.5rem;  /* 750px */
  height: 10rem;  /* 1000px */
  font-size: 0.28rem;  /* 28px */
  margin: 0.2rem;  /* 20px */
}
```

## 🎨 Vant 组件使用

### 按需引入
项目已配置自动按需引入，无需手动导入：

```vue
<template>
  <van-button type="primary">按钮</van-button>
  <van-cell title="单元格" value="内容" />
  <van-popup v-model:show="show">弹窗内容</van-popup>
</template>
```

### 常用组件
- `van-nav-bar`: 导航栏
- `van-button`: 按钮
- `van-cell`: 单元格
- `van-list`: 列表
- `van-swipe`: 轮播图
- `van-grid`: 宫格
- `van-popup`: 弹出层
- `van-toast`: 轻提示

## 🔧 开发规范

1. **组件命名**: 使用 PascalCase
2. **文件命名**: 使用 kebab-case
3. **样式单位**: 优先使用 rem
4. **TypeScript**: 严格类型检查
5. **移动端**: 考虑触摸交互和性能优化

## 📋 功能特性

- ✅ Vue 3 Composition API
- ✅ TypeScript 类型安全
- ✅ 移动端响应式适配
- ✅ Vant UI 组件库
- ✅ 按需引入优化
- ✅ 开发热重载
- ✅ 生产构建优化

## 🌐 访问地址

开发服务器启动后，访问：http://localhost:3000

## 📝 注意事项

1. 确保使用 rem 单位进行布局
2. 测试 iOS Safari 和 Android Chrome 兼容性
3. 考虑移动端网络环境和性能优化
4. 使用 Vant 内置的移动端优化功能


figma提示词
使用以下 figma 模型（粘贴链接），使用 figma dev MCP 服务器分析模型并构建此 应用程序中的底层代码。使用当前框架进行开发，不需要考虑设计图中的顶部手机状态栏，并确保其外观尽可能接近模型。