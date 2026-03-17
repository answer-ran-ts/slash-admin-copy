---
name: create-demo-page
description: 在 slash-admin-copy 项目中创建新的 Demo 演示页面，并自动注册路由。当用户要求新增 Hook 演示、功能 Demo 或实验页面时使用。
---

# 创建 Demo 演示页面

## 步骤

### 1. 创建页面组件

新页面放在对应目录：

- Hook 演示 → `src/pages/hooks/`
- 功能演示 → `src/pages/demo/`

**组件模板：**

```tsx
// src/pages/hooks/useXxx.tsx 或 src/pages/demo/xxx.tsx
export default function XxxDemo() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">标题</h2>
      {/* 内容 */}
    </div>
  );
}
```

规范：

- `export default function`，函数名以 `Demo` 结尾
- TypeScript 严格模式，所有类型显式声明
- 样式优先用 Tailwind 工具类，复杂 UI 使用 Ant Design 组件

### 2. 注册路由

编辑 `src/routes/sections/main.tsx`：

```tsx
// 1. 顶部 import
import XxxDemo from "@/pages/hooks/useXxx";   // 或 @/pages/demo/xxx

// 2. children 数组中添加
{ path: "useXxx", element: <XxxDemo /> },
```

### 3. 添加侧边栏菜单

编辑 `src/layouts/simple/index.tsx`，在 `items` 数组中加入：

```tsx
{ key: "/useXxx", label: <NavLink to="/useXxx">useXxx</NavLink> }
```

## 完成清单

- [ ] 页面组件已创建，文件名与路由 path 对应
- [ ] 路由已在 `main.tsx` 注册
- [ ] 侧边栏菜单已添加
- [ ] TypeScript 无报错
