import { createRoot } from "react-dom/client";
import type React from "react";

interface Props {
	message: string;
	content: string;
	children: React.ReactNode;
	onClose: () => void;
}

export default function Message(props: Props): React.ReactNode {
	console.log(props, 11);

	return (
		<>
			<div>{props.message}</div>
			<div>{props.children}</div>
			<div>{props.content}</div>
			<div onClick={props.onClose}>关闭</div>
		</>
	);
}

window.onshow = (): void => {
	const msgContainer = document.createElement("div");
	msgContainer.className = "message-container";
	document.body.appendChild(msgContainer);

	const root = createRoot(msgContainer);
	const remove = () => {
		root.unmount();
		msgContainer.remove();
	};
	root.render(
		<Message
			message="Message1212"
			content="Content1212"
			onClose={() => {
				remove();
			}}
		>
			<div>是啊大师大师</div>
			<div>是啊大师大师</div>
		</Message>,
	);

	setTimeout(() => {
		remove();
	}, 3000);
};

// 声明扩容
declare global {
	interface Window {
		onshow: () => void;
	}
}
