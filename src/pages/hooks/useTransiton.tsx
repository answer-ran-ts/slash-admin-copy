import { useState, useEffect, useTransition } from "react";
import { InputNumber } from "antd";

const updateTotal = (value: number | null) => {
	return new Promise<number>((resolve) => {
		setTimeout(
			() => {
				resolve(value ? value * 100 : 0);
			},
			value === 3 ? 3000 : 5000,
		);
	});
};

export default function UseTransitionDemo() {
	// 普通方式：useEffect + 取消标志
	const [quantityNormal, setQuantityNormal] = useState<number | null>(1);
	const [totalNormal, setTotalNormal] = useState<number | null>(0);
	useEffect(() => {
		let cancelled = false;
		const fetchTotal = async () => {
			const result = await updateTotal(quantityNormal);
			if (!cancelled) {
				setTotalNormal(result);
			}
		};
		fetchTotal();
		return () => {
			cancelled = true;
		};
	}, [quantityNormal]);

	// useTransition 方式
	const [quantity, setQuantity] = useState<number | null>(1);
	const [total, setTotal] = useState<number | null>(0);
	const [isPending, startTransition] = useTransition();
	const handleQuantityChange = (value: number | null) => {
		setQuantity(value);
		startTransition(async () => {
			const result = await updateTotal(value);
			startTransition(() => {
				setTotal(result);
			});
		});
	};

	return (
		<div>
			<div className="w-[800px] border border-gray-300 rounded-md p-4">
				<h1 className="text-2xl font-bold">Checkout</h1>
				<div className="flex justify-between items-center border-b border-[#e0e0e0] p-4">
					<div>普通方式更新（useEffect）</div>
					<div className="flex justify-between items-center gap-2">
						<div>Quantity</div>
						<InputNumber value={quantityNormal} onChange={setQuantityNormal} />
					</div>
					<div className="flex justify-between items-center gap-2">
						<div>Total:</div>
						<div className="w-[100px]">{totalNormal}</div>
					</div>
				</div>
				<div className="flex justify-between items-center border-b border-[#e0e0e0] p-4">
					<div>useTransition 方式更新</div>
					<div className="flex justify-between items-center gap-2">
						<div>Quantity</div>
						<InputNumber value={quantity} onChange={handleQuantityChange} />
					</div>
					<div className="flex justify-between items-center gap-2">
						<div>Total:</div>
						<div className="w-[100px]">{isPending ? "计算中..." : total}</div>
					</div>
				</div>
			</div>
		</div>
	);
}
