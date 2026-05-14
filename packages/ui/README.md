# @stock/ui

基于 **shadcn/ui** 思路的组件库：`class-variance-authority`、`tailwind-merge`、`@radix-ui/react-slot`，样式走 **Tailwind CSS**。

## 使用范围

组件渲染 **DOM**（如 `<button>`），适用于 **Expo Web**、**Next.js** 等 React DOM 环境。

**不要在 iOS / Android 原生端**直接引用这些组件（会缺少 DOM）。原生界面请继续用 React Native 原语，或单独做 `.native.tsx` 分流。

## 在应用里接入 Tailwind

1. 在应用的 `tailwind.config.js` 里使用本包的 preset，并把 `content` 扫到 `../../packages/ui/src/**/*`（路径按 monorepo 调整）。
2. 在仅 Web 生效的入口里引入样式，例如：

   `import '../../packages/ui/src/styles.css'`（或发布后等价路径）。

3. 安装 peer：`react`、`react-dom`（版本与应用对齐）。

## 用 shadcn CLI 继续加组件

在仓库根执行：

```bash
cd packages/ui && pnpm dlx shadcn@latest add card
```

（需已将 CLI 指向本包下的 `components.json`。）

## 导出

- `Button` / `buttonVariants` / `ButtonProps`
- `cn()` 工具函数
