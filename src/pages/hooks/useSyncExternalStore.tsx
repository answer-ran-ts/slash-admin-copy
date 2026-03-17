// useSyncExternalStore 是 React 18+ 提供的 Hook，用于订阅"外部数据源"。
// 外部数据源：不由 React 管理状态的数据，例如：
//   - 你自己手写的全局 Store
//   - 浏览器原生 API（window.online、window.innerWidth）
//   - 第三方状态管理库（Redux、Zustand 底层就是用它实现的）
//
// 为什么需要它？直接用 useState + useEffect 订阅外部数据会有"撕裂"问题（Tearing），
// useSyncExternalStore 保证了并发模式下数据一致性。

import { useSyncExternalStore } from "react";
import { Badge, Button, Card, Divider, Space, Tag, Typography } from "antd";

const { Title, Text, Paragraph } = Typography;

// ─── 示例一：手写一个简单的全局 Counter Store ──────────────────────────────
// 这是最典型的使用场景：把 React 之外的数据接入 React 的渲染系统

interface CounterStore {
	count: number;
}

let counterState: CounterStore = { count: 0 };

const counterListeners = new Set<() => void>();

function notifyCounterListeners() {
	for (const listener of counterListeners) listener();
}

const counterStore = {
	subscribe(listener: () => void) {
		counterListeners.add(listener);
		return () => counterListeners.delete(listener);
	},
	getSnapshot() {
		return counterState;
	},
	increment() {
		counterState = { count: counterState.count + 1 };
		notifyCounterListeners();
	},
	decrement() {
		counterState = { count: counterState.count - 1 };
		notifyCounterListeners();
	},
	reset() {
		counterState = { count: 0 };
		notifyCounterListeners();
	},
};

function CounterDemo() {
	const { count } = useSyncExternalStore(counterStore.subscribe, counterStore.getSnapshot);

	return (
		<Card title="示例一：手写全局 Store" className="mb-4">
			<Paragraph type="secondary">counterStore 完全独立于 React，useSyncExternalStore 把它"桥接"进来。</Paragraph>
			<div className="flex items-center gap-4 my-4">
				<Text strong className="text-2xl">
					Count: {count}
				</Text>
				<Space>
					<Button onClick={counterStore.decrement}>－</Button>
					<Button type="primary" onClick={counterStore.increment}>
						＋
					</Button>
					<Button danger onClick={counterStore.reset}>
						重置
					</Button>
				</Space>
			</div>
		</Card>
	);
}

// ─── 示例二：订阅浏览器网络状态 ──────────────────────────────────────────────
// 浏览器的 navigator.onLine 也是"外部数据源"，同样适合用 useSyncExternalStore

const onlineStore = {
	subscribe(listener: () => void) {
		window.addEventListener("online", listener);
		window.addEventListener("offline", listener);
		return () => {
			window.removeEventListener("online", listener);
			window.removeEventListener("offline", listener);
		};
	},
	getSnapshot() {
		return navigator.onLine;
	},
	// getServerSnapshot：SSR 时调用（服务端没有 navigator，默认 true）
	getServerSnapshot() {
		return true;
	},
};

function OnlineStatusDemo() {
	const isOnline = useSyncExternalStore(onlineStore.subscribe, onlineStore.getSnapshot, onlineStore.getServerSnapshot);

	return (
		<Card title="示例二：浏览器网络状态" className="mb-4">
			<Paragraph type="secondary">
				订阅 window 的 online/offline 事件，断网/联网时组件自动更新。
				<br />
				可以用浏览器 DevTools → Network → Offline 来模拟断网。
			</Paragraph>
			<div className="flex items-center gap-3 mt-3">
				<Badge status={isOnline ? "success" : "error"} />
				<Text strong>{isOnline ? "🟢 网络已连接" : "🔴 网络已断开"}</Text>
			</div>
		</Card>
	);
}

// ─── 示例三：订阅窗口宽度 ────────────────────────────────────────────────────

let windowWidth = window.innerWidth;

const windowWidthStore = {
	subscribe(listener: () => void) {
		const handler = () => {
			windowWidth = window.innerWidth;
			listener();
		};
		window.addEventListener("resize", handler);
		return () => window.removeEventListener("resize", handler);
	},
	getSnapshot() {
		return windowWidth;
	},
};

function WindowWidthDemo() {
	const width = useSyncExternalStore(windowWidthStore.subscribe, windowWidthStore.getSnapshot);
	const breakpoint = width >= 1280 ? "xl" : width >= 1024 ? "lg" : width >= 768 ? "md" : "sm";

	return (
		<Card title="示例三：监听窗口宽度">
			<Paragraph type="secondary">拖拽浏览器窗口边缘改变宽度，下面的值会实时更新。</Paragraph>
			<div className="flex items-center gap-4 mt-3">
				<Text strong className="text-xl">
					{width}px
				</Text>
				<Tag color="blue">{breakpoint}</Tag>
			</div>
		</Card>
	);
}

// ─── 主页面 ──────────────────────────────────────────────────────────────────
export default function UseSyncExternalStoreDemo() {
	return (
		<div className="p-6 max-w-3xl">
			<Title level={3}>useSyncExternalStore</Title>
			<Paragraph>
				<Text strong>核心作用：</Text>把 React 外部的数据源（自定义 Store、浏览器 API 等）安全地接入 React 渲染系统。
			</Paragraph>
			<Paragraph>
				<Text strong>签名：</Text>
				<Text code>useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)</Text>
			</Paragraph>
			<Paragraph type="secondary">
				⚠️ 注意：getSnapshot 必须返回<Text strong>稳定的引用</Text>
				，如果每次调用都返回新对象，会导致无限重渲染。
			</Paragraph>

			<Divider />

			<CounterDemo />
			<OnlineStatusDemo />
			<WindowWidthDemo />
		</div>
	);
}
