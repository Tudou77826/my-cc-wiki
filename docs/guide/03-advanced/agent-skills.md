---
title: Agent Skills
description: 使用可执行代码包扩展 Claude Code 的能力
---

# Agent Skills

Skills 是 Claude Code 的可执行能力包。与 MCP 服务器不同，Skills 不需要独立的进程，而是通过绑定代码和资源文件来扩展 Claude 的能力——更轻量、更直接、更易于部署。

---

## Skills 是什么

### 核心概念

**Skill 是可执行的代码包**：

```
Skill 目录包含：
├── SKILL.md          # 主配置和指令
├── scripts/          # 可执行脚本（Python、Shell 等）
├── templates/        # 模板文件（HTML、Markdown 等）
└── examples/         # 示例数据或输出
```

调用 Skill 时，Claude：
1. 读取 `SKILL.md` 中的指令
2. 执行绑定的脚本（如需要）
3. 动态注入命令输出到上下文
4. 生成可视化结果（HTML、图表等）

### 为什么需要 Skills

**没有 Skills 时**：
```bash
User> 分析这个项目的依赖关系
Claude> 我需要手动检查 package.json、查看导入语句...
# 每次都要重复这个过程
```

**有 Skills 后**：
```bash
User> /analyze-deps
# Skill 自动：
# 1. 执行 scripts/analyze.py
# 2. 解析依赖图
# 3. 生成可视化 HTML
# 4. 在浏览器中打开结果
```

### 实际例子

**代码库可视化 Skill**（官方示例）：
```bash
User> /visualize-codebase
# Skill 执行 scripts/visualize.py：
# - 扫描项目文件结构
# - 统计文件类型和大小
# - 生成交互式 HTML 树状图
# - 自动在浏览器中打开
```

**PR 总结 Skill**：
```bash
User> /pr-summary 123
# Skill 使用动态注入：
# - !`gh pr diff 123` → 获取 diff
# - !`gh pr view 123 --comments` → 获取讨论
# - 生成结构化总结
```

### Skills vs MCP 服务器

| 特性 | Skills | MCP 服务器 |
|------|--------|-----------|
| **架构** | 静态文件 + 脚本 | 独立服务进程 |
| **通信** | 工具调用响应 | stdio/HTTP/SSE |
| **部署** | 复制文件即可 | 需配置和启动 |
| **上下文占用** | 按需加载 | 持久占用 |
| **适合场景** | 项目特定工作流 | 外部工具集成 |
| **开发成本** | 低（写脚本） | 中（需服务器） |

**何时选择 Skills**：
- 项目特定的自动化工作流
- 需要绑定代码和资源
- 团队共享的可复用逻辑
- 快速原型和实验

**何时选择 MCP**：
- 连接外部 API（数据库、云服务）
- 需要长期运行的持久服务
- 多个项目共享的工具集成

---

## 工作原理

### Skill 目录结构

完整的项目级 Skill 示例：

```
.claude/skills/
├── codebase-viz/                # 代码库可视化
│   ├── SKILL.md                 # 主配置
│   ├── scripts/
│   │   ├── visualize.py         # Python 可视化脚本
│   │   └── stats.sh             # Shell 统计脚本
│   └── templates/
│       └── tree.html            # HTML 模板
│
├── pr-summary/                  # PR 总结
│   ├── SKILL.md
│   ├── scripts/
│   │   └── format.py            # 格式化输出
│   └── examples/
│       └── sample-summary.md    # 示例输出
│
└── test-generator/              # 测试生成
    ├── SKILL.md
    ├── scripts/
    │   ├── parser.py            # 代码解析
    │   └── generator.py         # 测试生成
    └── templates/
        └── test.ts.j2           # Jinja2 模板
```

### 动态上下文注入

使用 `!`command`` 语法在 Skill 加载时执行命令：

```markdown
---
name: pr-summary
description: 总结 Pull Request 的改动
context: fork
allowed-tools: Bash(gh *)
---

## PR 信息
- **Diff**:
  !\`gh pr diff $ARGUMENTS\`

- **评论**:
  !\`gh pr view $ARGUMENTS --comments\`

- **改动的文件**:
  !\`gh pr diff $ARGUMENTS --name-only\`

## 你的任务
基于以上信息生成结构化的 PR 总结。
```

**执行流程**：
1. 用户调用 `/pr-summary 123`
2. Claude 读取 `SKILL.md`
3. 遇到 `!`gh pr diff 123`` → 立即执行
4. 命令输出注入到上下文
5. Claude 基于注入的内容生成总结

### 可执行脚本示例

**Python 脚本生成可视化**：

`scripts/visualize.py`:
```python
#!/usr/bin/env python3
"""生成代码库的交互式可视化"""
import json
import sys
import webbrowser
from pathlib import Path
from collections import Counter

IGNORE = {'.git', 'node_modules', '__pycache__', 'dist'}

def scan(path: Path, stats: dict) -> dict:
    """递归扫描目录结构"""
    result = {"name": path.name, "children": [], "size": 0}

    for item in path.iterdir():
        if item.name in IGNORE:
            continue

        if item.is_dir():
            result["children"].append(scan(item, stats))
        else:
            result["children"].append({
                "name": item.name,
                "size": item.stat().st_size
            })
            stats["files"] += 1
            stats["extensions"][item.suffix] += 1

    return result

def generate_html(data: dict, stats: dict, output: Path) -> None:
    """生成交互式 HTML"""
    html = f'''<!DOCTYPE html>
<html>
<head>
    <title>Codebase Visualization</title>
    <script src="https://d3js.org/d3.v7.min.js"></script>
</head>
<body>
    <div id="tree"></div>
    <script>
        const data = {json.dumps(data)};
        // D3 可视化代码...
    </script>
</body>
</html>'''
    output.write_text(html)

if __name__ == '__main__':
    target = Path(sys.argv[1] if len(sys.argv) > 1 else '.').resolve()
    stats = {"files": 0, "extensions": Counter()}
    data = scan(target, stats)

    out = Path('codebase-viz.html')
    generate_html(data, stats, out)

    print(f'Generated: {out.absolute()}')
    webbrowser.open(f'file://{out.absolute()}')
```

`SKILL.md`:
```markdown
---
name: visualize
description: 生成代码库的交互式可视化
---

运行可视化脚本：

```bash
python scripts/visualize.py $ARGUMENTS
```

这将生成 `codebase-viz.html` 并在浏览器中打开。
```

### 运行时调用机制

**工具调用模式**：

1. **用户触发**：`/skill-name arguments`
2. **工具响应**：Skill 工具返回：
   ```json
   {
     "SKILL.md": "...内容...",
     "basePath": "/path/to/skill/directory"
   }
   ```
3. **上下文注入**：`!`command`` 被执行并注入
4. **执行**：Claude 根据 SKILL.md 中的指令操作

**字符串替换**：
- `$ARGUMENTS` → 完整参数字符串
- `$ARGUMENTS[0]` 或 `$0` → 第一个参数
- `$ARGUMENTS[N]` 或 `$N` → 第 N 个参数
- `${CLAUDE_SESSION_ID}` → 当前会话 ID

---

## 能做什么

### 1. 数据分析和可视化

**依赖分析器**：

`scripts/analyze_deps.py`:
```python
#!/usr/bin/env python3
import json
import ast
from pathlib import Path
from collections import defaultdict

def analyze_imports(file_path: Path) -> list:
    """解析 Python 文件的导入"""
    imports = []
    tree = ast.parse(file_path.read_text())

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                imports.append(alias.name.split('.')[0])
        elif isinstance(node, ast.ImportFrom):
            if node.module:
                imports.append(node.module.split('.')[0])

    return imports

def build_dep_graph(project_root: Path) -> dict:
    """构建依赖图"""
    graph = defaultdict(set)

    for py_file in project_root.rglob('*.py'):
        if 'test' in py_file.parts or '__pycache__' in py_file.parts:
            continue

        module = py_file.relative_to(project_root).with_suffix('')
        imports = analyze_imports(py_file)

        for imp in imports:
            graph[str(module)].add(imp)

    return dict(graph)

if __name__ == '__main__':
    import sys
    root = Path(sys.argv[1])
    graph = build_dep_graph(root)
    print(json.dumps(graph, indent=2))
```

`SKILL.md`:
```markdown
---
name: analyze-deps
description: 分析项目的导入依赖关系
---

## 依赖分析

执行依赖分析：

```bash
python scripts/analyze_deps.py .
```

**分析结果**：
!\`python scripts/analyze_deps.py .\`

基于以上结果：
1. 识别核心依赖
2. 找出循环依赖
3. 建议优化方案
```

### 2. 自动化工作流

**发布流程**：

`scripts/release.sh`:
```bash
#!/bin/bash
set -e

VERSION=$1
if [ -z "$VERSION" ]; then
    echo "Usage: $0 <version>"
    exit 1
fi

echo "🔄 Running tests..."
npm test

echo "📦 Building..."
npm run build

echo "🏷️  Tagging version $VERSION..."
git tag -a "v$VERSION" -m "Release version $VERSION"

echo "⏫ Pushing to GitHub..."
git push origin main --tags

echo "✅ Release $VERSION complete!"
```

`SKILL.md`:
```markdown
---
name: release
description: 自动化发布流程
disable-model-invocation: true
---

执行发布流程：

```bash
bash scripts/release.sh $ARGUMENTS
```

这会：
1. 运行测试套件
2. 构建项目
3. 创建 Git tag
4. 推送到远程仓库
```

### 3. 代码生成

**测试生成器**：

`scripts/generate_test.py`:
```python
#!/usr/bin/env python3
import sys
import ast
from pathlib import Path

def extract_functions(file_path: Path) -> list:
    """提取函数签名"""
    tree = ast.parse(file_path.read_text())
    functions = []

    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef):
            args = [arg.arg for arg in node.args.args]
            functions.append({
                "name": node.name,
                "args": args,
                "lineno": node.lineno
            })

    return functions

def generate_test(function: dict) -> str:
    """生成测试代码"""
    args_str = ", ".join(function['args'])
    return f'''
def test_{function['name']}():
    """Test {function['name']} function"""
    # Arrange
    # TODO: Set up test data

    # Act
    result = {function['name']}({args_str})

    # Assert
    # TODO: Add assertions
    assert result is not None
'''

if __name__ == '__main__':
    file_path = Path(sys.argv[1])
    functions = extract_functions(file_path)

    for func in functions:
        print(generate_test(func))
```

`SKILL.md`:
```markdown
---
name: gen-test
description: 为源文件生成测试模板
argument-hint: <source-file>
---

为 `$ARGUMENTS` 生成测试：

```bash
python scripts/generate_test.py $ARGUMENTS
```

**输出**：
!\`python scripts/generate_test.py $ARGUMENTS\`

将以上代码复制到对应的测试文件中。
```

### 4. 报告生成

**性能分析报告**：

`scripts/profile.py`:
```python
#!/usr/bin/env python3
import cProfile
import pstats
from io import StringIO
import sys

def profile_code(code_path: str):
    """分析代码性能"""
    profiler = cProfile.Profile()
    profiler.enable()

    # 执行目标代码
    with open(code_path) as f:
        code = compile(f.read(), code_path, 'exec')
        exec(code)

    profiler.disable()

    # 生成报告
    s = StringIO()
    stats = pstats.Stats(profiler, stream=s)
    stats.strip_dirs()
    stats.sort_stats('cumulative')
    stats.print_stats(20)

    return s.getvalue()

if __name__ == '__main__':
    print(profile_code(sys.argv[1]))
```

`SKILL.md`:
```markdown
---
name: profile
description: 分析 Python 代码的性能瓶颈
---

**性能分析报告**：

!\`python scripts/profile.py $ARGUMENTS\`

基于以上报告：
1. 识别最耗时的函数
2. 找出可优化的热点
3. 提供改进建议
```

---

## 创建和管理

### 存储位置

| 位置 | 路径 | 适用范围 |
|------|------|----------|
| **Enterprise** | 托管设置 | 全组织共享 |
| **Personal** | `~/.claude/skills/<name>/` | 所有项目 |
| **Project** | `.claude/skills/<name>/` | 当前项目 |

**优先级**：Enterprise > Personal > Project

### 快速创建

**方法 1：手动创建完整 Skill**

```bash
# 创建目录结构
mkdir -p .claude/skills/my-skill/{scripts,templates,examples}

# 创建 SKILL.md
cat > .claude/skills/my-skill/SKILL.md << 'EOF'
---
name: my-skill
description: 我的自定义能力
---

执行脚本：
!\`python scripts/process.py $ARGUMENTS\`
EOF

# 创建可执行脚本
cat > .claude/skills/my-skill/scripts/process.py << 'EOF'
#!/usr/bin/env python3
print("Processing: $ARGUMENTS")
EOF

chmod +x .claude/skills/my-skill/scripts/process.py
```

**方法 2：让 Claude 创建**

```bash
User> 帮我创建一个 Skill：分析 TypeScript 类型错误
# Claude 会创建：
# - SKILL.md
# - scripts/analyze.ts
# - templates/report.html
```

### 查看可用 Skills

```bash
User> /skills
# 列出所有已安装的 Skills
```

或在对话中：
```bash
User> 有哪些可用的 Skills？
```

---

## 实用技巧

### 1. 控制调用方式

**仅手动调用**（适合有副作用的操作）：
```markdown
---
disable-model-invocation: true
---
```

**仅自动调用**（适合参考知识）：
```markdown
---
user-invocable: false
---
```

### 2. 限制工具权限

**只读模式**：
```markdown
---
allowed-tools: Read, Grep, Glob
---
```

**仅特定命令**：
```markdown
---
allowed-tools: Bash(git *), Bash(npm test)
---
```

### 3. 使用子代理

**在独立代理中运行**（隔离上下文）：
```markdown
---
context: fork
agent: Explore
---
```

### 4. 参数处理

**单个参数**：
```markdown
分析 $ARGUMENTS
```

**多个参数**：
```markdown
迁移 $0 从 $1 到 $2
```

**参数提示**：
```markdown
---
argument-hint: <source-file> <output-format>
---
```

### 5. 资源绑定

**引用模板文件**：
```markdown
---
description: 使用 Jinja2 模板生成代码
---

基于 `templates/test.ts.j2` 生成测试：
!\`python scripts/generate.py --template templates/test.ts.j2 $ARGUMENTS\`
```

**引用示例数据**：
```markdown
参考示例输出 `examples/sample.md`：
!\`cat examples/sample.md\`

按照相同格式生成新内容。
```

### 6. 错误处理

**脚本中添加错误处理**：
```python
#!/usr/bin/env python3
import sys
from pathlib import Path

def main():
    if len(sys.argv) < 2:
        print("Error: Missing argument", file=sys.stderr)
        sys.exit(1)

    file_path = Path(sys.argv[1])
    if not file_path.exists():
        print(f"Error: File not found: {file_path}", file=sys.stderr)
        sys.exit(1)

    # 处理逻辑...

if __name__ == '__main__':
    main()
```

---

## 常见问题

### Q: Skill 不触发？

检查：
1. `description` 是否包含用户常说的关键词
2. 尝试直接调用 `/skill-name`
3. 重新表达请求以匹配描述

### Q: 动态注入失败？

1. 确保命令在 `!` `` 内
2. 检查命令权限（`allowed-tools`）
3. 验证命令在 Shell 中可执行

### Q: 脚本无法执行？

```bash
# 检查权限
ls -la scripts/

# 添加执行权限
chmod +x scripts/*.py scripts/*.sh

# 确认 Shebang
head -1 scripts/*.py
```

### Q: 如何调试 Skill？

添加调试输出：
```markdown
---
name: debug-skill
description: 调试用 Skill
---

## 调试信息
- **参数**: $ARGUMENTS
- **会话 ID**: ${CLAUDE_SESSION_ID}
- **工作目录**: !\`pwd\`

## 命令输出
!\`echo "Test output"\`
```

### Q: Claude 看不到我的 Skill？

Skill 数量太多时可能超出字符预算（默认 16,000 字符）。

解决：
```bash
# 检查上下文
User> /context

# 调整预算（环境变量）
export SLASH_COMMAND_TOOL_CHAR_BUDGET=32000
```

### Q: Skill 和 MCP 如何选择？

**选择 Skill**：
- 项目特定的工作流
- 需要绑定代码和资源
- 快速原型和实验
- 团队内部共享

**选择 MCP**：
- 连接外部 API
- 需要持久服务
- 跨项目的通用工具
- 复杂的状态管理

---

## 总结

### Skills 的核心价值

- **可执行包**：绑定脚本和资源，不只是提示词
- **动态注入**：`!`command`` 实时获取数据
- **可视化输出**：生成 HTML、图表并在浏览器中展示
- **轻量架构**：无需服务器，复制文件即可部署
- **按需加载**：调用时才占用上下文

### 快速上手

1. **创建目录**：`.claude/skills/my-skill/`
2. **编写配置**：`SKILL.md`
3. **添加脚本**：`scripts/` 目录中的可执行文件
4. **绑定资源**：`templates/` 和 `examples/`
5. **开始使用**：`/skill-name` 或让 Claude 自动调用

### 最佳实践

- ✅ 可执行脚本添加 Shebang (`#!/usr/bin/env python3`)
- ✅ 使用动态注入获取实时数据
- ✅ 在脚本中处理错误和边界情况
- ✅ 复杂逻辑放在脚本中，SKILL.md 保持简洁
- ✅ 使用 `allowed-tools` 限制权限
- ✅ 项目级 Skill 提交到版本控制
- ✅ 定期 review 和更新 Skills

---

**下一步：[权限管理](/guide/03-advanced/permissions)**

**Sources:**
- [Extend Claude with skills - Claude Code Official Documentation](https://code.claude.com/docs/en/skills)
- [Inside Claude Code Skills: Structure, prompts, invocation](https://mikhail.io/2025/10/claude-code-skills/)
- [Claude Skills 学习笔记](https://blog.frognew.com/2025/12/claude-skills-learning-notes.html)
- [Ultimate guide to extending Claude Code with skills](https://gist.github.com/alirezarezvani/a0f6e0a984d4a4adc4842bbe124c5935)
