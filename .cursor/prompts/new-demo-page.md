---
description: 在项目中新建一个 Demo 演示页面（Hook 演示或功能演示），自动完成组件创建、路由注册、侧边栏菜单添加。
---

请在本项目中新建一个演示页面，要求如下：

1. **页面名称 / 功能**：{{功能描述，例如：演示 useMemo Hook 的用法}}
2. **页面类型**：
   - Hook 演示 → 放到 `src/pages/hooks/`，路径用 `/useXxx`
   - 功能演示 → 放到 `src/pages/demo/`，路径用 `/xxx`
3. **完成清单**：
   - [ ] 创建页面组件文件，export default function，组件名以 Demo 结尾
   - [ ] 在 `src/routes/sections/main.tsx` 注册路由
   - [ ] 在 `src/layouts/simple/index.tsx` 添加侧边栏菜单项
   - [ ] TypeScript 严格类型，无 linter 报错
4. **代码规范**：使用 Ant Design 组件 + Tailwind 布局，页面内有清晰的注释说明演示要点
