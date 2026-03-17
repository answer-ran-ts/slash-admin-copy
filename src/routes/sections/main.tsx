import SimpleLayout from "@/layouts/simple";
import { Navigate, Outlet } from "react-router";
import UseActionStateDemo from "@/pages/hooks/useActionState";
import UseCallbackDemo from "@/pages/hooks/useCallback";
import UseContextDemo from "@/pages/hooks/useContext";
import UseStateDemo from "@/pages/hooks/useState";
import UseIdDemo from "@/pages/hooks/useId";
import UseRefDemo from "@/pages/hooks/useRef";
import UseTransitionDemo from "@/pages/hooks/useTransiton";
import LabubuDemo from "@/pages/demo/labubu";
import UseSyncExternalStoreDemo from "@/pages/hooks/useSyncExternalStore";
export const mainRoutes = [
	{
		path: "/",
		element: (
			<SimpleLayout>
				<Outlet />
			</SimpleLayout>
		),
		children: [
			{ index: true, element: <Navigate to="/useActionState" replace /> },
			{ path: "useActionState", element: <UseActionStateDemo /> },
			{ path: "useContext", element: <UseContextDemo /> },
			{ path: "useState", element: <UseStateDemo /> },
			{ path: "useCallback", element: <UseCallbackDemo /> },
			{ path: "useId", element: <UseIdDemo /> },
			{ path: "useRef", element: <UseRefDemo /> },
			{ path: "useTransition", element: <UseTransitionDemo /> },
			{ path: "useSyncExternalStore", element: <UseSyncExternalStoreDemo /> },
			{ path: "labubu", element: <LabubuDemo /> },
		],
	},
];
