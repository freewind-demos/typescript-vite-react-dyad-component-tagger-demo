# React + Vite：@dyad-sh/react-vite-component-tagger

## 简介

这个 Demo 演示 `@dyad-sh/react-vite-component-tagger` 的效果。

它会自动给 React 组件宿主节点加：

```text
data-dyad-id
data-dyad-name
```

其中 `data-dyad-id` 的格式就是：

```text
path/to/file.tsx:line:column
```

## 快速开始

### 环境要求

- Node.js 20+
- pnpm

### 运行

```bash
cd typescript-vite-react-dyad-component-tagger-demo
pnpm install
pnpm dev
```

### 构建

```bash
pnpm build
```

## 如何观察效果

启动后打开浏览器开发者工具，检查 `TaggedBox` 渲染出来的 DOM。

你应该能看到类似：

```html
<div
  data-dyad-id="src/App.tsx:1:1"
  data-dyad-name="TaggedBox"
>
```

## 关键配置

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dyadTagger from '@dyad-sh/react-vite-component-tagger'

export default defineConfig({
  plugins: [react(), dyadTagger()],
})
```

## 完整讲解（中文）

这个插件适合“我想在 DOM 上直接看到组件身份”的场景。

和 `@metagptx/vite-plugin-source-locator` 类似，它也不是把路径文本直接渲染到页面里，而是把源码位置变成组件节点的 `data-*` 属性。区别是它更强调“组件实例标签”，除了路径行列，还会额外给出组件名。

如果你后面想做自动化测试、可视化调试、DOM 回查组件名，这个包会比单纯的路径定位更方便一点。
