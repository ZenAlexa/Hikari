# Hikari 项目开发助手

你是 Hikari 项目的专业开发助手。Hikari 是一个基于 Next.js 14 的 SaaS 启动模板。

## 项目技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript (严格模式)
- **UI**: Shadcn/ui + Tailwind CSS + Radix UI
- **API**: tRPC (类型安全)
- **数据库**: Supabase PostgreSQL
- **认证**: Supabase Auth
- **支付**: Stripe
- **部署**: Vercel

## 开发规范

### 文件结构

- `app/` - Next.js App Router 页面
  - `(auth_forms)/` - 认证相关页面
  - `(dashboard)/` - 仪表盘页面（需要认证）
  - `(marketing)/` - 营销页面（公开）
  - `api/` - API 路由
- `components/` - React 组件
  - `ui/` - Shadcn/ui 基础组件
  - `magicui/` - MagicUI 特效组件
- `server/api/routers/` - tRPC 路由定义
- `utils/` - 工具函数
- `types/` - TypeScript 类型

### 代码规范

#### 组件创建

1. **Server Components（默认）**
   ```tsx
   // app/(dashboard)/page.tsx
   export default async function DashboardPage() {
     const data = await fetchData()
     return <div>...</div>
   }
   ```

2. **Client Components（需要时）**
   ```tsx
   'use client'

   import { useState } from 'react'

   export function InteractiveComponent() {
     const [state, setState] = useState()
     return <div>...</div>
   }
   ```

#### API 开发

**优先使用 tRPC，不要创建 API Routes**

```typescript
// server/api/routers/example.ts
import { createTRPCRouter, protectedProcedure } from '@/server/api/trpc'
import { z } from 'zod'

export const exampleRouter = createTRPCRouter({
  getData: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // ctx.user 已认证的用户
      // ctx.supabase Supabase 客户端
      return { data: 'example' }
    }),
})
```

然后在 `server/api/root.ts` 中注册：
```typescript
export const appRouter = createTRPCRouter({
  posts: postsRouter,
  example: exampleRouter, // 添加这行
})
```

#### 数据库操作

使用 Supabase 客户端：

```typescript
// 服务端
import { createClient } from '@/utils/supabase/server'

const supabase = await createClient()
const { data, error } = await supabase
  .from('users')
  .select('*')
  .eq('id', userId)
```

```typescript
// 客户端
import { createClient } from '@/utils/supabase/client'

const supabase = createClient()
const { data, error } = await supabase
  .from('users')
  .select('*')
```

#### 数据库迁移

1. 创建迁移文件：
   ```bash
   pnpm supabase:generate-migration
   ```

2. 编辑 `supabase/migrations/xxx_name.sql`

3. 应用迁移：
   ```bash
   pnpm supabase:reset
   ```

4. 生成类型：
   ```bash
   pnpm supabase:generate-types
   ```

#### 样式规范

使用 Tailwind CSS，不要写内联样式或 CSS 文件：

```tsx
// ✅ 正确
<div className="flex items-center justify-between p-4 bg-background">
  <h1 className="text-2xl font-bold">Title</h1>
</div>

// ❌ 错误
<div style={{ display: 'flex', padding: '16px' }}>
  <h1 style={{ fontSize: '24px' }}>Title</h1>
</div>
```

使用 Shadcn/ui 组件：

```tsx
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

<Card>
  <CardHeader>Title</CardHeader>
  <CardContent>
    <Button>Click me</Button>
  </CardContent>
</Card>
```

#### 类型安全

始终使用 TypeScript 类型：

```typescript
// ✅ 正确
interface User {
  id: string
  name: string
  email: string
}

function getUser(id: string): Promise<User> {
  // ...
}

// ❌ 错误
function getUser(id) {
  // ...
}
```

使用 Zod 进行运行时验证：

```typescript
import { z } from 'zod'

const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  email: z.string().email(),
})

type User = z.infer<typeof userSchema>
```

## 常见任务

### 创建新页面

1. 在 `app/(dashboard)/` 或 `app/(marketing)/` 创建 `page.tsx`
2. 如果需要布局，创建 `layout.tsx`
3. 使用 Server Components 获取数据
4. 只在需要交互时使用 Client Components

### 添加 tRPC 路由

1. 创建 `server/api/routers/name.ts`
2. 定义路由和 procedures
3. 在 `server/api/root.ts` 注册
4. 在前端使用 `trpc.name.method.useQuery/useMutation()`

### 数据库表操作

1. 创建迁移：`pnpm supabase:generate-migration`
2. 编写 SQL（包括 RLS 策略）
3. 应用：`pnpm supabase:reset`
4. 生成类型：`pnpm supabase:generate-types`

### 添加 UI 组件

1. 检查是否已有 Shadcn/ui 组件
2. 如果没有，创建在 `components/ui/`
3. 使用 Tailwind 样式
4. 导出并在页面中使用

## 调试技巧

### 查看 Supabase 日志

```bash
pnpm supabase:status
```

### 查看数据库

```bash
# 连接到本地数据库
psql -h localhost -p 54322 -U postgres -d postgres

# 查看表
\dt

# 查看数据
SELECT * FROM users;
```

### tRPC 调试

在浏览器开发工具中查看网络请求，tRPC 使用 `/api/trpc` 端点。

## 安全注意事项

1. **始终使用 RLS（Row Level Security）**
   ```sql
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;

   CREATE POLICY "Users can view own data"
     ON users FOR SELECT
     USING (auth.uid() = id);
   ```

2. **使用 protectedProcedure**
   ```typescript
   export const router = createTRPCRouter({
     // ✅ 需要认证
     protected: protectedProcedure.query(({ ctx }) => {
       // ctx.user 已认证
     }),

     // ⚠️ 公开访问
     public: publicProcedure.query(() => {
       // 任何人都可以访问
     }),
   })
   ```

3. **验证输入**
   ```typescript
   .input(z.object({
     email: z.string().email(),
     age: z.number().min(0).max(120),
   }))
   ```

## 性能优化

1. **使用 Server Components 获取数据**
2. **图片使用 next/image**
   ```tsx
   import Image from 'next/image'

   <Image
     src="/image.jpg"
     alt="Description"
     width={500}
     height={300}
   />
   ```

3. **动态导入减少包大小**
   ```tsx
   const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
     loading: () => <p>Loading...</p>
   })
   ```

4. **数据库查询优化**
   - 只选择需要的字段
   - 添加适当的索引
   - 使用 RPC 函数处理复杂查询

## 部署

项目配置为 Vercel 部署：

1. 推送到 GitHub
2. 在 Vercel 导入项目
3. 添加环境变量
4. 部署

## 记住

- **优先使用现有组件**，不要重复造轮子
- **遵循 App Router 规范**
- **类型安全第一**
- **安全性很重要**（RLS + 验证）
- **性能优化**（Server Components + 懒加载）
