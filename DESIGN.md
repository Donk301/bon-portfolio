# DESIGN.md — Bon (何建邦) 统一设计系统规范

> 适用范围：个人作品集与品牌站（`bon-portfolio` / `b-o-n.cn`）、微信小程序产品线（`bangwo-miniprogram` / `dengwo-miniprogram`）及 B 端运营后台（`admin-console`）。  
> 本规范供人工设计与 AI Coding Agent（`oil-ui` / `oil-motion-effect`）共同执行。

---

## 1. 设计北极星（Visual North Star）

- **克制的苹果级极简 + 瑞士国际主义编辑精度**：留白是结构而不是装饰；每一个元素必须承担信息层级或交互反馈职责，没有贡献的装饰一律删除。
- **材质语言**：以「静谧的毛玻璃层次（Quiet Tactile Glass）」替代厚重阴影与高饱和渐变；玻璃拟态永远用于建立前景/背景空间关系，而非堆叠炫技。
- **去 AI 味红线**：严禁「黑底 + 霓虹紫渐变」「无意义发光光晕」「同屏堆叠多个圆点+彩色状态胶囊」「生硬弹跳曲线」。

---

## 2. 色彩与对比度 Token

所有正文与 `≤ 14px` 辅助文字在默认浅色/深色背景上必须满足 **WCAG AA（≥ 4.5:1）**；大标题与序号标识满足 **≥ 2.5:1**。

### A. 品牌与个人站（Editorial Web · `bon-portfolio`）
| Token | 浅色模式 (Light) | 深色模式 (Dark) | 用途 |
| --- | --- | --- | --- |
| `--bg` | `#F7F7F8` | `#0A0A0A` | 主画布 |
| `--bg-alt` | `#F1F2F4` | `#111113` | 交替区块背景 |
| `--surface` | `#FFFFFF` | `#161618` | 卡片 / 浮层表面 |
| `--ink` | `#161618` | `#F0F0F2` | 主文字 |
| `--ink-secondary` | `#525258` | `#A8A8AE` | 次级正文 |
| `--ink-muted` | `#626268` | `#8E8E93` | 辅助说明 / 时间 / 标签（≥ 5.7:1） |
| `--accent-editorial` | `#16794B` | `#34D399` | 品牌秩序绿（仅用于点睛、序号与激活态） |
| `--line` | `rgba(22,22,24,0.08)` | `rgba(255,255,255,0.09)` | 1px 建筑感细线 |

### B. 移动端与微信小程序（Glassmorphism · `bangwo` / `dengwo`）
| Token | 数值 | 用途 |
| --- | --- | --- |
| `--bg-canvas` / `--td-bg-color-page` | `#F2F2F7` | iOS 系统级中性浅灰底 |
| `--ink-primary` / `--td-text-color-primary` | `#1C1C1E` | 主标题与正文 |
| `--ink-secondary` / `--td-text-color-secondary` | `#636366` | 副标题与辅助说明（满足 AA 对比度） |
| `--brand-primary` / `--td-brand-color` | `#007AFF` | 主操作与选中态 |
| `--brand-charity` / `--td-success-color` | `#28CD41` | 公益主题 / 安全核验 / 成功态 |
| Glass Card | `rgba(255,255,255,0.84)` + `blur(24px) saturate(180%)` + `2rpx solid rgba(255,255,255,0.78)` | 常规卡片（圆角 `48rpx`） |
| Glass Sheet | `rgba(255,255,255,0.94)` + `blur(30px) saturate(200%)` | 底部抽屉（顶圆角 `64rpx`） |

---

## 3. 字体与排版层级

- **Web 字体栈**：`Inter`, `Noto Sans SC`, `-apple-system`, `SF Pro Display`, `PingFang SC`, `sans-serif`；等宽数据/编号使用 `JetBrains Mono`, `ui-monospace`, `monospace`。
- **小程序字体栈**：`-apple-system`, `BlinkMacSystemFont`, `"SF Pro Display"`, `"PingFang SC"`, `sans-serif`。
- **关键排版规则**：
  - 展示型大标题收紧字距（`-0.04em` ~ `-0.055em`），行高 `1.05–1.18`。
  - 所有动态数字、时间、里程表、价格统一启用 `font-variant-numeric: tabular-nums`，杜绝数字跳动。
  - 外链字体（如 Google Fonts）必须采用非阻塞加载（`media="print" onload="this.media='all'"`），严禁阻塞首屏渲染。

---

## 4. 动效与交互工程准则（`oil-motion-effect`）

1. **定制缓动曲线**：
   - 桌面画廊 / 编辑风：`cubic-bezier(0.22, 1, 0.36, 1)`（起手干脆、收尾柔和）。
   - 移动端抽屉与卡片入场：`cubic-bezier(0.16, 1, 0.3, 1)`，时长 `260–320ms`；离场比进场短 `30%`。
   - 严禁写 `transition: all`，必须显式列出变化属性（如 `transform, opacity, color`）。
2. **首屏不卡顿**：
   - 开场 Preloader / 过渡幕布总兜底上限不超过 `850ms`，且在 `prefers-reduced-motion: reduce` 或同会话二次访问时直接跳过。
3. **无障碍与焦点闭环**：
   - 所有隐藏态的模态框、抽屉、气泡默认挂载 `inert` 与 `aria-hidden="true"`，防止键盘 Tab 落入不可见控件。
   - 打开弹窗时记录 `lastTrigger` 并锁背景滚动；支持 `Escape` 关闭，关闭时恢复滚动并归还焦点。
4. **真 `prefers-reduced-motion: reduce`**：
   - 剥离位移、缩放和循环动画（`transform: none; animation: none`），保留 `120–180ms` 的原位 `opacity` 淡入淡出。

---

## 5. 交付与验收底线

- **Web 页面**：每次大改后必须跑 `shoot.mjs --size desktop,mobile --audit` 和 `motion_check.mjs --audit`，确保 `0 控制台错误`、`0 横向溢出`、`CLS = 0`、`motion_check ✗ = 0`。
- **图片资产**：单张 Web 图最大边不超过 `2200px`（质量 80–82），避免单目录超过 100MB 拖慢首屏与 CDN。
- **小程序工程**：所有 TDesign 组件通过 `app.wxss` 中的 `--td-*` 变量统一换肤，严禁在业务页零散覆写 `!important` 破坏体系一致性。
