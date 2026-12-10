#!/bin/bash

# 遇到任何错误立即退出脚本
set -euo pipefail

# ================= 配置区域 =================
HARBOR_HOST="192.168.1.11:8082"  # 替换为你的 Harbor 地址
HARBOR_PROJECT="pro"       # 替换为你的项目名称
IMAGE_NAME="trademark-warehouse-web"            # 镜像名称
PLATFORM="linux/amd64"            # 目标服务器架构
# ===========================================

# 动态生成日期时间版本号 (例如: 20261207-161630)
TAG=$(date '+%Y%m%d%H%M%S')

# 拼接完整的镜像标签（包含时间戳版本和 latest 标签）
FULL_IMAGE="${HARBOR_HOST}/${HARBOR_PROJECT}/${IMAGE_NAME}:${TAG}"
LATEST_IMAGE="${HARBOR_HOST}/${HARBOR_PROJECT}/${IMAGE_NAME}:latest"

echo "=========================================="
echo "🚀 开始构建 Docker 镜像"
echo "📦 目标镜像: ${FULL_IMAGE}"
echo "🖥️  目标架构: ${PLATFORM}"
echo "=========================================="

# 1. 构建镜像（同时打上时间版本和 latest 两个标签，避免重复构建）
docker build --platform "${PLATFORM}" \
  -t "${FULL_IMAGE}" \
  -t "${LATEST_IMAGE}" .

echo "=========================================="
echo "📤 正在推送镜像到 Harbor..."
echo "=========================================="

# 2. 登录 Harbor（如果本机已执行过 docker login 记住密码，可注释掉下面这行）
# docker login "${HARBOR_HOST}"

# 3. 推送镜像
docker push "${FULL_IMAGE}"
docker push "${LATEST_IMAGE}"

echo "=========================================="
echo "✅ 构建与推送完成！"
echo "👉 本次发布版本: ${TAG}"
echo "👉 完整镜像地址: ${FULL_IMAGE}"
echo "=========================================="
