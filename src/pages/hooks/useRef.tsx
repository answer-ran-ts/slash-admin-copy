import { useRef, useState } from "react";
import { Button, Input, type InputRef } from "antd";
import { VideoPlayer, HlsVideoPlayer } from "@/components/video-player/index";

export default function UseRefDemo() {
	// ---- 聚焦输入框 ----
	const inputRef = useRef<InputRef>(null);
	const handleIncrement = () => {
		inputRef.current?.focus();
	};

	// ---- 滚动图片 ----
	const imgListRef = useRef<HTMLDivElement>(null);
	const [index, setIndex] = useState(0);
	const handleScrollToImage = (direction: "left" | "right") => {
		if (!imgListRef.current) return;
		const maxIndex = (imgListRef.current.children.length || 0) - 1;
		const newIndex = direction === "left" ? Math.max(0, index - 1) : Math.min(maxIndex, index + 1);
		setIndex(newIndex);
		imgListRef.current.children[newIndex].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
	};
	const imgList = Array.from({ length: 8 }, (_, i) => ({
		src: `https://picsum.photos/200/300?random=${i}`,
		alt: `image${i}`,
	}));

	return (
		<div>
			<h1>聚焦输入框</h1>
			<Button type="primary" onClick={handleIncrement}>
				Increment
			</Button>
			<Input ref={inputRef} />

			<h1>滚动图片到视图</h1>
			<div>
				<div className="flex justify-center gap-2">
					<Button type="primary" onClick={() => handleScrollToImage("left")}>
						Scroll to Left
					</Button>
					<Button type="primary" onClick={() => handleScrollToImage("right")}>
						Scroll to Right
					</Button>
				</div>
				<div className="w-[400px] h-[300px] mt-4 mx-auto overflow-x-auto flex gap-10" ref={imgListRef}>
					{imgList.map((v) => (
						<img key={v.alt} src={v.src} alt={v.alt} className="w-[200px] h-[300px]" />
					))}
				</div>
			</div>

			<h1>HLS视频播放</h1>
			<HlsVideoPlayer src="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" />
			<h1>传统视频播放</h1>
			<VideoPlayer src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/uni-app-video-courses.mp4" />
		</div>
	);
}
