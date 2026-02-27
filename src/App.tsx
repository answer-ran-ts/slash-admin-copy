import { ConfigProvider } from "antd";
import type React from "react";
import { MotionLazy } from "./components/animate/motion-lazy";
const App: React.FC<{ children: React.ReactNode }> = ({ children }) => (
	<ConfigProvider
		theme={{
			token: {
				// Seed Token，影响范围大
				colorPrimary: "#00b96b",
				borderRadius: 2,
				// 派生变量，影响范围小
				colorBgContainer: "#ffffff",
			},
		}}
	>
		<MotionLazy>{children}</MotionLazy>
	</ConfigProvider>
);

export default App;
