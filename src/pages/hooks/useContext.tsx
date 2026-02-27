// useContext读取和订阅组件中的context

import { createContext, use, useState } from "react";
import { Button } from "antd";

interface Category {
	id: number;
	name: string;
	type: string;
}

const ThemeContext = createContext<"light" | "dark" | null>(null);
const CategoryContext = createContext<Category | null>(null);
const Panel = () => {
	const theme = use(ThemeContext);
	const category = use(CategoryContext);
	// 不同主题的样式处理
	const style = theme === "light" ? "bg-gray-100 text-gray-900" : "bg-gray-900 text-gray-100";
	return (
		<div className={`mb-[4px] p-4 ${style}`}>
			<p>当前主题: {theme}</p>
			<p>当前分类: {category?.name}</p>
		</div>
	);
};

export default function UseContextDemo() {
	const [theme, setTheme] = useState<"light" | "dark">("light");
	const [category, setCategory] = useState<Category | null>({
		id: 1,
		name: "Category 1",
		type: "type 1",
	});
	return (
		<ThemeContext value={theme}>
			<CategoryContext value={category}>
				<div className="mb-4">
					<Panel />
					<Button type="primary" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
						切换主题
					</Button>
					{/* id + 1 */}
					<Button
						type="primary"
						onClick={() => {
							setCategory((prev) =>
								prev
									? {
											id: prev.id + 1,
											name: `Category ${prev.id + 1}`,
											type: `type ${prev.id + 1}`,
										}
									: null,
							);
						}}
					>
						切换分类
					</Button>
				</div>
			</CategoryContext>
		</ThemeContext>
	);
}
