---
title: 代码执行
description: 在 Claude Code 中运行和测试代码：命令执行、脚本运行、测试框架集成
---

# 代码执行

Claude Code 不仅能读写代码，还能直接执行代码、运行测试、启动服务器——所有这些都通过 Bash 工具完成。

---

## 执行概览

### 执行能力

```
┌─────────────────────────────────────────────────────┐
│              Claude Code 执行能力                    │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ⚡ 命令执行                                        │
│     ├─ 运行任意 shell 命令                          │
│     ├─ 支持所有平台（Linux/macOS/Windows）          │
│     └─ 实时输出反馈                                 │
│                                                     │
│  🧪 测试运行                                        │
│     ├─ 单元测试                                     │
│     ├─ 集成测试                                     │
│     └─ E2E 测试                                     │
│                                                     │
│  🔄 开发服务器                                      │
│     ├─ 启动/重启服务器                              │
│     ├─ 热重载监控                                   │
│     └─ 后台进程管理                                 │
│                                                     │
│  🔧 构建工具                                        │
│     ├─ 编译代码                                     │
│     ├─ 打包应用                                     │
│     └─ 代码检查                                     │
│                                                     │
│  📊 性能分析                                        │
│     ├─ Benchmark 运行                              │
│     ├─ Profiling                                    │
│     └─ 内存分析                                     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## Bash 工具详解

### 基本执行

```bash
# Agent 执行命令
User> "运行项目测试"

# Agent 调用 Bash 工具
Tool: Bash
Command: npm test

Output:
  PASS  src/services/user.service.test.ts
    UserService
      ✓ createUser
      ✓ findByEmail
      ✓ validatePassword

  Test Files: 1 passed, 1 total
  Tests: 3 passed, 3 total
```

### 命令执行策略

```javascript
// 策略 1: 直接执行
// 简单命令，立即执行
Bash: npm test
→ 运行并显示结果

// 策略 2: 条件执行
// 先检查再执行
Bash: command -v node
→ 检查 Node.js 是否安装

Bash: npm install
→ 依赖安装

// 策略 3: 管道执行
// 复杂操作链
Bash: cat src/**/*.ts | wc -l
→ 统计代码行数

// 策略 4: 后台执行
# 长时间运行的服务
Bash: npm run dev &
→ 后台运行开发服务器
```

### 跨平台兼容

Claude Code 会根据操作系统自动调整命令。

```bash
# 同一个任务，不同平台

# macOS/Linux
User> "删除所有构建文件"
→ Bash: rm -rf dist/ build/

# Windows
User> "删除所有构建文件"
→ Bash: Remove-Item -Recurse -Force dist, build
   或: rd /s /q dist build
```

---

## 测试执行

### 单元测试

```bash
User> "为 UserService 编写并运行测试"

# Agent 工作流程
1. 分析代码
   Read: src/services/user.service.ts

2. 编写测试
   Write: src/services/user.service.test.ts
   import { describe, it, expect } from 'vitest'
   import { UserService } from './user.service'

   describe('UserService', () => {
     it('should create a user', async () => {
       // ...
     })
   })

3. 运行测试
   Bash: npm test -- user.service.test.ts

4. 查看结果
   ✓ UserService user.service.test.ts:10
   ✓ should create a user
   Tests: 1 passed, 1 total
```

### 测试框架集成

#### Vitest

```bash
User> "使用 Vitest 运行测试"

# Agent 执行
Bash: npx vitest run

# 监听模式
Bash: npx vitest watch

# 覆盖率报告
Bash: npx vitest run --coverage
```

#### Jest

```bash
User> "运行 Jest 测试"

# Agent 执行
Bash: npx jest

# 监听模式
Bash: npx jest --watch

# 覆盖率
Bash: npx jest --coverage
```

#### pytest (Python)

```bash
User> "运行 Python 测试"

# Agent 执行
Bash: pytest tests/

# 详细输出
Bash: pytest -v

# 特定测试
Bash: pytest tests/test_user.py::test_create_user
```

### 测试驱动开发 (TDD)

```bash
User> "使用 TDD 实现用户验证功能"

# Agent TDD 循环

# 🔴 Red: 先写失败的测试
Write: src/validators/user.validator.test.ts
test("should validate email format", () => {
  expect(validateEmail("invalid")).toBe(false)
})

Bash: npm test
→ ❌ Test failed: validateEmail is not defined

# 🟢 Green: 实现功能
Write: src/validators/user.validator.ts
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

Bash: npm test
→ ✅ Test passed

# ♻️ Refactor: 重构优化
Edit: src/validators/user.validator.ts
→ 添加更完善的验证逻辑
→ 添加边界情况测试

Bash: npm test
→ ✅ All tests passed
```

### 测试失败处理

```bash
User> "修复失败的测试"

# Agent 分析失败
Bash: npm test

Output:
  ✗ UserService should validate email
    Expected: false
    Received: true

# Agent 调试
1. Read: src/services/user.service.test.ts
   → 查看失败的测试

2. Read: src/services/user.service.ts
   → 分析实现逻辑

3. 识别问题
   → 邮箱验证正则表达式有误

4. 修复代码
   Edit: src/services/user.service.ts
   修正正则表达式

5. 重新运行测试
   Bash: npm test
   → ✅ Test passed
```

---

## 开发服务器

### 启动服务器

```bash
User> "启动开发服务器"

# Agent 执行
Bash: npm run dev

Output:
  > vite

  VITE v5.0.0  ready in 250 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 后台运行

```bash
User> "在后台启动服务器"

# Agent 使用后台执行
Bash: npm run dev &
Server PID: 12345

# 稍后可以停止
Bash: kill 12345
```

### 监控日志

```bash
User> "监控服务器日志"

# Agent 执行
Bash: tail -f logs/server.log

# 或者过滤特定日志
Bash: tail -f logs/server.log | grep ERROR
```

### 重启服务器

```bash
User> "重启开发服务器"

# Agent 执行
1. 查找进程
   Bash: ps aux | grep "node.*dev"

2. 停止旧进程
   Bash: kill 12345

3. 重新启动
   Bash: npm run dev &
```

---

## 构建和打包

### 编译代码

```bash
User> "编译 TypeScript"

# Agent 执行
Bash: npx tsc

# 或者使用 watch 模式
Bash: npx tsc --watch
```

### 构建项目

```bash
User> "构建生产版本"

# Agent 执行
Bash: npm run build

Output:
  > vite build

  building for production...
  dist/index.html                  0.46 kB
  dist/assets/index-abc123.css     12.34 kB
  dist/assets/index-def456.js      45.67 kB

✓ built in 2.34s
```

### 打库打包

```bash
User> "打包库"

# Agent 执行
Bash: npm run build:lib

# 生成声明文件
Bash: npx tsc --declaration
```

---

## 代码质量工具

### Linting

```bash
User> "运行代码检查"

# Agent 执行
Bash: npm run lint

Output:
  src/user.service.ts
    15:9  error  Unused variable 'result'  @typescript-eslint/no-unused-vars

  ✗ 1 problem (1 error, 0 warnings)
```

### 自动修复

```bash
User> "自动修复 lint 错误"

# Agent 执行
Bash: npm run lint -- --fix

Output:
  ✓ Fixed 1 problem
```

### 类型检查

```bash
User> "运行类型检查"

# Agent 执行
Bash: npx tsc --noEmit

Output:
  src/user.controller.ts:20:5 - error TS2345:
    Argument of type 'string' is not assignable
    to parameter of type 'number'

# Agent 修复错误
Edit: src/user.controller.ts
```

### 格式化代码

```bash
User> "格式化所有代码"

# Agent 执行
Bash: npx prettier --write .

# 或者检查格式
Bash: npx prettier --check .
```

---

## 性能分析

### Benchmark

```bash
User> "运行性能测试"

# Agent 执行
Bash: npm run benchmark

Output:
  UserService.createUser
    10,000 ops/sec ± 2.34%

  Database.query
    5,000 ops/sec ± 1.23%
```

### Profiling

```bash
User> "分析应用性能"

# Node.js Profiling
Bash: node --prof app.js
Bash: node --prof-process isolate-*.log > profile.txt

# 读取分析结果
Read: profile.txt
```

### 内存分析

```bash
User> "检查内存使用"

# Agent 执行
Bash: node --heap-prof app.js

# 分析 heap dump
Bash: node --heap-prof --heap-snapshot-path=./heap.heapsnapshot app.js
```

---

## 高级执行场景

### 场景 1: 完整的 CI/CD 流程

```bash
User> "模拟 CI/CD 流程"

# Agent 执行完整流程

# 1. 安装依赖
Bash: npm ci

# 2. 类型检查
Bash: npx tsc --noEmit
✓ Type check passed

# 3. Linting
Bash: npm run lint
✓ No lint errors

# 4. 运行测试
Bash: npm test
✓ All tests passed

# 5. 构建项目
Bash: npm run build
✓ Build successful

# 6. E2E 测试
Bash: npm run test:e2e
✓ E2E tests passed

✅ CI/CD pipeline successful
```

### 场景 2: 数据库迁移

```bash
User> "运行数据库迁移"

# Agent 执行

# 1. 检查迁移状态
Bash: npm run migration:status

# 2. 创建迁移文件
Bash: npm run migration:create -- create_users_table
Created: migrations/002_create_users_table.ts

# 3. 运行迁移
Bash: npm run migration:run
✓ Migration 002_create_users_table executed

# 4. 验证迁移
Bash: npm run migration:status
✓ All migrations up to date
```

### 场景 3: Docker 操作

```bash
User> "使用 Docker 构建和运行"

# Agent 执行

# 1. 构建镜像
Bash: docker build -t myapp:latest .

# 2. 运行容器
Bash: docker run -p 3000:3000 myapp:latest

# 3. 查看日志
Bash: docker logs -f container_id

# 4. 停止容器
Bash: docker stop container_id
```

### 场景 4: 多步骤部署

```bash
User> "部署到生产环境"

# Agent 执行部署流程

# 1. 运行测试
Bash: npm test
✓ Tests passed

# 2. 构建
Bash: npm run build
✓ Build complete

# 3. 压缩构建产物
Bash: tar -czf dist.tar.gz dist/

# 4. 上传到服务器
Bash: scp dist.tar.gz user@server:/var/www/

# 5. SSH 到服务器并部署
Bash: ssh user@server "cd /var/www && tar -xzf dist.tar.gz && pm2 restart all"

✅ Deployment successful
```

---

## 命令链和管道

### 管道命令

```bash
User> "统计代码行数"

# Agent 使用管道
Bash: find src -name "*.ts" | xargs wc -l

Output:
  100 src/app.ts
   50 src/main.ts
  ...
  500 total
```

### 条件执行

```bash
User> "如果测试通过则构建"

# Agent 使用条件执行
Bash: npm test && npm run build

# 如果测试通过，则运行构建
# 如果测试失败，则跳过构建
```

### 循环执行

```bash
User> "批量处理文件"

# Agent 使用循环
Bash: for file in src/**/*.ts; do npx prettier --write "$file"; done
```

---

## 后台任务管理

### 后台运行服务

```bash
User> "启动多个后台服务"

# Agent 执行
Bash: npm run dev &
→ [1] 12345

Bash: npm run mock-api &
→ [2] 12346

Bash: npm run redis &
→ [3] 12347

# 查看后台任务
Bash: jobs
[1]   Running                 npm run dev
[2]   Running                 npm run mock-api
[3]-  Running                 npm run redis
```

### 管理后台进程

```bash
# 停止特定任务
Bash: kill %1

# 停止所有后台任务
Bash: kill $(jobs -p)

# 查看进程
Bash: ps aux | grep node
```

---

## 错误处理

### 命令失败处理

```bash
User> "运行构建"

# Agent 执行
Bash: npm run build

# 如果失败
Error: Build failed

# Agent 分析错误
1. Read: build log
   → 识别错误原因

2. 提供解决方案
   → "类型错误：user.service.ts:42

3. 自动修复
   Edit: src/user.service.ts

4. 重新运行
   Bash: npm run build
   → ✅ Build successful
```

### 超时处理

```bash
User> "运行测试（限时）"

# Agent 设置超时
Bash: timeout 60 npm test

# 如果超过 60 秒
→ 自动终止测试
→ 提示测试超时
```

---

## 环境变量管理

### 加载环境变量

```bash
User> "加载开发环境变量并启动"

# Agent 执行
Bash: export NODE_ENV=development && npm run dev

# 或使用 .env 文件
Bash: npm run dev --
# 自动加载 .env.local
```

### 敏感信息处理

```bash
# Agent 不会在日志中显示敏感信息
Bash: export API_KEY="sk-***" && npm start

# 日志中会隐藏密钥
```

---

## 最佳实践

### 1. 幂等性

```bash
# ✅ 可以安全重复运行
Bash: npm ci  # 而不是 npm install
Bash: npm run build -- --force

# ❌ 可能产生副作用
Bash: npm install  # 可能更新依赖
```

### 2. 失败快速

```bash
# ✅ 遇到错误立即停止
Bash: npm run lint && npm test && npm run build

# ❌ 继续执行可能掩盖错误
Bash: npm run lint; npm test; npm run build
```

### 3. 详细日志

```bash
# ✅ 调试时使用详细输出
Bash: npm run build -- --verbose

# ✅ 生产环境使用简洁输出
Bash: npm run build -- --silent
```

### 4. 进度反馈

```bash
# ✅ 提供清晰的反馈
Bash: echo "Installing dependencies..." && npm ci
Bash: echo "Building..." && npm run build
Bash: echo "Done!"
```

---

## 实战示例

### 示例 1: 完整的开发循环

```bash
$ claude "实现用户登录功能"

# Agent 完整工作流

1. ✏️ 编写代码
   Write: src/services/auth.service.ts
   Write: src/controllers/auth.controller.ts

2. 🧪 运行测试
   Bash: npm test
   → ✅ Tests passed

3. 🔍 代码检查
   Bash: npm run lint
   → ✅ No errors

4. 🏗️ 构建
   Bash: npm run build
   → ✅ Build successful

5. 🚀 启动开发服务器
   Bash: npm run dev &
   → Server running on http://localhost:3000

6. 🧪 手动测试
   → Agent 提供测试指南

✅ 功能完成并验证
```

### 示例 2: TDD 完整流程

```bash
$ claude "使用 TDD 开发密码验证器"

# Agent TDD 循环

# 第 1 个测试
🔴 Write: test/password.validator.test.ts
   test("rejects weak passwords", () => {
     expect(validatePassword("123")).toBe(false)
   })

🔴 Bash: npm test
   → ❌ Test failed: validateEmail is not defined

🟢 Write: src/password.validator.ts
   export function validatePassword(pwd: string): boolean {
     return pwd.length >= 8
   }

🟢 Bash: npm test
   → ✅ Test passed

# 第 2 个测试
🔴 Edit: test/password.validator.test.ts
   test("requires special character", () => {
     expect(validatePassword("abcdefgh")).toBe(false)
   })

🔴 Bash: npm test
   → ❌ Test failed

🟢 Edit: src/password.validator.ts
   export function validatePassword(pwd: string): boolean {
     return pwd.length >= 8 && /[!@#$%^&*]/.test(pwd)
   }

🟢 Bash: npm test
   → ✅ All tests passed

♻️ Refactor
   Edit: src/password.validator.ts
   → 提取正则表达式为常量
   → 添加详细错误消息

✓ Bash: npm test
   → ✅ All tests passed
```

### 示例 3: 调试复杂问题

```bash
$ claude "调试内存泄漏问题"

# Agent 调试流程

1. 🔍 复现问题
   Bash: npm run test:memory
   → Memory usage increases over time

2. 📊 生成 heap snapshot
   Bash: node --heap-prof --heap-snapshot-path=./before.heapsnapshot app.js &
   PID: 12345

3. ⏳ 等待并收集数据
   Bash: sleep 60

4. 📊 生成对比 snapshot
   Bash: kill -USR2 12345  # 触发 snapshot

5. 📈 分析结果
   Read: before.heapsnapshot
   → 发现大量未释放的闭包

6. 🔧 修复问题
   Edit: src/cache/CacheManager.ts
   → 添加清理逻辑

7. ✅ 验证修复
   Bash: npm run test:memory
   → Memory usage stable

✅ Memory leak fixed
```

---

## 故障排除

### 问题 1: 命令执行超时

```bash
# 症状
Command execution timed out

# 解决方案
# 增加超时时间
Bash: timeout 300 npm test

# 或使用后台运行
Bash: npm test &
```

### 问题 2: 权限错误

```bash
# 症状
Permission denied

# 解决方案
# 检查文件权限
Bash: ls -la file.sh

# 添加执行权限
Bash: chmod +x file.sh
```

### 问题 3: 命令找不到

```bash
# 症状
command not found: node

# 解决方案
# 检查 PATH
Bash: echo $PATH

# 使用完整路径
Bash: /usr/local/bin/node app.js

# 或安装依赖
Bash: npm install -g <package>
```

---

## 总结

### 代码执行要点

| 能力 | 工具 | 典型用法 |
|------|------|---------|
| **运行命令** | Bash | `npm test`, `npm run build` |
| **启动服务** | Bash (&) | `npm run dev &` |
| **测试** | 各种测试框架 | `jest`, `vitest`, `pytest` |
| **构建** | 构建工具 | `tsc`, `vite build`, `webpack` |
| **调试** | debugger, profiler | `node --inspect` |

### 学习检查点

掌握代码执行后，你应该能够：

- ✅ 运行任意 shell 命令
- ✅ 执行测试并分析结果
- ✅ 管理开发服务器
- ✅ 处理执行错误
- ✅ 使用 TDD 工作流
- ✅ 调试性能问题

---

## 下一步

现在你已经掌握了代码执行，继续学习：

- [会话管理](/guide/02-core/session-management) - 高级会话技巧
- [Agent Skills](/guide/03-advanced/agent-skills) - 创建可重用技能
- [MCP 协议](/guide/03-advanced/mcp-protocol) - 扩展 Claude Code

---

**准备好学习会话管理了吗？让我们继续 →**
