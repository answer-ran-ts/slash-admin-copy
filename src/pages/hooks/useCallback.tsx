import React, { useState, useCallback, useMemo, useRef, memo } from "react";

// ==================== 模拟大数据 ====================
const generateData = () => {
	return Array.from({ length: 1000 }, (_, i) => ({
		id: i,
		name: `Item ${i}`,
		category: ["Electronics", "Clothing", "Food", "Books"][i % 4],
		price: Math.floor(Math.random() * 1000),
	}));
};

const DATA = generateData();

// ==================== 子组件：列表项 ====================
// 使用 React.memo 包裹，只有当 props 变化时才重新渲染
const ListItem = memo(
	({
		item,
		onSelect,
		isSelected,
	}: {
		item: (typeof DATA)[number];
		onSelect: (id: number) => void;
		isSelected: boolean;
	}) => {
		// 记录渲染次数
		const renderCount = React.useRef(0);
		renderCount.current++;

		return (
			<div
				onClick={() => onSelect(item.id)}
				style={{
					padding: "12px",
					margin: "4px 0",
					borderRadius: "8px",
					background: isSelected ? "#3b82f6" : "#f3f4f6",
					color: isSelected ? "white" : "#1f2937",
					cursor: "pointer",
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					transition: "all 0.2s",
					border: "1px solid #e5e7eb",
				}}
			>
				<div>
					<div style={{ fontWeight: 600 }}>{item.name}</div>
					<div style={{ fontSize: "0.875rem", opacity: 0.8 }}>
						{item.category} · ${item.price}
					</div>
				</div>
				<div style={{ fontSize: "0.75rem", color: isSelected ? "#bfdbfe" : "#6b7280" }}>
					渲染: {renderCount.current}次
				</div>
			</div>
		);
	},
);

// ==================== 子组件：统计面板 ====================
const StatsPanel = memo(({ data, onClear }: { data: (typeof DATA)[number][]; onClear: () => void }) => {
	const renderCount = useRef(0);
	renderCount.current++;

	const avgPrice = useMemo(() => {
		return data.reduce((sum: number, item: (typeof DATA)[number]) => sum + item.price, 0) / data.length;
	}, [data]);

	return (
		<div
			style={{
				padding: "16px",
				background: "#f0fdf4",
				borderRadius: "8px",
				marginBottom: "16px",
				border: "1px solid #86efac",
			}}
		>
			<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
				<div>
					<h3 style={{ margin: "0 0 8px 0", color: "#166534" }}>统计面板</h3>
					<p style={{ margin: 0, color: "#15803d" }}>
						显示 {data.length} 项 · 平均价格: ${avgPrice.toFixed(2)}
					</p>
				</div>
				<button
					type="button"
					onClick={onClear}
					style={{
						padding: "8px 16px",
						background: "#dc2626",
						color: "white",
						border: "none",
						borderRadius: "6px",
						cursor: "pointer",
						fontWeight: 500,
					}}
				>
					清空选择
				</button>
			</div>
			<div style={{ fontSize: "0.75rem", color: "#6b7280", marginTop: "8px" }}>
				StatsPanel 渲染次数: {renderCount.current}
			</div>
		</div>
	);
});

// ==================== 主组件 ====================
export default function UseCallbackDemo() {
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedIds, setSelectedIds] = useState(new Set());
	const [useOptimization, setUseOptimization] = useState(true);

	// 🔴 场景 1: 不使用 useCallback - 每次渲染都创建新函数
	const handleSelectBad = (id: number) => {
		setSelectedIds((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};

	// 🟢 场景 2: 使用 useCallback - 缓存函数引用
	const handleSelectGood = useCallback((id: number) => {
		setSelectedIds((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	}, []); // 空依赖数组，函数引用永不改变

	// 🔴 场景 3: 不使用 useCallback 的清除函数
	const handleClearBad = () => {
		setSelectedIds(new Set());
	};

	// 🟢 场景 4: 使用 useCallback 的清除函数
	const handleClearGood = useCallback(() => {
		setSelectedIds(new Set());
	}, []);

	// 根据是否优化选择对应的函数
	const handleSelect = useOptimization ? handleSelectGood : handleSelectBad;
	const handleClear = useOptimization ? handleClearGood : handleClearBad;

	// 过滤数据
	const filteredData = useMemo(() => {
		return DATA.filter(
			(item) =>
				item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
				item.category.toLowerCase().includes(searchTerm.toLowerCase()),
		);
	}, [searchTerm]);

	// 选中的项目
	const selectedItems = useMemo(() => {
		return DATA.filter((item) => selectedIds.has(item.id));
	}, [selectedIds]);

	return (
		<div style={{ maxWidth: "800px", margin: "0 auto", fontFamily: "system-ui" }}>
			<h1 style={{ marginBottom: "8px" }}>useCallback 性能对比 Demo</h1>
			<p style={{ color: "#6b7280", marginBottom: "24px" }}>
				观察列表项的"渲染次数"变化。输入搜索关键词时，注意右侧数字是否增加。
			</p>

			{/* 控制面板 */}
			<div
				style={{
					padding: "16px",
					background: "#eff6ff",
					borderRadius: "8px",
					marginBottom: "24px",
					border: "1px solid #bfdbfe",
				}}
			>
				<label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
					<input
						type="checkbox"
						checked={useOptimization}
						onChange={(e) => setUseOptimization(e.target.checked)}
						style={{ width: "20px", height: "20px" }}
					/>
					<div>
						<div style={{ fontWeight: 600, color: "#1e40af" }}>
							{useOptimization ? "✅ 启用 useCallback 优化" : "❌ 禁用 useCallback 优化"}
						</div>
						<div style={{ fontSize: "0.875rem", color: "#3b82f6" }}>
							{useOptimization ? "函数引用稳定，子组件不会不必要的重渲染" : "每次渲染创建新函数，导致所有子组件重渲染"}
						</div>
					</div>
				</label>
			</div>

			{/* 搜索框 */}
			<div style={{ marginBottom: "16px" }}>
				<input
					type="text"
					placeholder="搜索商品名称或分类..."
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					style={{
						width: "100%",
						padding: "12px 16px",
						fontSize: "16px",
						borderRadius: "8px",
						border: "1px solid #d1d5db",
						boxSizing: "border-box",
					}}
				/>
			</div>

			{/* 统计面板 - 接收 onClear 回调 */}
			<StatsPanel data={selectedItems} onClear={handleClear} />

			{/* 列表 */}
			<div
				style={{
					maxHeight: "400px",
					overflow: "auto",
					border: "1px solid #e5e7eb",
					borderRadius: "8px",
					padding: "8px",
					background: "#fafafa",
				}}
			>
				{filteredData.length === 0 ? (
					<div style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>没有找到匹配的项目</div>
				) : (
					filteredData.map((item) => (
						<ListItem key={item.id} item={item} onSelect={handleSelect} isSelected={selectedIds.has(item.id)} />
					))
				)}
				{filteredData.length > 50 && (
					<div style={{ textAlign: "center", padding: "12px", color: "#6b7280", fontSize: "0.875rem" }}>
						还有 {filteredData.length - 50} 项未显示...
					</div>
				)}
			</div>

			{/* 说明 */}
			<div
				style={{
					marginTop: "24px",
					padding: "16px",
					background: "#fef3c7",
					borderRadius: "8px",
					fontSize: "0.875rem",
				}}
			>
				<strong>💡 观察要点：</strong>
				<ul style={{ margin: "8px 0", paddingLeft: "20px" }}>
					<li>禁用优化时，在搜索框输入文字，所有列表项的"渲染次数"都会增加</li>
					<li>启用优化时，只有新匹配的项目会渲染，已渲染的项目保持次数不变</li>
					<li>StatsPanel 的渲染次数在优化模式下更稳定</li>
				</ul>
			</div>
		</div>
	);
}
