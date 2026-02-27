import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import App from "./App.tsx";
import ErrorBoundary from "./routes/components/error-boundary";

import "./global.css";
import "./components/message/index.tsx";
import { routesSection } from "./routes/sections";
const router = createBrowserRouter([
	{
		Component: () => (
			<App>
				<Outlet />
			</App>
		),
		errorElement: <ErrorBoundary />,
		children: [...routesSection],
	},
]);

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root element not found");
createRoot(rootEl).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>,
);
