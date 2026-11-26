# retro-vue-starter

> 复古 Mac OS × Neo-Brutalism × 像素极客风 的 Vue 3 业务项目模板
> 组件库 = shadcn-vue 全量组件（68 个目录，API 零改动）+ 复古主题基座 + RetroWindow 拟物窗口壳

## 快速开始

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # vue-tsc + vite，全绿即环境完好
```

新项目起手：clone / fork 本仓库 → 全局搜索替换项目名 → 直接开发业务页面（`src/App.vue` 是演示页，替换掉即可）。

## 目录结构

```
src/
├── styles/macos-retro-vue.css   # ★ 基座层：token + 语义变量 + data-slot 全局规则 + bevel/stripes/dither/滚动条
├── style.css                    # 入口样式：像素字体 @import（必须在最顶部）+ tailwind + 基座
├── components/
│   ├── ui/                      # shadcn-vue 全量组件（已复古化，按需 import）
│   └── retro/
│       └── RetroWindow.vue      # System 7 拟物窗口壳（title / closeBox / zoomBox / @close）
├── lib/utils.ts                 # cn 工具
└── App.vue                      # 演示页（业务开发时替换）
```

## 使用约定

1. **引组件**：`import { Button } from '@/components/ui/button'`——API、props、slots 与 shadcn-vue 官方完全一致，查官方文档即可。
2. **加新组件**：在本仓库跑 `npx shadcn-vue@latest add <name>`，装完后按设计规范"上妆"（详见下）。
3. **颜色/圆角/阴影**：只允许模板内 6 色灰阶与语义变量；直角；实心位移硬影。
4. **自定义 DOM**：根节点务必带 `data-slot="业务名"`，否则吃不到全局复古规则。

## 新增组件"上妆"步骤（shadcn 原生 → 复古）

1. 删除所有 `rounded-*`（改 `rounded-none`）、`shadow-sm/md/lg`（改 `shadow-[Npx_Npx_0_#000]` 或 `shadow-none`）、`backdrop-blur-*`
2. 删除所有 `ring-*` 焦点方案（全局已提供 2px dashed 黑框焦点）
3. 容器补 `border-2 border-black bg-white font-pixel text-black`
4. 选中/激活态改 `bg-black text-white` 强反差；hover 用 `bg-retro-gray` / `bg-retro-gray-light`
5. 错误态用 `text-retro-gray-dark`（#7b7b7b 灰，全库唯一非纯黑语义色），禁彩色
6. 跑残留审计（应为空）：
   ```bash
   # 在 src/components/ui 下检索
   rounded-(?!none)|shadow-(xs|sm|md|lg|xl)|backdrop-blur|:ring-|ring-offset
   ```
7. `npm run build` 全绿

## 依赖说明

- 必需：`vue` `reka-ui` `cn` `class-variance-authority` `@lucide/vue` `@vueuse/core` + Tailwind **v4**（`tailwindcss` `@tailwindcss/vite` `tw-animate-css`）
- 按组件附带：`embla-carousel-vue`(carousel)、`shiki`(code-block)、`@unovis/*`(chart)、`vue-sonner`(toast)、`vee-validate`+`zod`(form)、`vue-input-otp`(input-otp)——不用的组件目录可整目录删除并卸载对应依赖
- 字体：VT323 / Press Start 2P 走 Google Fonts，内网/离线自动回退 MS Gothic / SimSun 等宽点阵

## 设计规范文档

- `../技术方案/macos-retro设计规范.md`（Design Spec：铁律/色彩/字体/描边阴影/组件配方）
- `../技术方案/后续组件风格设计指导.md`（Style Guide：新组件骨架、配方、状态映射、响应式、自查清单）
- 组件交互画廊参考：`../macos` 项目（`npm run dev` → ComponentShowcase）

## 响应式

模板默认 PC 优先并适配移动端：栅格 `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`、侧栏移动端换 `<Sheet>`、移动端触控目标 ≥44px、`<640px` 硬阴影降为 2px、CRT 扫描线（`<body class="retro-crt">`）移动端默认不开。
