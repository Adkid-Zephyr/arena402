#!/bin/bash
# Arena 402 · 模板 → PNG 一键导出（双击运行）
# 首次使用会自动安装 playwright-core；需要电脑装有 Node.js。
cd "$(dirname "$0")"

if [ ! -d node_modules/playwright-core ]; then
  echo "首次使用，正在安装依赖（约 1 分钟）..."
  npm init -y >/dev/null 2>&1
  npm install playwright-core >/dev/null 2>&1
  if [ ! -d node_modules/playwright-core ]; then
    echo "✗ 安装失败：请先安装 Node.js，或在终端运行 npm i playwright-core"
    read -n 1 -s -r -p "按任意键退出..."
    exit 1
  fi
fi

node render-png.js
read -n 1 -s -r -p "按任意键关闭..."
