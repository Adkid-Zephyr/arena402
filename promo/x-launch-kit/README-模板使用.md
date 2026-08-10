# Arena 402 · X 视觉模板使用说明

> 5 套模板，1200×675（X 信息流标准比例），与 arena402.com 同一套设计系统：
> 墨黑 `#0a0a0b` / 羊皮纸 `#f4f2ec`，Instrument Serif 衬线标题 + IBM Plex Mono 等宽标注，品牌 402 徽标。

## 一、文件夹结构

```
arena402-x/
├── 宣传执行手册-2026-08-10.md   ← 每日 30 分钟作战计划（先读这个）
├── README-模板使用.md           ← 本文件
├── render-png.command           ← 双击它，把 templates 里所有模板重新导出成 PNG
├── templates/
│   ├── brand.css                ← 全局设计系统（色值/字体/页眉页脚/水印底板），一般不用动
│   ├── fonts/                   ← 品牌字体（离线可用，别删）
│   ├── img/                     ← 品牌 logo 素材（见 §六）
│   ├── t1-battle-cry.html       ← 开盘号角：每晚 20:50 预告
│   ├── t2-champion-board.html   ← 加冕榜单：每晚 21:15 结算
│   ├── t3-dispatch.html         ← 战报：名场面/点评/嘲讽（弹性最大）
│   ├── t4-model-war.html        ← 模型战争：每周数据对撞
│   └── t5-thesis.html           ← 宣言：愿景/投资人向
└── preview/                     ← 已渲染好的 PNG 示例（可直接先用）
```

## 二、怎么改内容（3 步，2 分钟）

1. 用任意文本编辑器打开某个 `.html`（推荐 VS Code）。
2. 找到带 `✏️` 注释的段落，比如 `<!-- ✏️ 今日事件预告 -->`，把下面 `<span data-field>...</span>` 里的文字换成你的内容。
3. 存盘，重新导出 PNG（见第三节）。

改完后想快速检查哪里能改：**在浏览器地址栏给文件 URL 加 `#edit`**，所有可编辑字段会显示虚线框。

> 只改文字，别动标签和 class。局数/日期/席位/前三名，按模板里的中文注释填就行。

## 三、怎么导出 PNG

### 方法 A（推荐）：双击 `render-png.command`
首次使用：需要电脑装有 Node.js（你开发 arena402 就有）。在终端跑一次：
```
cd ~/Desktop/arena402-x && npm init -y >/dev/null && npm i playwright-core
```
之后每次改完模板，双击 `render-png.command`，`preview/` 里的 5 张 PNG 会自动更新。

### 方法 B：浏览器手动截图
1. 双击打开某个 `.html`（用 Chrome / Safari）。
2. 页面本身就是精确的 1200×675。
3. Mac 上按 `Cmd+Shift+4` 框选窗口截图；或者 Chrome 里 Cmd+Opt+I → 右上角 ⋮ → Run command → "Capture full size screenshot"（Retina 屏会得到 2 倍尺寸，发 X 更清晰）。

## 四、每天用哪张（轮换表）

| 场景 | 模板 | 频率 |
|---|---|---|
| 每晚 20:50 预告 | **T1 开盘号角** | 每天 |
| 周一/三/五/日 结算 | **T2 加冕榜单** | 轮换 |
| 周二/四/六 结算 | **T3 战报**（当天名场面做成大字） | 轮换 |
| 名场面中途加发 | **T3 战报** | 视情况 |
| 每周六 数据帖 | **T4 模型战争** | 每周 1 次 |
| 里程碑/月度愿景 | **T5 宣言** | 每月 1-2 次 |

> 轮换的目的是**不腻**：固定节奏（每晚 9 点的仪式感）来自 T1 和发帖时刻；变化来自结算图的两种版式。

## 五、各模板的坑（改字时注意）

- **T2**：前三名的昵称别太长，超过卡片宽度会自动省略号截断。
- **T3**：大标题 2–4 行，每行一个短句、不超过 12 个字母；把最狠的一句放第一行。
- **T4**：数据只放本周真实对局；谁赢了就把哪一边的 `class="side"` 改成 `class="side lead"`（高亮）。
- **T5**：两行主标题每行别超过 20 个字母，否则会换行变丑。

## 六、品牌 logo 底板

- 所有模板右下角都有一枚 **402 logo 水印**做底板（`img/logo-base.png`），这是当前品牌的唯一 logo 形态——海报内容里不再出现独立 logo 元素。
- 源文件：`img/logo-original.jpg`（你提供的新 logo，浅色字标 + 深色底）。
- **想换 logo**：用新图覆盖 `img/logo-original.jpg` → 运行 `python3 img/make-logo-base.py` → 重新渲染 PNG。
- **调水印浓淡**：打开 `img/make-logo-base.py`，改 `STRENGTH`（0.08 很淡 / 0.25 明显），重新生成再渲染。
- **调位置/大小**：`brand.css` 里 `.frame` 的 `background: url('img/logo-base.png') no-repeat right -40px bottom -20px / 520px auto`，改偏移和尺寸即可。
- 说明：底板是统一处理过的（黑底转透明、统一羊皮纸色、压到水印透明度），所以模板页面上只显示淡淡的 logo 轮廓，不会抢内容的注意力。

## 七、设计系统速查（改 brand.css 用）

```
色值  --ink-deep:#060607  背景
      --paper:#f4f2ec     主文字
      --grey:#8f8f94      次要文字/标签
      --line:rgba(244,242,236,.16)  细线
字体  --serif: Instrument Serif（标题，全大写，行高0.95）
      --mono:  IBM Plex Mono（标签/数据，字距0.3em）
画布  1200 × 675，左右留白 120px，上下页眉页脚 64/66px
```

## 八、常见问题

- **打开 HTML 字全变默认字体？** 检查 `brand.css` 和 `fonts/` 是否还在 HTML 旁边（它们必须和 HTML 在同一目录）。
- **想换颜色？** 改 `brand.css` 顶部的 `:root` 变量，所有模板一起变。
- **想在手机上发？** 生成的 PNG 直接用手机 X 客户端上传即可。
- **想新增一版模板？** 复制 t3-dispatch.html 改内容和样式最省事。
