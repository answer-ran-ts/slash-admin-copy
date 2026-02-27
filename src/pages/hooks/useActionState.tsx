// useActionState 是一个可以根据某个表单动作的结果更新 state 的 Hook。

import { useActionState } from "react";
import { Button, Input } from "antd";
import type React from "react";

interface FormState {
	success: boolean;
	message: string;
	data: {
		title: string;
		content: string;
	};
}

const submit = async (previousState: FormState, formData: FormData): Promise<FormState> => {
	console.log(previousState);

	const title = formData.get("title") as string;
	const content = formData.get("content") as string;
	const res = await new Promise((resolve) => {
		setTimeout(() => {
			if (title === "123" && content === "456") {
				resolve(true);
			} else {
				resolve(false);
			}
		}, 2000);
	});

	if (res) {
		return {
			success: true,
			message: "提交成功",
			data: {
				title: formData.get("title") as string,
				content: formData.get("content") as string,
			},
		};
	}
	return {
		success: false,
		message: "提交失败",
		data: {
			title: formData.get("title") as string,
			content: formData.get("content") as string,
		},
	};
};
export default function UseActionStateDemo(): React.ReactNode {
	const [state, formAction, isPending] = useActionState(submit, {
		success: false,
		message: "",
		data: {
			title: "",
			content: "",
		},
	});

	return (
		<form action="">
			<Input type="text" name="title" />
			<Input.TextArea name="content" />
			<Button type="primary" htmlType="submit" formAction={formAction}>
				提交
			</Button>
			{isPending ? <>提交中...</> : state.success ? <>提交成功: {state.data.title}</> : <>提交失败: {state.message}</>}
		</form>
	);
}
