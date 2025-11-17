# 🚀 Hikari + Claude Code 快速开始

5 分钟开始使用 Claude Code 进行 Vibe Coding 开发。

## ✅ 前置条件

- [x] Node.js 18+ 已安装
- [x] pnpm 已安装
- [x] Claude Code CLI 已安装
- [x] Git 已配置

## 📦 第一步：安装依赖

```bash
# 克隆项目（如果还没有）
git clone https://github.com/antoineross/hikari.git
cd hikari

# 安装项目依赖
pnpm install

# 启动 Supabase（如果需要）
pnpm supabase:start
```

## 🤖 第二步：启动 Claude Code

```bash
# 在项目根目录启动
claude

# Claude 会自动：
# ✓ 检测 .claude/mcp-config.json
# ✓ 启动 MCP 服务器
# ✓ 加载项目上下文
```

你会看到：
```
Hikari MCP Server running
Claude Code ready!
```

## 🎯 第三步：安装推荐 Skills

### 方法 1: 自动安装（推荐）

```bash
# 使用提供的脚本
chmod +x .claude/install-skills.sh
./.claude/install-skills.sh
```

### 方法 2: 手动安装

```bash
# 核心技能（5个必装）
claude plugin install frontend-design
claude plugin install react-modernization
claude plugin install nodejs-backend-patterns
claude plugin install database-migration
claude plugin install github-actions-templates
```

## ✨ 第四步：开始对话

### 示例 1: 了解项目

```
You: "分析一下这个项目的结构和技术栈"

Claude:
[自动使用 MCP get_project_info]

项目分析：
- 名称: Hikari
- 框架: Next.js 14 (App Router)
- 语言: TypeScript
- UI: Shadcn/ui + Tailwind CSS
- 后端: tRPC
- 数据库: Supabase PostgreSQL
- 认证: Supabase Auth
- 支付: Stripe

目录结构：
app/        - Next.js 页面
components/ - React 组件
server/     - tRPC 路由
utils/      - 工具函数
...
```

### 示例 2: 创建新功能

```
You: "我想添加一个用户资料编辑页面，包含头像上传"

Claude:
我会帮你创建用户资料编辑功能。让我先检查现有实现。

[MCP: read_file("schema.sql")]
[MCP: search_files({ pattern: "*upload*" })]
[MCP: analyze_component("components/ui/button.tsx")]

分析完成。我将创建：
1. app/(dashboard)/profile/edit/page.tsx
2. components/profile/profile-form.tsx
3. app/api/profile/update/route.ts
4. 更新类型定义

是否继续？
```

### 示例 3: 代码审查

```
You: "审查 components/landing-page/hero.tsx"

Claude:
[MCP: analyze_component]
[Skill: frontend-design]

审查结果：

✅ 优点:
- TypeScript 类型完整
- 组件结构清晰
- 响应式设计良好

⚠️ 改进建议:
1. 图片缺少 alt 属性
2. 可以使用 next/image 优化
3. 添加 loading 状态

🔧 修复代码：
[提供具体建议]
```

## 🛠️ MCP 工具使用

Claude 会自动使用这些工具：

| 工具 | 自动触发场景 |
|------|-------------|
| `read_file` | 当需要查看文件内容时 |
| `list_directory` | 当需要了解目录结构时 |
| `get_project_info` | 当询问项目信息时 |
| `search_files` | 当需要查找文件时 |
| `analyze_component` | 当分析 React 组件时 |

你不需要手动调用，Claude 会智能判断何时使用。

## 💡 最佳实践

### ✅ DO

```
✓ "在 app/(dashboard)/settings 添加密码修改功能，
   使用 Supabase Auth API"

✓ "基于 components/ui/button 样式，
   创建一个加载按钮组件"

✓ "优化 components/landing-page/hero.tsx 的性能，
   使用 next/image 和懒加载"
```

### ❌ DON'T

```
✗ "添加一个功能"（太模糊）

✗ "用 Vue 写"（项目是 React）

✗ "重写整个应用"（范围太大）
```

## 📚 下一步

- 📖 阅读 [Vibe Coding 开发指南](vibe-coding-guide.md)
- 🎯 查看 [推荐 Skills](./.claude/recommended-skills.md)
- 🏗️ 开始构建你的功能！

## 🆘 遇到问题？

### MCP 服务器未启动

```bash
# 检查配置
cat .claude/mcp-config.json

# 检查依赖
npm list @modelcontextprotocol/sdk
```

### Skills 安装失败

```bash
# 更新 Claude Code
claude update

# 重新安装
claude plugin install skill-name --force
```

### Claude 响应慢

1. 使用更具体的问题
2. 一次专注一个任务
3. 提供足够的上下文

## 🎓 学习资源

- [Claude Code 文档](https://docs.anthropic.com/claude-code)
- [MCP 协议](https://modelcontextprotocol.io)
- [Skills Marketplace](https://skillsmp.com)

---

**准备好了吗？启动 Claude Code 开始你的 Vibe Coding 之旅！** 🚀

```bash
claude
```
