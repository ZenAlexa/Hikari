#!/bin/bash

# Session Handoff 创建脚本
# 用法: ./create-handoff.sh task-name

if [ -z "$1" ]; then
    echo "❌ 错误: 请提供任务名称"
    echo "用法: ./create-handoff.sh task-name"
    exit 1
fi

TASK_NAME=$1
DATE=$(date +%Y-%m-%d-%H%M)
HANDOFF_DIR=".claude/handoffs"
TEMPLATE=".claude/templates/handoff-template.md"
FILENAME="$HANDOFF_DIR/$DATE-$TASK_NAME.md"

# 确保目录存在
mkdir -p "$HANDOFF_DIR"

# 复制模板
if [ -f "$TEMPLATE" ]; then
    cp "$TEMPLATE" "$FILENAME"

    # 替换时间戳
    TIMESTAMP=$(date +"%Y-%m-%d %H:%M")
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        sed -i '' "s/YYYY-MM-DD HH:MM/$TIMESTAMP/" "$FILENAME"
    else
        # Linux
        sed -i "s/YYYY-MM-DD HH:MM/$TIMESTAMP/" "$FILENAME"
    fi

    # 创建 latest 软链接
    cd "$HANDOFF_DIR"
    ln -sf "$(basename "$FILENAME")" latest.md
    cd - > /dev/null

    echo "✅ Handoff 文档已创建: $FILENAME"
    echo "📝 已链接为: $HANDOFF_DIR/latest.md"
    echo ""
    echo "🚀 下一步:"
    echo "   1. 编辑文档填写详细内容"
    echo "   2. 保存并提交: git add $FILENAME && git commit -m 'docs: session handoff'"
    echo ""

    # 如果有 code 命令，打开编辑器
    if command -v code &> /dev/null; then
        code "$FILENAME"
    fi
else
    echo "❌ 错误: 模板文件不存在: $TEMPLATE"
    exit 1
fi
