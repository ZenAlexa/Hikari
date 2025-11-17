# Hikari 推荐 Claude Skills

基于 [SkillsMP Marketplace](https://skillsmp.com) 精选的全栈开发技能。

## 🎯 核心技能（必装）

### 1. frontend-design
**分类**: 前端设计
**用途**: 创建高质量、生产级的前端界面

```bash
# 安装
/plugin install frontend-design

# 使用场景
- 设计新的 UI 组件
- 优化现有界面
- 实现响应式布局
```

**适用于 Hikari**:
- Landing page 设计
- Dashboard 界面优化
- 组件库扩展

---

### 2. react-modernization
**分类**: 前端升级
**用途**: 升级 React 应用，采用现代化 Hooks 模式

```bash
/plugin install react-modernization

# 使用场景
- 重构类组件为函数组件
- 优化 useState/useEffect
- 实现自定义 Hooks
```

**适用于 Hikari**:
- 组件重构
- 性能优化
- 代码现代化

---

### 3. nodejs-backend-patterns
**分类**: 后端开发
**用途**: 构建生产级 Node.js 服务

```bash
/plugin install nodejs-backend-patterns

# 使用场景
- 设计 API 架构
- 实现中间件
- 错误处理模式
```

**适用于 Hikari**:
- tRPC 路由设计
- Next.js API Routes
- Supabase 集成

---

### 4. database-migration
**分类**: 数据库
**用途**: 零停机数据库迁移策略

```bash
/plugin install database-migration

# 使用场景
- 创建新表
- 修改现有表结构
- 数据迁移
```

**适用于 Hikari**:
- Supabase 迁移
- Schema 更新
- 数据重构

---

### 5. github-actions-templates
**分类**: DevOps
**用途**: 创建 CI/CD 工作流

```bash
/plugin install github-actions-templates

# 使用场景
- 自动化测试
- 自动化部署
- 代码质量检查
```

**适用于 Hikari**:
- 自动化 Supabase 迁移
- 自动部署到 Vercel
- TypeScript 类型检查

---

## 🚀 高级技能（推荐）

### 6. architecture-patterns
**分类**: 架构设计
**用途**: Clean Architecture 和 DDD 实践

```bash
/plugin install architecture-patterns

# 使用场景
- 大型功能设计
- 重构现有代码
- 领域建模
```

---

### 7. error-handling-patterns
**分类**: 错误处理
**用途**: 跨语言异常处理模式

```bash
/plugin install error-handling-patterns

# 使用场景
- API 错误处理
- 前端错误边界
- 日志记录
```

---

### 8. debugging-strategies
**分类**: 调试
**用途**: 系统化调试和性能分析

```bash
/plugin install debugging-strategies

# 使用场景
- 排查生产问题
- 性能瓶颈分析
- 内存泄漏检测
```

---

### 9. test-driven-development
**分类**: 测试
**用途**: TDD 开发模式

```bash
/plugin install test-driven-development

# 使用场景
- 先写测试后写代码
- 重构现有代码
- 提高代码质量
```

---

### 10. sql-optimization-patterns
**分类**: 数据库优化
**用途**: SQL 查询优化和索引策略

```bash
/plugin install sql-optimization-patterns

# 使用场景
- 慢查询优化
- 索引设计
- 查询计划分析
```

---

## 🎨 特定场景技能

### Stripe 集成
```bash
/plugin install payment-integration
```

用于扩展 Stripe 功能：
- 订阅管理
- Webhook 处理
- 发票生成

---

### Supabase 专项
```bash
/plugin install postgresql-patterns
/plugin install realtime-data
```

用于 Supabase 开发：
- RLS 策略设计
- 实时订阅
- 复杂查询

---

### Tailwind CSS
```bash
/plugin install tailwind-design-system
```

用于 UI 开发：
- 组件样式设计
- 响应式布局
- 深色模式实现

---

### Next.js 专项
```bash
/plugin install nextjs-optimization
/plugin install seo-optimization
```

用于 Next.js 优化：
- 性能优化
- SEO 配置
- 图片优化

---

## 📦 快速安装脚本

创建 `.claude/install-skills.sh`:

```bash
#!/bin/bash

echo "安装 Hikari 推荐 Skills..."

# 核心技能
claude plugin install frontend-design
claude plugin install react-modernization
claude plugin install nodejs-backend-patterns
claude plugin install database-migration
claude plugin install github-actions-templates

# 高级技能
claude plugin install architecture-patterns
claude plugin install error-handling-patterns
claude plugin install debugging-strategies
claude plugin install test-driven-development
claude plugin install sql-optimization-patterns

echo "✅ Skills 安装完成！"
```

使用：
```bash
chmod +x .claude/install-skills.sh
./.claude/install-skills.sh
```

---

## 🎯 技能使用建议

### 功能开发流程

```
1. [architecture-patterns] 设计架构
2. [test-driven-development] 编写测试
3. [react-modernization] 实现前端
4. [nodejs-backend-patterns] 实现后端
5. [database-migration] 数据库更改
6. [debugging-strategies] 调试优化
```

### 代码审查流程

```
1. [error-handling-patterns] 检查错误处理
2. [sql-optimization-patterns] 检查数据库查询
3. [frontend-design] 检查 UI 质量
4. [debugging-strategies] 性能分析
```

### Bug 修复流程

```
1. [debugging-strategies] 定位问题
2. [error-handling-patterns] 添加错误处理
3. [test-driven-development] 添加测试
```

---

## 🔍 技能搜索

访问 [SkillsMP.com](https://skillsmp.com) 搜索更多技能：

- 按分类浏览（11,000+ 技能）
- 按热度排序
- 查看官方认证标记
- 阅读使用文档

---

## 💡 自定义技能

创建项目专用技能 `.claude/skills/hikari-patterns.md`:

```markdown
# Hikari 开发模式

## 创建新功能

1. 分析现有代码结构
2. 使用 Shadcn/ui 组件
3. 遵循 App Router 规范
4. 使用 tRPC 不要直接创建 API 路由
5. 添加 TypeScript 类型
6. 实现 RLS 策略

## 组件规范

- 使用 'use client' 仅在必要时
- 优先使用 Server Components
- Tailwind CSS 样式
- 响应式设计
- 深色模式支持

## API 规范

- 使用 tRPC
- Zod 验证
- 错误处理
- 类型安全
```

---

## 📊 技能效果追踪

| 技能 | 使用频率 | 效果评分 | 备注 |
|------|---------|---------|------|
| frontend-design | ⭐⭐⭐⭐⭐ | 9/10 | UI 质量显著提升 |
| react-modernization | ⭐⭐⭐⭐ | 8/10 | 代码更简洁 |
| database-migration | ⭐⭐⭐⭐⭐ | 10/10 | 零停机迁移 |
| debugging-strategies | ⭐⭐⭐ | 7/10 | 调试更系统 |

---

**持续更新中，欢迎贡献推荐！**
