import type React from "react";
import { useState, useMemo } from "react";
// export function HooksDemo(): React.ReactNode {
// 	const [count, setCount] = useState(0);

// 	return (
// 		<div>
// 			<h1>HooksDemo</h1>
// 			<p>Count: {count}</p>
// 			<button type="button" onClick={() => setCount(count + 1)}>
// 				Increment
// 			</button>
// 		</div>
// 	);
// }

// 去除数组中重复的元素，之后渲染在页面
export default function UseStateDemo(): React.ReactNode {
	type Members = {
		id: number;
		name: string;
		age: number;
		email: string;
	};

	const [members] = useState<Members[]>([
		{ id: 1, name: "John", age: 20, email: "john@example.com" },
		{ id: 2, name: "Jane", age: 21, email: "jane@example.com" },
		{ id: 3, name: "Jim", age: 22, email: "jim@example.com" },
		{ id: 4, name: "Jim", age: 28, email: "jimmy@example.com" },
	]);

	const uniqueMembers = useMemo(() => {
		return members.filter((m, index, self) => index === self.findIndex((x) => x.name === m.name));
	}, [members]);

	return (
		<div>
			<h1>HooksDemo</h1>
			{uniqueMembers.map((v) => {
				return (
					<div key={v.id}>
						<p>Name: {v.name}</p>
						<p>Age: {v.age}</p>
						<p>Email: {v.email}</p>
					</div>
				);
			})}
		</div>
	);
}
