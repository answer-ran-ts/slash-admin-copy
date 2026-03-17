import { useCallback, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Layout, Menu, theme } from "antd";

const { Header, Sider, Content } = Layout;

const HOOK_ITEMS = [
	"useActionState",
	"useContext",
	"useRef",
	"useState",
	"useCallback",
	"useId",
	"useTransition",
	"useSyncExternalStore",
] as const;

const DEMO_ITEMS = ["labubu"] as const;
type HookKey = (typeof HOOK_ITEMS)[number];

const MENU_ITEMS = [
	{
		key: "hooks",
		icon: <UserOutlined />,
		label: "hooks",
		children: HOOK_ITEMS.map((key) => ({
			key,
			icon: <UserOutlined />,
			label: key,
		})),
	},
	{
		key: "demo",
		icon: <UserOutlined />,
		label: "demo",
		children: DEMO_ITEMS.map((key) => ({
			key,
			icon: <UserOutlined />,
			label: key,
		})),
	},
];

const KEY_SET = new Set<string>([...HOOK_ITEMS, ...DEMO_ITEMS]);
const DEFAULT_KEY: HookKey = "useActionState";
const SimpleLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [collapsed, setCollapsed] = useState(false);
	const { pathname } = useLocation();
	const navigate = useNavigate();
	const {
		token: { colorBgContainer, borderRadiusLG },
	} = theme.useToken();

	const currentKey = pathname.slice(1);
	const selectedKey = KEY_SET.has(currentKey) ? currentKey : DEFAULT_KEY;

	const handleMenuClick = useCallback(
		({ key }: { key: string }) => {
			if (KEY_SET.has(key)) navigate(`/${key}`);
		},
		[navigate],
	);

	const toggleCollapsed = useCallback(() => setCollapsed((c) => !c), []);

	return (
		<Layout style={{ height: "100%" }}>
			<Sider
				trigger={null}
				collapsible
				collapsed={collapsed}
				style={{ height: "100vh", position: "sticky", top: 0, left: 0, overflow: "auto" }}
			>
				<div className="demo-logo-vertical" />
				<Menu
					theme="dark"
					mode="inline"
					selectedKeys={[selectedKey]}
					defaultOpenKeys={["hooks"]}
					onClick={handleMenuClick}
					items={MENU_ITEMS}
				/>
			</Sider>
			<Layout style={{ height: "100%", overflow: "auto" }}>
				<Header
					style={{
						position: "fixed",
						top: 0,
						zIndex: 1000,
						width: "100%",
						height: 64,
						padding: 0,
						background: "transparent",
						backgroundImage: "radial-gradient(transparent 1px, #ffffff 1px)",
						backgroundSize: "4px 4px",
						backdropFilter: "saturate(50%) blur(4px)",
						WebkitBackdropFilter: "saturate(50%) blur(4px)",
					}}
				>
					<Button
						type="text"
						icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
						onClick={toggleCollapsed}
						style={{ fontSize: "16px", width: 64, height: 64 }}
					/>
				</Header>
				<Content
					style={{
						margin: 16,
						marginTop: 80,
						padding: 16,
						minHeight: 280,
						background: colorBgContainer,
						borderRadius: borderRadiusLG,
					}}
				>
					{children}
				</Content>
			</Layout>
		</Layout>
	);
};

export default SimpleLayout;
