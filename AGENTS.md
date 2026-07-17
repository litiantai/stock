# AGENTS.md

本文件适用于整个仓库。除非子目录存在更具体的 `AGENTS.md`，所有自动化代理都应遵守以下约定。

## 项目概览

这是一个使用 pnpm workspace 的 TypeScript monorepo：

- `apps/web`：React 19、Vite、React Router 的 Web 应用（包名 `@stock/web`）。
- `apps/mobile`：Expo Router / React Native 应用（包名 `@stock/expo`）。
- `backend/api`：运行在 Cloudflare Workers 上的 Hono API（包名 `@stock/api`）。
- `packages/shared`：前后端共享的类型、常量和 API 辅助函数（包名 `@stock/shared`）。
- `packages/ui`：基于 React DOM、Tailwind 和 shadcn 风格的共享 Web UI（包名 `@stock/ui`）。它不应被当作通用原生 React Native 组件库。

以当前目录和各包的 `package.json` 为准。README 中仍有部分旧的 `apps/api` 路径描述；实际 API 目录是 `backend/api`。

## 开发环境

- 使用 Node.js 18 或更高版本。
- 包管理器固定为 pnpm；不要生成 npm 或 Yarn 锁文件。
- 从仓库根目录执行 `pnpm install` 安装依赖。
- React 相关版本由 `pnpm-workspace.yaml` 的 catalog 统一管理。新增或修改这些依赖时优先维护 catalog，避免工作区出现多份 React。
- 本地环境变量从对应的 `.env.example` 复制；不要提交 `.env`、密钥、令牌或真实账户信息。

## 常用命令

在仓库根目录执行：

```bash
pnpm dev:web                         # 启动 Vite Web 应用
pnpm dev:api                         # 启动 Hono / Cloudflare API
pnpm dev:expo                        # 启动 Expo 开发服务器
pnpm dev:expo:web                    # 以 Web 模式启动 Expo
pnpm fmt                             # 使用 oxfmt 格式化
pnpm fmt:check                       # 检查格式
pnpm --filter @stock/web lint        # 检查 Web 代码
pnpm --filter @stock/web build       # Web 类型检查并构建
pnpm --filter @stock/api build       # 构建 Worker API
pnpm --filter @stock/expo exec tsc --noEmit  # 检查 Expo TypeScript
```

`deploy` 和 `cf-typegen` 可能依赖 Cloudflare 登录或改变生成文件。只有任务明确要求时才执行部署；生成 Worker 类型后要检查 diff。

## 修改原则

- 先阅读目标包的 `package.json`、TypeScript 配置和相邻代码，再修改。
- 保持改动小而聚焦，不顺手重构无关代码，不覆盖工作区中已有的用户改动。
- 跨应用共享的类型、API 路径或纯工具优先放在 `packages/shared`，不要在 Web、移动端和 API 中复制定义。
- 仅供浏览器使用的组件可放在 `packages/ui`；涉及 React Native 原生组件时应留在 `apps/mobile` 或新建明确支持原生端的共享模块。
- API 路由和客户端调用必须同步修改。变更请求/响应结构时，同时更新共享类型和所有调用方。
- 保持 ESM 写法以及现有 TypeScript 严格模式；避免 `any`、无说明的类型断言和未处理的 Promise。
- 使用项目现有格式：2 空格、单引号、分号、尾随逗号、约 100 字符行宽。不要为纯格式差异手工改动无关文件。
- 不直接编辑 `node_modules`、`dist`、`.wrangler`、`.expo` 或其他生成目录。
- 除非任务明确需要，不修改 `pnpm-lock.yaml`；依赖变更时必须同步提交正确的锁文件变化。

## 验证要求

修改后运行与变更范围最接近的检查：

- `apps/web`：至少运行 `pnpm --filter @stock/web lint`；涉及类型、路由或构建配置时再运行 `pnpm --filter @stock/web build`。
- `backend/api`：运行 `pnpm --filter @stock/api build`；接口变更还应验证对应端点和客户端调用。
- `apps/mobile`：运行 `pnpm --filter @stock/expo exec tsc --noEmit`；平台相关改动应说明已验证的平台（Android、iOS 或 Web）。
- `packages/shared`：运行使用它的相关应用检查，至少覆盖所有受影响的直接消费者。
- `packages/ui`：运行相关 TypeScript 检查，并在实际使用它的 Web 页面或 Expo Web 中验证样式。
- 所有代码改动完成后运行 `pnpm fmt:check`。如果仓库中存在与本次任务无关的历史失败，应明确记录，不要通过扩大改动范围来掩盖它。

当前仓库没有统一的测试脚本。不要声称“测试通过”而只运行了格式化；交付时准确列出实际执行的命令及结果。若新增可测试的业务逻辑，应优先补充小而有针对性的测试，并在对应包中增加清晰的测试脚本。

## Git 与交付

- 开始和结束时检查 `git status --short`，区分本次改动与已有改动。
- 不使用会丢失本地修改的命令，如 `git reset --hard` 或强制检出覆盖。
- 未经明确要求，不提交、推送、部署或创建 PR。
- 最终说明应包含：改了什么、涉及哪些文件、运行了哪些验证、是否仍有已知限制。
