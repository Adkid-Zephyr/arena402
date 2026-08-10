#!/usr/bin/env python3
"""Arena 402 · 生成海报底板 logo
把 logo-original.jpg（新版 logo，浅色字标 + 深色底）处理成右下角水印底板 logo-base.png。

用法：
  1. 用新版 logo 覆盖本目录下的 logo-original.jpg（或改 SRC 指向新文件）
  2. 运行：python3 make-logo-base.py
  3. 重新渲染模板：双击 ../render-png.command
"""
from PIL import Image

SRC = 'logo-original.jpg'
OUT = 'logo-base.png'

PAPER = (244, 242, 236)   # 品牌 --paper，水印统一用这个色
STRENGTH = 0.15           # 水印强度：越小越淡，0.08 很淡 / 0.25 明显
LOW = 14                  # 低于该亮度的像素视为背景，置透明

im = Image.open(SRC).convert('RGB')
W, H = im.size
px = im.load()
out = Image.new('RGBA', (W, H), (0, 0, 0, 0))
op = out.load()
for y in range(H):
    for x in range(W):
        r, g, b = px[x, y]
        lum = max(r, g, b)
        if lum < LOW:
            continue
        a = (lum - LOW) / (255 - LOW) * STRENGTH
        op[x, y] = (PAPER[0], PAPER[1], PAPER[2], int(a * 255))
out.save(OUT)
print(f'ok -> {OUT} ({W}x{H}, strength={STRENGTH})')
