import { useId } from "react";
export default function UseIdDemo() {
	const id = useId();
	return <div>{id}</div>;
}
