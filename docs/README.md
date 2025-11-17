# Hikari 文档中心

欢迎来到 Hikari 项目文档！

## 📚 文档导航

### 🚀 开始使用

- **[Vibe Coding 开发指南](vibe-coding-guide.md)** - 使用 Claude Code + MCP + Skills 进行开发的完整指南

### 🔧 配置

- **MCP 服务器**: `.claude/mcp-config.json` - 自动配置，无需手动设置
- **推荐 Skills**: `.claude/recommended-skills.md` - 精选的全栈开发技能

### 💡 快速开始

#### 1. 启动 Claude Code

```bash
# 在项目根目录
claude

# Claude 会自动加载 MCP 服务器
```

#### 2. 安装推荐 Skills

```bash
# 核心技能（5个）
claude plugin install frontend-design
claude plugin install react-modernization
claude plugin install nodejs-backend-patterns
claude plugin install database-migration
claude plugin install github-actions-templates

# 或使用快速安装脚本
chmod +x .claude/install-skills.sh
./.claude/install-skills.sh
```

#### 3. 开始开发

```
You: "分析一下这个项目的结构"

Claude: [自动使用 MCP 获取项目信息]
- 读取 package.json
- 分析目录结构
- 识别技术栈
- 提供项目概览
```

---

## 🎯 核心功能

### MCP 工具

自动可用的工具：

| 工具 | 功能 |
|------|------|
| `read_file` | 读取项目文件 |
| `list_directory` | 列出目录内容 |
| `get_project_info` | 获取项目信息 |
| `search_files` | 搜索文件 |
| `analyze_component` | 分析 React 组件 |

### 推荐 Skills

| Skill | 用途 | 优先级 |
|-------|------|--------|
| frontend-design | UI 设计 | ⭐⭐⭐⭐⭐ |
| react-modernization | React 升级 | ⭐⭐⭐⭐ |
| nodejs-backend-patterns | 后端模式 | ⭐⭐⭐⭐⭐ |
| database-migration | 数据库迁移 | ⭐⭐⭐⭐⭐ |
| github-actions-templates | CI/CD | ⭐⭐⭐⭐ |

---

## 📖 详细文档

### [Vibe Coding 开发指南](vibe-coding-guide.md)

完整的开发工作流指南，包括：

- MCP 服务器配置
- Skills 安装和使用
- 开发最佳实践
- 示例对话
- 常见问题

### [推荐 Skills](./.claude/recommended-skills.md)

精选的 Claude Skills，包括：

- 核心技能（必装）
- 高级技能（推荐）
- 特定场景技能
- 快速安装脚本

---

## 🛠️ 技术栈

Hikari 使用现代化的全栈技术栈：

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **UI**: Shadcn/ui + Tailwind CSS
- **API**: tRPC
- **数据库**: Supabase PostgreSQL
- **认证**: Supabase Auth
- **支付**: Stripe
- **部署**: Vercel

---

## 💬 示例对话

### 创建新功能

```
You: "添加一个用户通知中心"

Claude:
1. 分析现有用户表结构 [MCP: read_file]
2. 设计 notifications 表 [Skill: database-migration]
3. 创建 tRPC 路由 [Skill: nodejs-backend-patterns]
4. 实现 UI 组件 [Skill: frontend-design]
5. 添加实时订阅 [Supabase Realtime]
```

### 代码审查

```
You: "审查 components/landing-page/hero.tsx"

Claude:
[MCP: analyze_component]
[Skill: frontend-design]

审查结果：
✅ 类型安全
⚠️ 图片缺少 alt
⚠️ 性能可优化
💡 建议使用 next/image
```

### Bug 修复

```
You: "修复登录后重定向问题"

Claude:
[MCP: search_files "redirect"]
[MCP: read_file "middleware.ts"]
[Skill: debugging-strategies]

发现问题：middleware 缺少路径匹配
提供修复方案...
```

---

## 🎓 学习资源

### 官方文档

- [Claude Code](https://docs.anthropic.com/claude-code)
- [MCP 协议](https://modelcontextprotocol.io)
- [Skills Marketplace](https://skillsmp.com)

### Hikari 相关

- [项目 README](../README.md)
- [Vibe Coding 指南](vibe-coding-guide.md)
- [Skills 推荐](./.claude/recommended-skills.md)

---

## 🤝 贡献

欢迎贡献文档改进！

1. Fork 项目
2. 创建分支
3. 提交更改
4. 发起 PR

---

## 📝 更新日志

- **2025-01-18**: 初始文档创建
  - MCP 服务器配置
  - Skills 推荐列表
  - Vibe Coding 指南

---

**Happy Coding! 🚀**
