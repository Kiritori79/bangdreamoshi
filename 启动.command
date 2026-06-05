#!/bin/bash
cd "$(dirname "$0")"

echo "🎧 BanG Dream! 喜好表生成器"
echo "正在启动本地服务器，请勿直接双击 index.html ..."
echo ""

if [ ! -d "node_modules" ]; then
  echo "首次运行，正在安装依赖..."
  npm install
fi

echo "启动中，浏览器将自动打开 http://localhost:5173"
echo "按 Ctrl+C 可停止服务器"
echo ""

sleep 1
open "http://localhost:5173" 2>/dev/null || true
npm run dev
