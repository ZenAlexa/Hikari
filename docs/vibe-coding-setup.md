# AI Integration Guide - Hikari

完整的 AI 集成指南：Claude Skills + MCP + 全局记忆系统

## 📋 目录

1. [功能概览](#功能概览)
2. [架构设计](#架构设计)
3. [快速开始](#快速开始)
4. [配置指南](#配置指南)
5. [使用指南](#使用指南)
6. [Vibe Coding 工作流](#vibe-coding-工作流)
7. [API 参考](#api-参考)
8. [故障排查](#故障排查)

---

## 功能概览

Hikari 集成了三大核心 AI 功能模块：

### 🤖 Claude Skills
- **代码生成** - 基于自然语言描述生成代码
- **代码审查** - 分析代码并提供改进建议
- **代码重构** - 优化现有代码结构
- **测试生成** - 自动生成测试用例
- **文档生成** - 从代码生成文档
- **Bug 修复** - 分析并修复代码问题
- **API 设计** - 设计 RESTful 或 tRPC API
- **数据库设计** - 设计数据库模式和关系

### 🧠 全局记忆系统
- **语义搜索** - 使用向量嵌入进行智能搜索
- **自动记忆** - 自动保存重要对话内容
- **重要性评分** - 1-10 分的重要性评级
- **上下文注入** - 自动将相关记忆注入对话
- **手动管理** - 添加、搜索、删除记忆

### 🔌 MCP (Model Context Protocol)
- **代码库访问** - 读取项目文件和结构
- **数据库查询** - 访问数据库模式信息
- **项目分析** - 分析项目依赖和配置
- **组件分析** - 分析 React 组件结构
- **实时同步** - 保持项目上下文最新

---

## 架构设计

```
┌─────────────────────────────────────────────────────────────┐
│                    前端 (Next.js 14)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Chat UI      │  │ Memory UI    │  │ Skills UI    │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                  │                  │              │
│         └──────────────────┼──────────────────┘              │
│                            │                                 │
│                   ┌────────▼─────────┐                       │
│                   │   tRPC Client    │                       │
│                   └────────┬─────────┘                       │
└────────────────────────────┼───────────────────────────────┘
                             │
┌────────────────────────────▼───────────────────────────────┐
│                   后端 (tRPC API)                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              AI Router (tRPC)                        │  │
│  │  • chat()      • streamChat()    • runSkill()       │  │
│  │  • getMemory() • saveMemory()    • searchMemory()   │  │
│  └──────┬───────────────────┬───────────────┬───────────┘  │
│         │                   │               │               │
│    ┌────▼────┐      ┌──────▼──────┐  ┌────▼─────┐         │
│    │ Claude  │      │   Memory    │  │   MCP    │         │
│    │   API   │      │  Service    │  │ Server   │         │
│    └─────────┘      └──────┬──────┘  └──────────┘         │
└───────────────────────────┼─────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│               Supabase PostgreSQL + pgvector                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ conversations│  │   memories   │  │ skill_runs   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## 快速开始

### 1. 安装依赖

所有必要的依赖已经安装：

```json
{
  "@anthropic-ai/sdk": "^0.69.0",
  "@modelcontextprotocol/sdk": "^1.22.0",
  "ai": "^5.0.93",
  "openai": "^6.9.0",
  "zod-to-json-schema": "^3.24.6"
}
```

### 2. 配置环境变量

在 `.env.local` 文件中添加：

```bash
# AI Configuration
ANTHROPIC_API_KEY=your_anthropic_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

# Supabase (已有)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### 获取 API 密钥：

**Anthropic Claude API:**
1. 访问 [https://console.anthropic.com/](https://console.anthropic.com/)
2. 注册账号并登录
3. 进入 "API Keys" 页面
4. 创建新的 API 密钥

**OpenAI API (用于嵌入):**
1. 访问 [https://platform.openai.com/](https://platform.openai.com/)
2. 登录或注册账号
3. 进入 "API Keys" 页面
4. 创建新的 API 密钥

### 3. 运行数据库迁移

```bash
# 启动 Supabase 本地实例
pnpm supabase:start

# 应用 AI 迁移
pnpm supabase:reset
```

这将创建所有必要的表：
- `conversations` - 对话记录
- `messages` - 消息记录
- `memories` - 记忆存储（带向量嵌入）
- `skills` - 技能定义
- `skill_executions` - 技能执行记录
- `mcp_resources` - MCP 资源缓存

### 4. 启动开发服务器

```bash
pnpm dev
```

访问 `http://localhost:3000/ai` 开始使用 AI 功能！

---

## 配置指南

### 更新 env.mjs

确保 AI 环境变量被验证。编辑 `env.mjs`：

```typescript
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    // ... 现有配置
    ANTHROPIC_API_KEY: z.string().optional(),
    OPENAI_API_KEY: z.string().optional(),
  },
  client: {
    // ... 现有配置
  },
  runtimeEnv: {
    // ... 现有配置
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  },
});
```

### 配置 Claude 模型

在 `utils/ai/claude.ts` 中可以修改模型：

```typescript
export const CLAUDE_MODEL = 'claude-3-5-sonnet-20241022'; // 最新模型
export const CLAUDE_MAX_TOKENS = 4096; // 最大输出 token
```

可用模型：
- `claude-3-5-sonnet-20241022` - 最新、最强大 (推荐)
- `claude-3-opus-20240229` - 最智能
- `claude-3-sonnet-20240229` - 平衡性能
- `claude-3-haiku-20240307` - 最快速

### 配置嵌入模型

在 `utils/ai/embeddings.ts` 中修改：

```typescript
export const EMBEDDING_MODEL = 'text-embedding-3-small'; // 更快、更便宜
// 或
export const EMBEDDING_MODEL = 'text-embedding-3-large'; // 更准确
```

---

## 使用指南

### 💬 聊天功能

#### 基本用法

```typescript
import { trpc } from '@/trpc/react';

function ChatComponent() {
  const chatMutation = trpc.ai.chat.useMutation();

  const sendMessage = async (message: string) => {
    const response = await chatMutation.mutateAsync({
      message,
      use_memory: true, // 启用记忆
      max_tokens: 2048,
    });

    console.log(response.message);
  };

  return <button onClick={() => sendMessage('Hello!')}>Send</button>;
}
```

#### 流式响应

```typescript
const streamSubscription = trpc.ai.streamChat.useSubscription(
  {
    message: 'Generate a React component',
    use_memory: true,
  },
  {
    onData: (chunk) => {
      if (chunk.type === 'text') {
        // 处理文本流
        console.log(chunk.content);
      }
    },
  }
);
```

### 🧠 记忆管理

#### 创建记忆

```typescript
const createMemoryMutation = trpc.ai.createMemory.useMutation();

await createMemoryMutation.mutateAsync({
  content: 'User prefers TypeScript over JavaScript',
  importance: 8,
  source: 'manual',
  metadata: { category: 'preference' },
});
```

#### 搜索记忆

```typescript
const { data: memories } = trpc.ai.searchMemories.useQuery({
  query: 'TypeScript preferences',
  match_threshold: 0.7, // 70% 相似度
  match_count: 10,
});

memories.forEach((memory) => {
  console.log(`${memory.content} (${memory.similarity * 100}% match)`);
});
```

#### 自动记忆

系统会自动保存重要对话：
- 内容长度 > 50 字符
- 包含代码块
- 包含问题
- 包含关键词（important, critical, remember 等）

### ⚡ Skills 执行

#### 列出可用技能

```typescript
const { data: skills } = trpc.ai.listSkills.useQuery();

skills.forEach((skill) => {
  console.log(`${skill.name}: ${skill.description}`);
});
```

#### 执行技能

```typescript
const executeSkillMutation = trpc.ai.executeSkill.useMutation();

const result = await executeSkillMutation.mutateAsync({
  skill_name: 'code_generation',
  input: {
    description: 'Create a user authentication component',
    language: 'typescript',
    framework: 'nextjs',
  },
});

console.log(result.output);
```

#### 查看执行历史

```typescript
const { data: executions } = trpc.ai.getSkillExecutions.useQuery({
  limit: 20,
  skill_name: 'code_generation', // 可选过滤
});

executions.forEach((exec) => {
  console.log(`${exec.skills.name}: ${exec.status} (${exec.execution_time_ms}ms)`);
});
```

### 🔌 MCP 服务器

#### 启动 MCP 服务器

```bash
# 在项目根目录
node utils/mcp/server.ts
```

#### 使用 MCP 工具

MCP 服务器提供以下工具：

1. **read_file** - 读取项目文件
```json
{
  "path": "components/ui/button.tsx"
}
```

2. **list_files** - 列出目录文件
```json
{
  "path": "app/api",
  "pattern": "*.ts"
}
```

3. **get_database_schema** - 获取数据库模式
```json
{
  "table": "users"
}
```

4. **get_project_structure** - 获取项目结构
```json
{
  "depth": 3
}
```

5. **analyze_component** - 分析 React 组件
```json
{
  "componentPath": "components/ai/chat-interface.tsx"
}
```

---

## Vibe Coding 工作流

### 什么是 Vibe Coding？

Vibe Coding 是一种新型开发模式，通过自然语言与 AI 协作完成编程任务。

### 核心原则

1. **对话式开发** - 用自然语言描述需求
2. **迭代优化** - 持续改进和重构
3. **上下文感知** - AI 理解项目结构和历史
4. **技能组合** - 组合多个 AI 技能完成复杂任务

### 典型工作流

#### 1. 功能开发

```
You: "我需要添加一个用户头像上传功能，支持拖拽和预览"

AI:
1. 分析现有的文件上传实现
2. 查看用户表结构
3. 生成组件代码
4. 生成 API 路由
5. 生成测试用例
```

#### 2. Bug 修复

```
You: "用户登录后重定向不正确"

AI:
1. 分析认证流程
2. 检查中间件配置
3. 查看重定向逻辑
4. 识别问题并修复
5. 建议添加测试
```

#### 3. 代码重构

```
You: "优化这个组件的性能，减少重渲染"

AI:
1. 分析组件依赖
2. 识别性能瓶颈
3. 应用 React.memo
4. 优化 useEffect
5. 添加性能测试
```

### 最佳实践

#### ✅ 推荐做法

1. **明确描述需求**
   ```
   ❌ "添加一个按钮"
   ✅ "在导航栏右侧添加一个主题切换按钮，使用现有的 mode-toggle 组件"
   ```

2. **提供上下文**
   ```
   "在 dashboard/settings 页面添加密码修改功能，
    使用 Supabase Auth API，
    参考现有的 update-avatar 实现"
   ```

3. **利用记忆系统**
   ```
   "使用我之前提到的设计模式实现这个功能"
   (AI 会自动检索相关记忆)
   ```

4. **迭代优化**
   ```
   "生成初版代码" → "添加错误处理" → "优化性能" → "添加测试"
   ```

#### ❌ 避免做法

1. **过于模糊的描述**
   ```
   "做一个功能" ❌
   ```

2. **忽略项目规范**
   ```
   "用 JavaScript 写" (项目是 TypeScript) ❌
   ```

3. **不提供反馈**
   ```
   如果生成的代码不符合预期，要说明问题 ✓
   ```

### 快捷技能命令

创建自定义快捷命令加速工作流：

```typescript
// config/vibe-coding-shortcuts.ts
export const shortcuts = {
  '/gen': 'code_generation',
  '/review': 'code_review',
  '/refactor': 'code_refactor',
  '/test': 'test_generation',
  '/docs': 'documentation',
  '/fix': 'bug_fix',
};
```

---

## API 参考

### tRPC Endpoints

#### Conversations

```typescript
// 创建对话
ai.createConversation({ title: string, type?: 'chat' | 'vibe_coding' })

// 获取对话列表
ai.getConversations({ limit: number, offset: number })

// 获取单个对话（含消息）
ai.getConversation({ id: string })

// 删除对话
ai.deleteConversation({ id: string })
```

#### Chat

```typescript
// 发送消息
ai.chat({
  conversation_id?: string,
  message: string,
  use_memory: boolean,
  max_tokens: number,
})

// 流式聊天
ai.streamChat({ ...同上 })
```

#### Memory

```typescript
// 创建记忆
ai.createMemory({
  content: string,
  importance: number, // 1-10
  source?: string,
  metadata?: Record<string, any>,
})

// 搜索记忆
ai.searchMemories({
  query: string,
  match_threshold: number, // 0-1
  match_count: number,
})

// 获取最近记忆
ai.getRecentMemories({ limit: number })

// 删除记忆
ai.deleteMemory({ id: string })
```

#### Skills

```typescript
// 列出技能
ai.listSkills()

// 执行技能
ai.executeSkill({
  skill_name: string,
  input: Record<string, any>,
  conversation_id?: string,
})

// 获取执行历史
ai.getSkillExecutions({
  limit: number,
  skill_name?: string,
})
```

### 数据库表结构

#### conversations
```sql
- id: uuid (PK)
- user_id: uuid (FK → auth.users)
- title: text
- type: conversation_type (enum)
- metadata: jsonb
- created_at: timestamp
- updated_at: timestamp
```

#### messages
```sql
- id: uuid (PK)
- conversation_id: uuid (FK)
- role: message_role (enum)
- content: text
- metadata: jsonb
- created_at: timestamp
```

#### memories
```sql
- id: uuid (PK)
- user_id: uuid (FK)
- content: text
- embedding: vector(1536)
- metadata: jsonb
- source: text
- importance: integer (1-10)
- created_at: timestamp
- updated_at: timestamp
```

#### skills
```sql
- id: uuid (PK)
- name: text (unique)
- description: text
- category: text
- parameters: jsonb
- is_active: boolean
- created_at: timestamp
- updated_at: timestamp
```

#### skill_executions
```sql
- id: uuid (PK)
- user_id: uuid (FK)
- skill_id: uuid (FK)
- conversation_id: uuid (FK, nullable)
- input: jsonb
- output: jsonb
- status: text
- error_message: text
- execution_time_ms: integer
- created_at: timestamp
- completed_at: timestamp
```

---

## 故障排查

### 常见问题

#### 1. API 密钥错误

**症状**: "Claude API error: 401 Unauthorized"

**解决方案**:
```bash
# 检查环境变量
echo $ANTHROPIC_API_KEY

# 重新加载环境变量
source .env.local

# 重启开发服务器
pnpm dev
```

#### 2. 数据库连接错误

**症状**: "Failed to create memory: relation does not exist"

**解决方案**:
```bash
# 重置数据库
pnpm supabase:reset

# 检查迁移状态
pnpm supabase:status
```

#### 3. 向量搜索不工作

**症状**: 搜索记忆返回空结果

**解决方案**:
```bash
# 检查 pgvector 扩展
psql -h localhost -p 54322 -U postgres -d postgres

postgres=# \dx vector
```

#### 4. tRPC 类型错误

**症状**: TypeScript 类型不匹配

**解决方案**:
```bash
# 重新生成数据库类型
pnpm supabase:generate-types

# 重启 TypeScript 服务器
# 在 VSCode: Cmd+Shift+P → "TypeScript: Restart TS Server"
```

### 性能优化

#### 1. 减少嵌入生成成本

```typescript
// 批量生成嵌入
const embeddings = await generateEmbeddings([text1, text2, text3]);

// 缓存常用查询的嵌入
const cachedEmbedding = cache.get(query) || await generateEmbedding(query);
```

#### 2. 限制上下文长度

```typescript
// 截断消息历史
const messages = truncateMessages(allMessages, 100000); // 100k tokens
```

#### 3. 使用更快的模型

```typescript
// 对于简单任务使用 Haiku
export const CLAUDE_MODEL = 'claude-3-haiku-20240307';
```

### 调试技巧

#### 启用详细日志

```typescript
// utils/ai/claude.ts
console.log('Sending to Claude:', { messages, system, tools });
```

#### 查看 SQL 查询

```typescript
// Supabase 客户端开启日志
const supabase = createClient({
  // ... config
  debug: true,
});
```

#### 监控 API 使用

访问控制台：
- Anthropic: [https://console.anthropic.com/usage](https://console.anthropic.com/usage)
- OpenAI: [https://platform.openai.com/usage](https://platform.openai.com/usage)

---

## 下一步

- 📚 查看 [Claude API 文档](https://docs.anthropic.com/claude/reference)
- 🔧 探索 [MCP 协议](https://modelcontextprotocol.io)
- 💡 加入社区讨论 Vibe Coding 最佳实践
- 🚀 构建自定义 Skills 扩展功能

---

**Happy Vibe Coding! 🎉**
