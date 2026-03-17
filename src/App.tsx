import { ConfigProvider } from "antd";
import type React from "react";
import { MotionLazy } from "./components/animate/motion-lazy";

if (import.meta.env.DEV) {
	import("react-scan").then(({ scan }) => {
		scan({
			enabled: false,
			showToolbar: true,
			log: false,
			animationSpeed: "fast",
		});
	});
}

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
