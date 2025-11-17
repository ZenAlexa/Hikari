# Hikari Skills 已安装清单

从 [SkillsMP Marketplace](https://skillsmp.com) 安装的高质量全栈开发 Skills。

## ✅ 已安装的 Skills

### 🎨 前端开发

#### 1. frontend-design.md
**来源**: Anthropic 官方 (42,512 ⭐)
**用途**: 创建高质量、独特的前端界面设计
**核心特性**:
- 避免通用 AI 美学
- 字体选择策略
- 布局和视觉层次
- 动效和交互设计

**适用场景**:
- Landing page 设计
- Dashboard 界面
- 组件库开发

---

#### 2. react-patterns.md
**来源**: wshobson
**用途**: 现代 JavaScript/React 开发模式
**核心特性**:
- ES6+ 特性
- React Hooks 最佳实践
- 函数式编程
- 性能优化

**适用场景**:
- React 组件开发
- 代码重构
- 性能优化

---

### ⚙️ 后端开发

#### 3. nodejs-backend-patterns.md
**来源**: wshobson (20,776 ⭐)
**用途**: 构建生产级 Node.js 后端服务
**核心特性**:
- Express/Fastify 框架
- 分层架构
- JWT 认证
- 数据库集成
- 错误处理

**适用场景**:
- tRPC 路由开发
- API 设计
- 认证系统
- 中间件开发

---

#### 4. api-design-patterns.md
**来源**: wshobson
**用途**: RESTful 和 GraphQL API 设计模式
**核心特性**:
- REST 最佳实践
- GraphQL schema 设计
- API 版本控制
- 文档生成

**适用场景**:
- API 架构设计
- tRPC 路由优化
- API 文档

---

### 🏗️ 架构设计

#### 5. architecture-patterns.md
**来源**: wshobson (20,776 ⭐)
**用途**: Clean Architecture、六边形架构、DDD
**核心特性**:
- 依赖注入
- 领域驱动设计
- 微服务架构
- CQRS 模式

**适用场景**:
- 大型功能设计
- 代码重构
- 系统架构规划

---

### 🔧 DevOps

#### 6. devops.md
**来源**: aj-geddes
**用途**: CI/CD、Docker、Kubernetes
**核心特性**:
- GitHub Actions
- Docker 容器化
- Kubernetes 部署
- 监控和日志

**适用场景**:
- 自动化部署
- 容器化应用
- 生产环境配置

---

### 🛠️ 优化

#### 7. nextjs-optimization.md
**来源**: wshobson
**用途**: Next.js 性能优化
**核心特性**:
- 图片优化
- 代码分割
- ISR/SSR 策略
- Bundle 优化

**适用场景**:
- 性能调优
- 首屏加载优化
- SEO 优化

---

### 📚 项目专属

#### 8. hikari-dev.md
**来源**: 本地创建
**用途**: Hikari 项目开发规范
**核心特性**:
- 项目结构规范
- 代码风格指南
- 安全规范
- 常见任务流程

---

#### 9. code-review.md
**来源**: 本地创建
**用途**: Hikari 代码审查清单
**核心特性**:
- TypeScript 类型检查
- React 最佳实践
- 安全性审查
- 性能检查

---

## 🎯 使用方式

这些 Skills 会自动被 Claude Code 识别并根据上下文激活。

### 示例 1: 创建前端界面

```
You: "设计一个独特的定价页面"

Claude: [自动激活 frontend-design.md]
我会创建一个独特的定价界面，避免通用设计：
1. 选择有特色的字体
2. 设计独特的布局
3. 添加视觉层次
...
```

### 示例 2: 后端开发

```
You: "创建一个用户认证系统"

Claude: [自动激活 nodejs-backend-patterns.md + hikari-dev.md]
根据 Node.js 最佳实践和 Hikari 规范：
1. 使用 tRPC protectedProcedure
2. JWT 认证流程
3. 错误处理
4. RLS 策略
...
```

### 示例 3: 架构设计

```
You: "设计一个通知系统"

Claude: [自动激活 architecture-patterns.md]
我会使用 Clean Architecture 设计：
1. 领域层（通知实体）
2. 应用层（用例）
3. 基础设施层（数据库、推送）
...
```

## 📦 安装更多 Skills

访问 [SkillsMP.com](https://skillsmp.com) 浏览 11,000+ Skills。

### 推荐安装

```bash
# 数据库相关
curl -s [github-url]/database-patterns/SKILL.md -o .claude/skills/database-patterns.md

# 测试相关
curl -s [github-url]/test-driven-development/SKILL.md -o .claude/skills/tdd.md

# 安全相关
curl -s [github-url]/security-patterns/SKILL.md -o .claude/skills/security.md
```

## 🔄 更新 Skills

```bash
# 重新下载特定 Skill
curl -s [github-url]/SKILL.md -o .claude/skills/skill-name.md

# 查看更新
git diff .claude/skills/
```

## 📊 Skills 统计

- **已安装**: 9 个
- **来源**: SkillsMP + 本地定制
- **总大小**: ~80 KB
- **覆盖领域**: 前端、后端、架构、DevOps

## 🎓 学习资源

- [SkillsMP Marketplace](https://skillsmp.com)
- [Claude Skills 文档](https://docs.anthropic.com/claude-code)
- [Awesome Claude Skills](https://github.com/travisvn/awesome-claude-skills)

---

**Skills 会让我更专业、更懂全栈开发最佳实践！** 🚀
