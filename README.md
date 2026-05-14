# Stock monorepo

Hono API on Cloudflare Workers + Expo (iOS / Android / Web).

## 布局

| 路径 | 说明 |
|------|------|
| [apps/api](apps/api) | `@stock/api` — Hono JSON API，`pnpm dev` 使用 Vite + Cloudflare 插件 |
| [apps/mobile](apps/mobile) | `@stock/expo` — Expo Router；目录名为 `mobile`，避免 npm 包名 `expo` 冲突 |
| [packages/shared](packages/shared) | `@stock/shared` — 公共类型与 API 路径辅助 |
| [packages/ui](packages/ui) | `@stock/ui` — shadcn 风格 Web 组件（Tailwind + CVA + Radix Slot）；**仅适合 Expo Web / React DOM** |

## 目录结构（文件树）

以下仅列出源码与配置文件；`node_modules/`、`apps/api/dist/`、`apps/api/.wrangler/`、`apps/mobile/.expo/` 等由工具生成或通过安装产生，未展开。

### 仓库根 `stock/`

```txt
stock/
├── .gitignore
├── .npmrc
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
├── apps/  — 可运行应用目录。
│   ├── api/  — `@stock/api`，Hono JSON API。
│   └── mobile/  — `@stock/expo`，Expo Router（目录名避免与依赖 `expo` 冲突）。
└── packages/  — 内部库目录。
    ├── shared/  — `@stock/shared`，公共类型与 API 路径辅助。
    └── ui/  — `@stock/ui`，shadcn 风格组件（DOM / Web）。
```

### `apps/api`（`@stock/api`）

```txt
apps/api/
├── package.json  — API 包名、依赖（Hono、Vite、Wrangler）与 `dev` / `build` / `deploy` / `cf-typegen` 脚本。
├── tsconfig.json  — TypeScript 编译选项；含 Vite Worker 与 `worker-configuration.d.ts` 引用。
├── vite.config.ts  — Vite 构建；启用 `@cloudflare/vite-plugin` 以本地/打包 Worker。
├── worker-configuration.d.ts  — Cloudflare `Bindings` 等类型占位；`cf-typegen` 后可由 Wrangler 覆盖/扩充。
├── wrangler.jsonc  — Worker 名称、`compatibility_date`、入口 `main` 等部署与开发元数据。
└── src/
    └── index.ts  — Hono 入口：路由、`cors`、业务 API（如 `/v1/hello`）。
```

### `apps/mobile`（`@stock/expo`）

```txt
apps/mobile/
├── .env  — 本地环境变量（如 `EXPO_PUBLIC_API_URL`）；存在时一般不提交仓库。
├── .env.example  — 环境变量示例，复制为 `.env` 使用。
├── .gitignore  — 移动端子项目忽略规则（与根 `.gitignore` 互补）。
├── app.json  — Expo 静态配置：应用名、图标、splash、各平台与 `web` / `plugins`。
├── global.css  — Web：通过 `@import` 引入 `@stock/ui` 的 Tailwind 与 CSS 变量。
├── metro.config.js  — Metro 打包；monorepo 根与 `nodeModulesPaths`，解析 `@stock/shared` 等。
├── postcss.config.js  — PostCSS：`tailwindcss` + `autoprefixer`（Web 样式管线）。
├── tailwind.config.js  — Tailwind：`@stock/ui` preset，`content` 含本应用与 `packages/ui/src`。
├── package.json  — 包名 `@stock/expo`、Expo / RN 依赖与 `start` / `web` 等脚本。
├── tsconfig.json  — TS 严格模式与路径别名（如 `@/*` → 应用根目录）。
├── .vscode/
│   ├── extensions.json  — 推荐安装的 VS Code 扩展。
│   └── settings.json  — 编辑器工作区设置。
├── app/
│   ├── _layout.tsx  — Expo Router 根布局：字体、主题、堆栈与全局包裹；Web 侧 `require(global.css)`。
│   ├── +html.tsx  — Web 专用：自定义导出 HTML 壳（`<head>`、根节点等）。
│   ├── +not-found.tsx  — 未匹配路由时的 404 页面。
│   ├── modal.tsx  — 模态路由示例（堆栈覆盖层页面）。
│   └── (tabs)/
│       ├── _layout.tsx  — 底部 Tab 导航栏布局。
│       ├── index.tsx  — 首个 Tab 入口（原生：仅 `TabOneContent`）。
│       ├── index.web.tsx  — Web：同上并展示 `@stock/ui` 的 `Button`。
│       ├── tab-one-content.tsx  — 首个 Tab 共用内容（请求 `/v1/hello`）。
│       └── two.tsx  — 第二个 Tab（模板示例）。
├── assets/
│   ├── fonts/
│   │   └── SpaceMono-Regular.ttf  — 应用内嵌字体。
│   └── images/
│       ├── adaptive-icon.png  — Android 自适应图标。
│       ├── favicon.png  — Web favicon。
│       ├── icon.png  — 应用图标。
│       └── splash-icon.png  — 启动屏图。
├── components/
│   ├── __tests__/
│   │   └── StyledText-test.js  — 组件测试用例（模板）。
│   ├── EditScreenInfo.tsx  — 开发说明卡片（模板示例）。
│   ├── ExternalLink.tsx  — 外部链接：Web 新标签，原生内置浏览器打开。
│   ├── StyledText.tsx  — 带样式的文本组件。
│   ├── Themed.tsx  — 随浅/深色主题切换的 `Text` / `View`。
│   ├── useClientOnlyValue.ts  — 抑制 SSR 与客户端取值不一致（原生侧）。
│   ├── useClientOnlyValue.web.ts  — 同上（Web 侧）。
│   ├── useColorScheme.ts  — 当前配色方案（原生侧）。
│   └── useColorScheme.web.ts  — 当前配色方案（Web 侧）。
└── constants/
    └── Colors.ts  — 主题色板常量。
```

### `packages/shared`（`@stock/shared`）

```txt
packages/shared/
├── package.json  — 包名 `@stock/shared`、`exports` 指向源码入口，`workspace:*` 引用。
├── tsconfig.json  — 共享库 TS 选项（无 emit，类型检查与 IDE）。
└── src/
    └── index.ts  — 共用类型、API 路径常量、`helloUrl` 等工具函数。
```

### `packages/ui`（`@stock/ui`）

```txt
packages/ui/
├── components.json  — shadcn CLI 元数据（后续 `shadcn add` 用）。
├── package.json  — 包名 `@stock/ui`；peer：`react`、`react-dom`（版本见 workspace `catalog:`）。
├── tailwind.preset.cjs  — Tailwind preset（主题色与 `borderRadius`，供应用 `presets` 引用）。
├── tsconfig.json
├── README.md  — 使用范围与接入说明。
└── src/
    ├── styles.css  — `@tailwind` 与 shadcn CSS 变量（`:root` / `.dark`）。
    ├── index.ts  — 对外导出（如 `Button`、`cn`）。
    ├── lib/
    │   └── utils.ts  — `cn()`（clsx + tailwind-merge）。
    └── components/
        └── ui/
            └── button.tsx  — 二次封装的 Button（CVA + Radix Slot）。
```

## 前置

- Node 18+
- [pnpm](https://pnpm.io/)

## 安装

在仓库根目录：

```bash
pnpm install
```

## 本地开发

**1. 启动 API**（新开终端）：

```bash
pnpm dev:api
```

默认开发地址多为 `http://127.0.0.1:5173`（以终端输出为准）。

**2. 启动 Expo**：

```bash
pnpm dev:expo
```

**3. Web**：

```bash
pnpm dev:expo:web
```

首页第一个 Tab 会请求 `GET {EXPO_PUBLIC_API_URL}/v1/hello`。

### 环境变量（移动端）

复制 [apps/mobile/.env.example](apps/mobile/.env.example) 为 `apps/mobile/.env`，按需修改 `EXPO_PUBLIC_API_URL`：

- 本机 Web / iOS 模拟器常用：`http://127.0.0.1:5173`
- Android 模拟器访问宿主机：`http://10.0.2.2:5173`

## Worker 类型生成

在 `apps/api` 下根据 wrangler 配置生成 `CloudflareBindings`：

```bash
pnpm --filter @stock/api cf-typegen
```

## 部署 API

```bash
pnpm --filter @stock/api deploy
```

（需已配置 Cloudflare 账号与 `wrangler` 登录。）

## 说明

- 若 `expo start` 报 `TypeError: fetch failed`（请求 Expo 接口失败，常见于网络/代理/防火墙），可先试：`pnpm dev:expo:offline`，或检查能否访问 `https://api.expo.dev`、是否需要配置系统/HTTPS 代理（`HTTPS_PROXY`）。
- `react` / `react-dom` / `react-test-renderer` / `@types/react` 等版本在 [pnpm-workspace.yaml](pnpm-workspace.yaml) 的 **`catalog`** 中统一声明；各包依赖里写 `"catalog:"` 即可与根目录 [package.json](package.json) 的声明共用同一份解析，避免多版本 React。
- API 已启用 `hono/cors`，允许本地 Expo / Vite 常用端口跨域。
- 若 `pnpm install` 在非 TTY 环境失败，可使用 `pnpm install --no-frozen-lockfile`（不要用 `CI=true` 除非你希望锁文件完全冻结）。
- 部分依赖的 postinstall 可能被 pnpm 拦截，需在本机执行 `pnpm approve-builds` 后再装。
