import { Button, ColorPicker, ConfigProvider, Divider, Input, Space, theme } from "antd";
import { useState } from "react";
export function Demo1() {
	const [primary, setPrimary] = useState("#1677ff");

	return (
		<>
			<h1>Demo1</h1>
			<ColorPicker showText value={primary} onChange={(color) => setPrimary(color.toHexString())} />
			<Divider />
			<ConfigProvider theme={{ token: { colorPrimary: primary } }}>
				<Space>
					<Input placeholder="Please Input" />
					<Button type="primary">Primary</Button>
					<Button>Default</Button>
				</Space>
			</ConfigProvider>
		</>
	);
}

export function Demo2() {
	const { token } = theme.useToken();
	console.log(token, 24);
	return (
		<>
			<h1>Demo2</h1>
			<div
				style={{
					backgroundColor: token.colorPrimaryBg,
					padding: token.padding,
					borderRadius: token.borderRadius,
					color: token.colorPrimaryText,
					fontSize: token.fontSize,
				}}
			>
				使用 Design Token
			</div>
		</>
	);
}

export function Demo3() {
	const { darkAlgorithm, defaultAlgorithm, compactAlgorithm } = theme;
	const [primary, setPrimary] = useState("#1677ff");
	const [isDark, setIsDark] = useState(true);

	// 自定义全局样式
	const [customColors, setCustomColors] = useState({
		colorBgBase: isDark ? "#000000" : "#ffffff", // 基础背景色
		colorTextBase: isDark ? "#ffffff" : "#000000", // 基础文本颜色
		colorBgContainer: isDark ? "#1f1f1f" : "#f5f5f5", // 容器背景色
		fontSize: 14, // 字体大小
		borderRadius: 6, // 圆角大小
	});

	// 模拟后台配置的预设颜色
	const presetColors = [
		{ name: "拂晓蓝", color: "#1677ff" },
		{ name: "薄暮", color: "#F5222D" },
		{ name: "火山", color: "#FA541C" },
		{ name: "日暮", color: "#FAAD14" },
		{ name: "明青", color: "#13C2C2" },
		{ name: "极光绿", color: "#52C41A" },
		{ name: "极客蓝", color: "#2F54EB" },
		{ name: "酱紫", color: "#722ED1" },
	];

	// 切换主题模式时更新基础颜色
	const _handleThemeChange = (dark: boolean) => {
		setIsDark(dark);
		setCustomColors({
			...customColors,
			colorBgBase: dark ? "#000000" : "#ffffff",
			colorTextBase: dark ? "#ffffff" : "#000000",
			colorBgContainer: dark ? "#1f1f1f" : "#f5f5f5",
		});
	};

	const themeConfig = {
		algorithm: isDark ? [darkAlgorithm, compactAlgorithm] : [defaultAlgorithm, compactAlgorithm],
		token: {
			colorPrimary: primary,
			...customColors,
		},
	};

	return (
		<>
			<h1>Demo3 - 主题系统</h1>
			<div className="flex justify-center items-center p-4">
				{/* 白天/黑夜主题切换 */}
				<Space size="large" vertical style={{ width: "100%" }}>
					<div>
						<div style={{ marginBottom: 8, fontWeight: 500 }}>主题模式：</div>
						<Space>
							<Button type={isDark ? "default" : "primary"} onClick={() => _handleThemeChange(false)}>
								☀️ 白天模式
							</Button>
							<Button type={isDark ? "primary" : "default"} onClick={() => _handleThemeChange(true)}>
								🌙 黑夜模式
							</Button>
						</Space>
					</div>

					{/* 预设颜色选择 */}
					<div>
						<div style={{ marginBottom: 8, fontWeight: 500 }}>预设主题色：</div>
						<Space wrap>
							{presetColors.map((item) => (
								<Button
									key={item.color}
									style={{
										backgroundColor: item.color,
										borderColor: primary === item.color ? "#000" : item.color,
										color: "#fff",
										borderWidth: primary === item.color ? 2 : 1,
									}}
									onClick={() => setPrimary(item.color)}
								>
									{item.name}
								</Button>
							))}
						</Space>
					</div>

					{/* 自定义颜色选择器 */}
					<div>
						<div style={{ marginBottom: 8, fontWeight: 500 }}>自定义主题色：</div>
						<ColorPicker showText value={primary} onChange={(color) => setPrimary(color.toHexString())} />
					</div>

					{/* 全局颜色定制 */}
					<div>
						<div style={{ marginBottom: 8, fontWeight: 500 }}>全局颜色定制：</div>
						<Space direction="vertical" size="small" style={{ width: "100%" }}>
							<Space align="center">
								<span style={{ width: 120, display: "inline-block" }}>基础背景色：</span>
								<ColorPicker
									showText
									value={customColors.colorBgBase}
									onChange={(color) => setCustomColors({ ...customColors, colorBgBase: color.toHexString() })}
								/>
							</Space>
							<Space align="center">
								<span style={{ width: 120, display: "inline-block" }}>容器背景色：</span>
								<ColorPicker
									showText
									value={customColors.colorBgContainer}
									onChange={(color) => setCustomColors({ ...customColors, colorBgContainer: color.toHexString() })}
								/>
							</Space>
							<Space align="center">
								<span style={{ width: 120, display: "inline-block" }}>文本颜色：</span>
								<ColorPicker
									showText
									value={customColors.colorTextBase}
									onChange={(color) => setCustomColors({ ...customColors, colorTextBase: color.toHexString() })}
								/>
							</Space>
						</Space>
					</div>

					<Divider />
				</Space>
				{/* 组件预览 */}
				<ConfigProvider theme={themeConfig}>
					<div
						style={{
							backgroundColor: customColors.colorBgBase,
							padding: 24,
							borderRadius: customColors.borderRadius,
						}}
					>
						<div style={{ marginBottom: 16, fontWeight: 500, color: customColors.colorTextBase }}>组件预览区域：</div>

						{/* 按钮组 */}
						<div
							style={{
								backgroundColor: customColors.colorBgContainer,
								padding: 16,
								borderRadius: customColors.borderRadius,
								marginBottom: 16,
							}}
						>
							<div style={{ marginBottom: 12, color: customColors.colorTextBase }}>按钮组件：</div>
							<Space wrap size="middle">
								<Button type="primary">Primary</Button>
								<Button>Default</Button>
								<Button type="dashed">Dashed</Button>
								<Button type="text">Text</Button>
								<Button type="link">Link</Button>
								<Button type="primary" danger>
									Danger
								</Button>
								<Button type="primary" disabled>
									Disabled
								</Button>
								<Button type="primary" loading>
									Loading
								</Button>
							</Space>
						</div>

						{/* 输入框 */}
						<div
							style={{
								backgroundColor: customColors.colorBgContainer,
								padding: 16,
								borderRadius: customColors.borderRadius,
								marginBottom: 16,
							}}
						>
							<div style={{ marginBottom: 12, color: customColors.colorTextBase }}>输入组件：</div>
							<Space direction="vertical" style={{ width: "100%" }}>
								<Input placeholder="请输入内容" />
								<Input.TextArea placeholder="多行文本输入" rows={3} />
							</Space>
						</div>

						{/* 文本展示 */}
						<div
							style={{
								backgroundColor: customColors.colorBgContainer,
								padding: 16,
								borderRadius: customColors.borderRadius,
							}}
						>
							<div style={{ marginBottom: 12, color: customColors.colorTextBase }}>文本展示：</div>
							<div style={{ color: customColors.colorTextBase, lineHeight: 1.8 }}>
								<p>这是主文本颜色展示，使用了 colorTextBase 配置。</p>
								<p style={{ opacity: 0.65 }}>这是次要文本颜色，通常用于辅助说明。</p>
								<p style={{ opacity: 0.45 }}>这是禁用文本颜色，用于不可用状态。</p>
							</div>
						</div>
					</div>
				</ConfigProvider>
			</div>
		</>
	);
}
