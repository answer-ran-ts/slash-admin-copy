---
name: react-patterns
description: 本项目使用的 React 19 + TypeScript 编码模式参考。当用户询问 React Hook 用法、React 19 新特性、组件编写规范或遇到类型错误时使用。
---

# React 19 编码模式

## 本项目技术栈

| 技术         | 版本 | 说明                                           |
| ------------ | ---- | ---------------------------------------------- |
| React        | 19   | 使用新 Hook：`useActionState`、`useOptimistic` |
| React Router | 7    | Data Router API，`createBrowserRouter`         |
| Ant Design   | 6    | UI 组件库，使用 `ConfigProvider` 管理主题      |
| TailwindCSS  | 4    | 工具类 CSS，通过 Vite 插件引入                 |
| TypeScript   | 5.9  | 严格模式全开                                   |

## React 19 关键 Hook 模式

### useActionState — 表单异步操作

```tsx
const [state, formAction, isPending] = useActionState(
  async (prev: State, formData: FormData): Promise<State> => {
    const res = await api.submit(formData);
    return { success: true, data: res };
  },
  { success: false, data: null }
);
```

### useTransition — 非紧急更新

```tsx
const [isPending, startTransition] = useTransition();
startTransition(() => {
  setHeavyState(newValue);
});
```

### useId — 稳定唯一 ID（SSR 安全）

```tsx
const id = useId(); // 生成如 ":r0:" 的稳定 ID
```

## 组件规范

```tsx
// ✅ 正确
import type { FC } from "react";

interface Props {
  title: string;
  count?: number;
}

const MyComponent: FC<Props> = ({ title, count = 0 }) => {
  return (
    <div>
      {title}: {count}
    </div>
  );
};

export default MyComponent;
```

- 接口用 `interface`，不用 `type`（除联合类型）
- Props 可选参数给默认值
- 事件处理器命名：`handleXxx`

## 路由跳转

```tsx
import { useNavigate, NavLink } from "react-router";
const navigate = useNavigate();
navigate("/path");
```

## Ant Design + Tailwind 混用

```tsx
// Ant Design 负责复杂交互组件，Tailwind 负责布局和间距
<div className="flex flex-col gap-4 p-6">
  <Button type="primary" className="w-full">
    提交
  </Button>
  <Input className="rounded-lg" />
</div>
```

## 常见 TypeScript 问题

| 场景                   | 解决方式                                              |
| ---------------------- | ----------------------------------------------------- |
| Canvas ctx 可能为 null | `canvas.getContext("2d") as CanvasRenderingContext2D` |
| 嵌套函数中变量收窄失效 | 在外部用 `const` 重新赋值，或使用非空断言 `!`         |
| 事件类型               | `React.ChangeEvent<HTMLInputElement>`                 |
| 异步 action 参数类型   | 显式声明 `(prev: S, data: FormData): Promise<S>`      |
