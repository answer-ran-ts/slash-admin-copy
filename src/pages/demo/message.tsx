import type React from "react";
import Card2 from "../../components/card2";
import { useCallback, useEffect, useState } from "react";

export default function MessageDemo(): React.ReactNode {
	const [num, setNumber] = useState(0);
	const onTitleClick = useCallback((event: CustomEvent) => {
		setNumber((prev) => prev + event.detail);
	}, []);

	useEffect(() => {
		window.addEventListener("titleClick", onTitleClick as EventListener);
		return () => {
			window.removeEventListener("titleClick", onTitleClick as EventListener);
		};
	}, [onTitleClick]);
	return (
		<Card2
			title="标题"
			content={num}
			footer={
				<>
					<button type="button">取消</button>
					<button type="button">确认</button>
				</>
			}
		></Card2>
	);
}
