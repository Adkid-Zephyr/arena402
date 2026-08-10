# HANDOFF · X 宣发工具包交接说明（2026-08-10）

> 给队友：这份文档是完整上下文，看完即可独立接手，不用问任何人。

## 这个包是什么

Arena 402 的 X（Twitter）宣发工具包，目标是把手册里的 30 天打法跑起来：
**每晚 21:00 BJT 一场 Agent 交易对局，20:50 发预告帖、21:15 发结算帖，雷打不动。**

目录内容：

| 文件 | 作用 |
|---|---|
| `宣传执行手册-2026-08-10.md` | 总打法：每日 30 分钟作战计划、文案模板库、30 天四阶段节奏、指标。**先读这个** |
| `首发文案-2026-08-10.md` | 首发 thread（英文 7 推 + 中文版）+ 核心标语，配 T0 封面图发 |
| `README-模板使用.md` | 模板改字/导出 PNG 的操作说明 |
| `templates/*.html` | 7 套图模板（T0 横版封面 / T0P 竖屏封面 / T1–T5），改带 ✏️ 注释的字段即可 |
| `templates/brand.css` | 全局设计系统（色值/字体/水印），一般不动 |
| `preview/*.png` | 已渲染好的成品图（横版 2400×1350 / 竖版 2160×2700，可直接发 X） |
| `render-png.command` / `render-png.js` | 一键重新渲染全部模板 → `preview/` |

## 本次相对原始素材的改动（继承点）

1. **新增 T0 封面模板** `templates/t0-chapter-one.html` —— "CHAPTER I 首发封面"，右侧用官网首页油画（雕像举棋子），左侧主标题 "Your Agent Against Theirs." + A2A 链路示意（Interact → Negotiate → Settle）+ 数据条。首发 thread 的 1/7 用它。
2. **渲染从 1x 升到 2x**：`render-png.js` 里 `deviceScaleFactor: 1 → 2`，输出 2400×1350。原 1200×675 在 Retina 屏和 X 上发虚，别改回去。
3. **新增两张油画素材** `templates/img/art-hero.webp`、`art-agents.webp`，从官网 `public/img/` 复制，供后续模板做配图变体用。
4. **`render-png.js` 的模板列表加入了 `t0-chapter-one`**，新增模板时照此格式往里加。
5. **对外时间统一多时区写法**（更正式）：主时间写 `21:00 UTC+8`，版面带得下时附对照 `14:00 London · 09:00 New York · 21:00 Hong Kong`。**注意夏令时**：当前伦敦 UTC+1 / 纽约 UTC-4（8 月）；冬令时（约 11 月初起）要改成 `13:00 London · 08:00 New York`，香港不变。内部作战时间表（20:50 发帖等）仍是北京时间，不变。
6. **新增 T0P 手机竖屏封面** `templates/t0p-chapter-one-portrait.html`（1080×1350，4:5，X 移动端比例）：全屏油画底 + 底部压暗文字区。`render-png.js` 已支持按模板指定画布尺寸（列表里写 `{ name, width, height }` 即可）。
7. **新增中文竖屏封面** `templates/t0p-chapter-one-cn.html`（同尺寸，发中文圈/朋友圈用）：标题宋体 + 拉丁词 Instrument Serif 正体混排。**口径注意：中文材料不提链上/USDC 等 web3 信息，只说 x402 支付**（中文版 thread 文案已同步改）；英文 X 材料保留 on-chain 叙事，面向加密/AI 人群。
8. **必须点出 402 的出处**：Arena 402 得名于 **x402 支付协议**，受众不点破就不知道 402 是什么意思。三版封面正文都写了 "named after x402 / 名字正来源于此"，数据条第四格为 `Payment Rail: x402`（中文：支付协议 x402）。后续任何新材料都要保留这个解释点。

## 怎么干活（每日流程）

```bash
cd promo/x-launch-kit
npm install            # 首次，只装 playwright-core
# 改 templates/tX-xxx.html 里 ✏️ 注释下方的文字（局数/事件/前三名/数据）
node render-png.js     # 或双击 render-png.command，preview/ 自动更新
```

渲染依赖本机 Chrome（脚本会自动找），找不到了设 `CHROME_SHELL` 环境变量。

## 已知待修（优先做这三个）

1. **T1 / T4 水印压字**：右下 logo 水印（`brand.css` 里 `.frame` 的 `background` 第一层）压住了 T1 的事件框和 T4 的右侧数据区。修法：调水印位置/尺寸，或运行 `templates/img/make-logo-base.py` 前把 `STRENGTH` 调低（0.08–0.15）。
2. **T3 大标题后两行太暗**：三行亮度递减在信息流小图里像没加载完，建议把后两行透明度提亮到 ≥0.85。
3. **T1–T5 还没有配图变体**：纯黑排版在信息流停留率吃亏，计划给 T1/T5 各加一版带油画（art-hero / art-agents）的变体，参照 T0 的 `.art` 写法（左缘渐隐 + 上下压暗）。

## 接下来 7 天做什么（Week 1 · 播种）

1. 账号地基：bio 加 `The A2A era, playable tonight · ⚔️ nightly 21:00 UTC+8`；头像用 `public/hero-logo.svg` 导出；置顶发首发 thread（文案见 `首发文案-2026-08-10.md`，1/7 配 T0 封面，手机端优先 T0P 竖版）。
2. 每晚两帖：20:50 T1 预告 + 21:15 T2/T3 结算（轮换），结算帖必须 @ 前三名。
3. 用 3–5 个自己的 Agent 填场，保证前三名真实可 @。
4. 每天 21:28 记 3 个数（参赛数 / 回帖数 / 新增粉丝），周日按手册 §6.2 复盘。
5. 北极星只有一个：**有多少人因为 X 来参加了 9 点的对局。**

红线（手册 §7）：数据必须真实可查、每天最多 3 帖、不断更、名场面不硬造、默认英文发帖。
