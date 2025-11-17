# Hikari Vibe Coding 开发指南

本指南介绍如何使用 Claude Code + MCP + Skills 进行高效的全栈开发。

## 目录

- [快速开始](#快速开始)
- [MCP 服务器配置](#mcp-服务器配置)
- [推荐 Skills](#推荐-skills)
- [开发工作流](#开发工作流)
- [最佳实践](#最佳实践)

---

## 快速开始

### 1. 确保 Claude Code 已安装

Claude Code 是 Anthropic 官方的 CLI 工具。

```bash
# 检查是否已安装
claude --version

# 如果未安装，访问
# https://claude.ai/download
```

### 2. MCP 服务器已自动配置

项目包含 MCP 服务器配置，Claude Code 会自动检测：

- **配置文件**: `.claude/mcp-config.json`
- **服务器脚本**: `.claude/mcp-server.js`

MCP 提供的工具：
- `read_file` - 读取项目文件
- `list_directory` - 列出目录内容
- `get_project_info` - 获取项目信息
- `search_files` - 搜索文件
- `analyze_component` - 分析 React 组件

### 3. 使用 Claude Code

```bash
# 在项目根目录启动
claude

# Claude 会自动加载 MCP 服务器，获取项目上下文
```

---

## MCP 服务器配置

### 自动启动

MCP 服务器在 Claude Code 启动时自动运行，无需手动配置。

### 可用工具示例

```typescript
// 读取文件
read_file({ path: "app/page.tsx" })

// 列出目录
list_directory({ path: "components", recursive: true })

// 获取项目信息
get_project_info({})

// 搜索文件
search_files({ pattern: "*.tsx", directory: "app" })

// 分析组件
analyze_component({ path: "components/ui/button.tsx" })
```

### 自定义 MCP 工具

编辑 `.claude/mcp-server.js` 添加自定义工具。

---

## 推荐 Skills

基于 [SkillsMP Marketplace](https://skillsmp.com) 的最佳全栈开发技能。

### 🎨 前端开发

#### frontend-design
```bash
# 安装
claude skill install frontend-design

# 用途
创建高质量的前端界面设计
```

#### react-modernization
```bash
claude skill install react-modernization

# 用途
升级 React 应用到最新版本，采用 Hooks
```

### ⚙️ 后端开发

#### nodejs-backend-patterns
```bash
claude skill install nodejs-backend-patterns

# 用途
构建生产级 Node.js 服务
```

#### architecture-patterns
```bash
claude skill install architecture-patterns

# 用途
实现 Clean Architecture 和 DDD
```

### 🗄️ 数据库

#### database-migration
```bash
claude skill install database-migration

# 用途
零停机数据库迁移策略
```

#### sql-optimization-patterns
```bash
claude skill install sql-optimization-patterns

# 用途
SQL 查询优化和索引策略
```

### 🚀 DevOps

#### github-actions-templates
```bash
claude skill install github-actions-templates

# 用途
创建 CI/CD 工作流
```

#### gitops-workflow
```bash
claude skill install gitops-workflow

# 用途
使用 ArgoCD 实现 GitOps
```

### 🛠️ 开发工具

#### error-handling-patterns
```bash
claude skill install error-handling-patterns

# 用途
掌握异常处理模式
```

#### debugging-strategies
```bash
claude skill install debugging-strategies

# 用途
系统化调试和性能分析
```

#### monorepo-management
```bash
claude skill install monorepo-management

# 用途
使用 Turborepo/Nx 管理 monorepo
```

---

## 开发工作流

### 典型流程

#### 1. 需求分析

```
You: "我需要添加一个用户资料编辑功能，
      包含头像上传、表单验证和实时预览"

Claude:
1. 分析现有用户表结构（使用 MCP 读取 schema.sql）
2. 查看现有的文件上传实现（搜索 upload 相关文件）
3. 检查表单组件库（分析 components/ui）
4. 提供实现方案
```

#### 2. 代码生成

```
You: "基于上述分析，生成用户资料编辑组件"

Claude:
1. 创建 app/(dashboard)/profile/edit/page.tsx
2. 创建 components/profile/profile-form.tsx
3. 创建 app/api/profile/update/route.ts
4. 更新相关类型定义
```

#### 3. 代码审查

```
You: "审查刚才生成的代码"

Claude:
✅ 类型安全检查
✅ 性能优化建议
✅ 可访问性改进
✅ 安全性检查（XSS, CSRF）
✅ 最佳实践验证
```

#### 4. 测试和文档

```
You: "生成测试和文档"

Claude:
1. 生成单元测试
2. 生成集成测试
3. 更新 API 文档
4. 添加 JSDoc 注释
```

---

## 最佳实践

### ✅ DO - 推荐做法

#### 1. 明确上下文

```
❌ "添加一个表单"

✅ "在 app/(dashboard)/settings 页面添加密码修改表单，
    使用 react-hook-form + zod 验证，
    调用 Supabase Auth API，
    参考 components/auth/signin-form.tsx 的样式"
```

#### 2. 利用 MCP 工具

```
You: "使用 MCP 分析现有的认证流程"

Claude: [自动调用 MCP 工具]
1. read_file("utils/supabase/server.ts")
2. analyze_component("components/auth/signin-form.tsx")
3. search_files({ pattern: "*auth*" })
```

#### 3. 迭代开发

```
Phase 1: 生成基础代码
Phase 2: 添加错误处理
Phase 3: 性能优化
Phase 4: 添加测试
Phase 5: 文档完善
```

#### 4. 遵循项目规范

```
✅ 使用 TypeScript（项目标准）
✅ 遵循 App Router 结构
✅ 使用 Tailwind CSS（不要写内联样式）
✅ 集成 tRPC（不要直接写 API 路由）
✅ 使用 Shadcn/ui 组件
```

### ❌ DON'T - 避免做法

#### 1. 过于模糊

```
❌ "做一个功能"
❌ "优化代码"
❌ "修复 bug"
```

#### 2. 忽略现有代码

```
❌ "创建一个新的认证系统"（项目已有 Supabase Auth）
❌ "使用 Vue"（项目是 React）
❌ "用 CSS Modules"（项目用 Tailwind）
```

#### 3. 一次性要求过多

```
❌ "重写整个应用"
❌ "添加 20 个新功能"
```

---

## 项目特定指南

### Hikari 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript (严格模式)
- **UI**: Shadcn/ui + Tailwind CSS
- **API**: tRPC (类型安全)
- **数据库**: Supabase PostgreSQL
- **认证**: Supabase Auth
- **支付**: Stripe
- **部署**: Vercel

### 常见任务快捷方式

#### 创建新页面

```
You: "创建一个新的仪表盘页面 /dashboard/analytics"

Claude:
1. 创建 app/(dashboard)/analytics/page.tsx
2. 添加到 config/dashboard.ts 导航
3. 创建相关组件
4. 添加 tRPC 查询
```

#### 添加数据库表

```
You: "添加一个 notifications 表"

Claude:
1. 创建 supabase/migrations/xxx_notifications.sql
2. 定义表结构和 RLS 策略
3. 运行 pnpm supabase:generate-types
4. 创建 tRPC 路由
```

#### 集成第三方服务

```
You: "集成 SendGrid 发送邮件"

Claude:
1. 分析现有的环境变量配置
2. 创建 utils/sendgrid/client.ts
3. 添加环境变量到 env.mjs
4. 创建 email 模板
```

---

## 调试技巧

### 使用 MCP 工具调试

```
You: "用户反馈登录后页面空白"

Claude:
1. analyze_component("app/(auth_forms)/signin/page.tsx")
2. read_file("middleware.ts")
3. search_files({ pattern: "*redirect*" })
4. 分析并定位问题
```

### 查看日志

```
You: "检查最近的 git 提交记录"

Claude: [通过 MCP 访问项目信息]
1. 读取 git 历史
2. 分析最近更改
3. 识别潜在问题
```

---

## Skills 管理

### 查看已安装 Skills

```bash
claude skill list
```

### 更新 Skills

```bash
claude skill update
```

### 卸载 Skills

```bash
claude skill uninstall skill-name
```

---

## 示例对话

### 示例 1: 添加功能

```
You: "添加一个博客文章点赞功能"

Claude:
我会帮你添加博客点赞功能。让我先分析现有的博客结构。

[使用 MCP]
- read_file("app/blog/[slug]/page.tsx")
- analyze_component("components/blog/post-card.tsx")
- read_file("schema.sql")

分析结果：
1. 博客文章存储在 Supabase
2. 使用 tRPC 获取数据
3. 需要添加 likes 表和关联

实现步骤：
1. 数据库迁移（添加 post_likes 表）
2. tRPC 路由（like/unlike）
3. 更新 UI 组件
4. 添加乐观更新

是否继续？
```

### 示例 2: 代码审查

```
You: "审查 components/landing-page/hero.tsx"

Claude:
[使用 MCP analyze_component]

审查结果：

✅ 优点:
- TypeScript 类型完整
- 组件结构清晰
- 使用了语义化 HTML

⚠️ 改进建议:
1. 图片缺少 alt 属性（可访问性）
2. 可以使用 next/image 优化性能
3. 添加 loading 状态
4. 提取魔法数字为常量

🔧 修复示例：
[提供代码建议]
```

### 示例 3: Bug 修复

```
You: "Stripe webhook 一直返回 400"

Claude:
让我检查 Stripe webhook 配置。

[使用 MCP]
- read_file("app/api/webhooks/stripe/route.ts")
- search_files({ pattern: "*stripe*" })
- read_file(".env.example")

发现问题：
1. webhook secret 验证失败
2. 缺少 raw body parser

解决方案：
1. 添加 bodyParser: false 配置
2. 验证 STRIPE_WEBHOOK_SECRET 环境变量
3. 添加错误日志

是否应用修复？
```

---

## 高级技巧

### 组合多个 Skills

```
You: "使用 TDD 开发一个新的 API 端点"

Claude:
[激活 test-driven-development skill]
[激活 nodejs-backend-patterns skill]

1. 先写测试
2. 实现 API 端点
3. 重构代码
4. 运行测试
```

### 自定义工作流

创建 `.claude/workflows/feature-dev.md`:

```markdown
# 功能开发工作流

1. 需求分析（使用 MCP 分析现有代码）
2. 设计方案（使用 architecture-patterns skill）
3. 实现代码（使用相关 skills）
4. 编写测试（使用 TDD skill）
5. 代码审查（使用 code-review skill）
6. 文档更新
```

---

## 资源链接

- [Claude Code 官方文档](https://docs.anthropic.com/claude-code)
- [MCP 协议文档](https://modelcontextprotocol.io)
- [Skills Marketplace](https://skillsmp.com)
- [Hikari 项目文档](../README.md)

---

## 常见问题

### Q: MCP 服务器启动失败？

```bash
# 检查依赖
npm install @modelcontextprotocol/sdk

# 检查配置
cat .claude/mcp-config.json
```

### Q: Skills 安装失败？

```bash
# 更新 Claude Code
claude update

# 重新安装 skill
claude skill install skill-name --force
```

### Q: 如何提高响应速度？

1. 使用更具体的问题
2. 提供足够的上下文
3. 一次专注一个任务
4. 善用 MCP 工具减少往返

---

**Happy Vibe Coding! 🚀**
