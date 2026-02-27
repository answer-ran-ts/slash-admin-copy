// 卡片组件、添加底部点击事件，支持插槽，支持自定义底部内容
import type React from "react";

interface Props {
	title: string;
	content?: React.ReactNode;
	footer?: React.ReactNode;
	children?: React.ReactNode;
}

export default function Card2(props: Props): React.ReactNode {
	const footerNode = props.footer ?? <button type="button">确认</button>;
	// 自定义事件
	const customEvent = new CustomEvent("titleClick", { detail: 14 });
	const onTitleClick = () => {
		// 发射事件给window
		window.dispatchEvent(customEvent);
	};
	return (
		<div className="card">
			<div className="card-header">
				<div className="card-header-title" onClick={onTitleClick}>
					{props.title}
				</div>
			</div>
			<div className="card-content">{props.children ?? props.content}</div>
			<div className="card-footer">{footerNode}</div>
		</div>
	);
}
