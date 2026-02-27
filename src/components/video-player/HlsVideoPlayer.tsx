import Hls from "hls.js";
import { useCallback, useEffect, useRef, useState } from "react";

// ---- utils ----
const formatTime = (seconds: number) => {
	const h = Math.floor(seconds / 3600);
	const m = Math.floor((seconds % 3600) / 60);
	const s = Math.floor(seconds % 60);
	if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
	return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const QUALITIES = ["4K", "1080P", "720P", "480P", "360P"];

// ---- SVG Icons ----
const PlayIcon = () => (
	<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
		<title>Play</title>
		<path d="M8 5v14l11-7z" />
	</svg>
);
const PauseIcon = () => (
	<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
		<title>Pause</title>
		<rect x="6" y="4" width="4" height="16" rx="1" />
		<rect x="14" y="4" width="4" height="16" rx="1" />
	</svg>
);
const RewindIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
		<title>Rewind 10s</title>
		<path d="M11 18V6l-8.5 6 8.5 6zm.5-6 8.5 6V6l-8.5 6z" />
	</svg>
);
const ForwardIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
		<title>Forward 10s</title>
		<path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z" />
	</svg>
);
const VolumeOffIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
		<title>Muted</title>
		<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
	</svg>
);
const VolumeLowIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
		<title>Volume Low</title>
		<path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
	</svg>
);
const VolumeHighIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
		<title>Volume High</title>
		<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
	</svg>
);
const FullscreenEnterIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
		<title>Enter Fullscreen</title>
		<path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
	</svg>
);
const FullscreenExitIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
		<title>Exit Fullscreen</title>
		<path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
	</svg>
);

// ---- Props ----
export interface VideoPlayerProps {
	src: string;
	/** 播放器最大宽度，默认 860 */
	maxWidth?: number;
}

// ---- Component ----
export default function HlsVideoPlayer({ src, maxWidth = 860 }: VideoPlayerProps) {
	const videoRef = useRef<HTMLVideoElement>(null);
	const playerContainerRef = useRef<HTMLDivElement>(null);
	const progressBarRef = useRef<HTMLDivElement>(null);
	const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const isDragging = useRef(false);
	const hlsRef = useRef<Hls | null>(null);

	const [isPlaying, setIsPlaying] = useState(false);
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);
	const [volume, setVolume] = useState(1);
	const [isMuted, setIsMuted] = useState(false);
	const [isFullscreen, setIsFullscreen] = useState(false);
	const [showControls, setShowControls] = useState(true);
	const [playbackRate, setPlaybackRate] = useState(1);
	const [quality, setQuality] = useState("自动");
	const [hlsLevels, setHlsLevels] = useState<{ name: string; index: number }[]>([]);
	const [showSpeedMenu, setShowSpeedMenu] = useState(false);
	const [showQualityMenu, setShowQualityMenu] = useState(false);
	const [buffered, setBuffered] = useState(0);

	const progress = duration ? (currentTime / duration) * 100 : 0;

	// ---- 控制栏显隐 ----
	const scheduleHide = useCallback(() => {
		if (hideTimer.current) clearTimeout(hideTimer.current);
		hideTimer.current = setTimeout(() => setShowControls(false), 3000);
	}, []);

	const handleMouseMove = useCallback(() => {
		setShowControls(true);
		scheduleHide();
	}, [scheduleHide]);

	const handleMouseLeave = useCallback(() => {
		if (isPlaying) {
			if (hideTimer.current) clearTimeout(hideTimer.current);
			setShowControls(false);
		}
	}, [isPlaying]);

	// ---- 播放 / 暂停 ----
	const togglePlay = useCallback(() => {
		const video = videoRef.current;
		if (!video) return;
		if (video.paused) video.play();
		else video.pause();
	}, []);

	// ---- 快进 / 后退 ----
	const skip = useCallback((seconds: number) => {
		const video = videoRef.current;
		if (!video) return;
		video.currentTime = Math.min(Math.max(0, video.currentTime + seconds), video.duration || 0);
	}, []);

	// ---- 进度条 ----
	const seekToRatio = useCallback((clientX: number) => {
		const bar = progressBarRef.current;
		const video = videoRef.current;
		if (!bar || !video) return;
		const rect = bar.getBoundingClientRect();
		const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
		video.currentTime = ratio * (video.duration || 0);
	}, []);

	const handleProgressClick = useCallback(
		(e: React.MouseEvent<HTMLDivElement>) => seekToRatio(e.clientX),
		[seekToRatio],
	);

	const handleProgressMouseDown = useCallback(
		(e: React.MouseEvent<HTMLDivElement>) => {
			isDragging.current = true;
			seekToRatio(e.clientX);
			const onMove = (ev: MouseEvent) => seekToRatio(ev.clientX);
			const onUp = () => {
				isDragging.current = false;
				window.removeEventListener("mousemove", onMove);
				window.removeEventListener("mouseup", onUp);
			};
			window.addEventListener("mousemove", onMove);
			window.addEventListener("mouseup", onUp);
		},
		[seekToRatio],
	);

	// ---- 音量 ----
	const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		const val = Number(e.target.value);
		const video = videoRef.current;
		if (!video) return;
		video.volume = val;
		video.muted = val === 0;
		setVolume(val);
		setIsMuted(val === 0);
	}, []);

	const toggleMute = useCallback(() => {
		const video = videoRef.current;
		if (!video) return;
		const next = !isMuted;
		video.muted = next;
		setIsMuted(next);
	}, [isMuted]);

	// ---- 倍速 ----
	const handleSpeedChange = useCallback((rate: number) => {
		const video = videoRef.current;
		if (!video) return;
		video.playbackRate = rate;
		setPlaybackRate(rate);
		setShowSpeedMenu(false);
	}, []);

	// ---- 全屏 ----
	const toggleFullscreen = useCallback(() => {
		if (!document.fullscreenElement) {
			playerContainerRef.current?.requestFullscreen();
		} else {
			document.exitFullscreen();
		}
	}, []);

	// ---- video 原生事件 ----
	const handleTimeUpdate = useCallback(() => {
		const video = videoRef.current;
		if (!video) return;
		setCurrentTime(video.currentTime);
		if (video.buffered.length > 0) {
			setBuffered((video.buffered.end(video.buffered.length - 1) / video.duration) * 100);
		}
	}, []);

	const handleLoadedMetadata = useCallback(() => {
		setDuration(videoRef.current?.duration || 0);
	}, []);

	// ---- HLS 挂载 ----
	useEffect(() => {
		const video = videoRef.current;
		if (!video || !src.includes(".m3u8")) return;

		if (Hls.isSupported()) {
			const hls = new Hls();
			hlsRef.current = hls;
			hls.loadSource(src);
			hls.attachMedia(video);

			hls.on(Hls.Events.MANIFEST_PARSED, (_, data) => {
				const levels = data.levels.map((level, i) => ({
					name: level.height ? `${level.height}P` : `Level ${i + 1}`,
					index: i,
				}));
				// 多画质时添加"自动"选项（ABR），单画质直接显示该画质
				const list = levels.length > 1 ? [{ name: "自动", index: -1 }, ...levels] : levels;
				setHlsLevels(list);
				setQuality(list[0].name);
			});

			return () => {
				hls.destroy();
				hlsRef.current = null;
				setHlsLevels([]);
			};
		}
		// Safari 原生支持 HLS
		if (video.canPlayType("application/vnd.apple.mpegurl")) {
			video.src = src;
		}
	}, [src]);

	// ---- HLS 画质切换 ----
	const handleHlsQualityChange = useCallback((levelIndex: number, levelName: string) => {
		if (hlsRef.current) hlsRef.current.currentLevel = levelIndex;
		setQuality(levelName);
		setShowQualityMenu(false);
	}, []);

	// ---- 全屏变化监听 ----
	useEffect(() => {
		const onChange = () => setIsFullscreen(!!document.fullscreenElement);
		document.addEventListener("fullscreenchange", onChange);
		return () => document.removeEventListener("fullscreenchange", onChange);
	}, []);

	// ---- 关闭菜单（点击外部） ----
	useEffect(() => {
		const close = () => {
			setShowSpeedMenu(false);
			setShowQualityMenu(false);
		};
		document.addEventListener("click", close);
		return () => document.removeEventListener("click", close);
	}, []);

	// ---- 清理计时器 ----
	useEffect(
		() => () => {
			if (hideTimer.current) clearTimeout(hideTimer.current);
		},
		[],
	);

	const volumeDisplay = isMuted ? 0 : volume;

	return (
		<div
			ref={playerContainerRef}
			className="relative bg-black overflow-hidden select-none"
			style={{
				width: "100%",
				maxWidth,
				margin: "0 auto",
				aspectRatio: "16/9",
				borderRadius: isFullscreen ? 0 : 10,
				boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
			}}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
		>
			{/* 视频元素 */}
			<video
				ref={videoRef}
				className="w-full h-full object-contain cursor-pointer"
				src={src}
				onTimeUpdate={handleTimeUpdate}
				onLoadedMetadata={handleLoadedMetadata}
				onPlay={() => {
					setIsPlaying(true);
					scheduleHide();
				}}
				onPause={() => {
					setIsPlaying(false);
					if (hideTimer.current) clearTimeout(hideTimer.current);
					setShowControls(true);
				}}
				onEnded={() => {
					setIsPlaying(false);
					if (hideTimer.current) clearTimeout(hideTimer.current);
					setShowControls(true);
				}}
				onClick={togglePlay}
			>
				<track kind="captions" />
			</video>

			{/* 底部渐变控制栏 */}
			<div
				className="absolute bottom-0 left-0 right-0 transition-opacity duration-300"
				style={{
					opacity: showControls ? 1 : 0,
					pointerEvents: showControls ? "auto" : "none",
					background: "linear-gradient(transparent, rgba(0,0,0,0.75))",
					padding: "40px 14px 10px",
				}}
				onClick={(e) => e.stopPropagation()}
			>
				{/* 进度条 */}
				<div
					ref={progressBarRef}
					className="relative h-[3px] hover:h-[5px] transition-all rounded-full cursor-pointer mb-3 group"
					style={{ background: "rgba(255,255,255,0.25)" }}
					onClick={handleProgressClick}
					onMouseDown={handleProgressMouseDown}
				>
					<div
						className="absolute left-0 top-0 h-full rounded-full"
						style={{ width: `${buffered}%`, background: "rgba(255,255,255,0.4)" }}
					/>
					<div
						className="absolute left-0 top-0 h-full rounded-full"
						style={{ width: `${progress}%`, background: "#fb7299" }}
					>
						<div
							className="absolute right-0 top-1/2 w-[13px] h-[13px] rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity"
							style={{ transform: "translate(50%, -50%)", boxShadow: "0 0 4px rgba(0,0,0,0.5)" }}
						/>
					</div>
				</div>

				{/* 控制按钮行 */}
				<div className="flex items-center justify-between">
					{/* 左侧 */}
					<div className="flex items-center gap-3">
						{/* 播放 / 暂停 */}
						<button
							type="button"
							onClick={togglePlay}
							className="text-white hover:text-[#fb7299] transition-colors outline-none"
							title={isPlaying ? "暂停" : "播放"}
						>
							{isPlaying ? <PauseIcon /> : <PlayIcon />}
						</button>

						{/* 后退 10s */}
						<button
							type="button"
							onClick={() => skip(-10)}
							className="relative text-white hover:text-[#fb7299] transition-colors outline-none"
							title="后退 10 秒"
						>
							<RewindIcon />
						</button>

						{/* 前进 10s */}
						<button
							type="button"
							onClick={() => skip(10)}
							className="relative text-white hover:text-[#fb7299] transition-colors outline-none"
							title="前进 10 秒"
						>
							<ForwardIcon />
						</button>

						{/* 音量 */}
						<div className="flex items-center gap-1.5">
							<button
								type="button"
								onClick={toggleMute}
								className="text-white hover:text-[#fb7299] transition-colors outline-none"
								title={isMuted ? "取消静音" : "静音"}
							>
								{isMuted || volume === 0 ? <VolumeOffIcon /> : volume < 0.5 ? <VolumeLowIcon /> : <VolumeHighIcon />}
							</button>
							<input
								type="range"
								min="0"
								max="1"
								step="0.02"
								value={volumeDisplay}
								onChange={handleVolumeChange}
								className="w-16 h-[3px] cursor-pointer appearance-none rounded-full outline-none"
								style={{
									background: `linear-gradient(to right, #fb7299 ${volumeDisplay * 100}%, rgba(255,255,255,0.3) ${volumeDisplay * 100}%)`,
									accentColor: "#fb7299",
								}}
							/>
						</div>

						{/* 时间 */}
						<span className="text-white text-xs font-mono whitespace-nowrap">
							{formatTime(currentTime)} / {formatTime(duration)}
						</span>
					</div>

					{/* 右侧 */}
					<div className="flex items-center gap-3">
						{/* 画质 */}
						<div className="relative" onClick={(e) => e.stopPropagation()}>
							<button
								type="button"
								onClick={() => {
									setShowQualityMenu((p) => !p);
									setShowSpeedMenu(false);
								}}
								className="text-white text-xs font-semibold hover:text-[#fb7299] transition-colors outline-none border border-white/30 hover:border-[#fb7299] rounded px-1.5 py-0.5"
								title="画质"
							>
								{quality}
							</button>
							{showQualityMenu && (
								<div
									className="absolute bottom-8 right-0 rounded-lg overflow-hidden z-10"
									style={{ background: "rgba(20,20,20,0.92)", minWidth: 84, boxShadow: "0 4px 16px rgba(0,0,0,0.6)" }}
								>
									<div className="px-3 pt-2 pb-1 text-[10px] text-white/40 font-medium">画质</div>
									{(hlsLevels.length > 0 ? hlsLevels : QUALITIES.map((q) => ({ name: q, index: -1 }))).map((item) => (
										<button
											key={item.name}
											type="button"
											onClick={() => handleHlsQualityChange(item.index, item.name)}
											className={`block w-full text-left px-3 py-1.5 text-xs transition-colors hover:bg-white/10 ${quality === item.name ? "text-[#fb7299] font-semibold" : "text-white"}`}
										>
											{item.name}
										</button>
									))}
								</div>
							)}
						</div>

						{/* 倍速 */}
						<div className="relative" onClick={(e) => e.stopPropagation()}>
							<button
								type="button"
								onClick={() => {
									setShowSpeedMenu((p) => !p);
									setShowQualityMenu(false);
								}}
								className="text-white text-xs font-semibold hover:text-[#fb7299] transition-colors outline-none border border-white/30 hover:border-[#fb7299] rounded px-1.5 py-0.5 whitespace-nowrap"
								title="倍速"
							>
								{playbackRate === 1 ? "倍速" : `${playbackRate}x`}
							</button>
							{showSpeedMenu && (
								<div
									className="absolute bottom-8 right-0 rounded-lg overflow-hidden z-10"
									style={{ background: "rgba(20,20,20,0.92)", minWidth: 76, boxShadow: "0 4px 16px rgba(0,0,0,0.6)" }}
								>
									<div className="px-3 pt-2 pb-1 text-[10px] text-white/40 font-medium">倍速</div>
									{SPEEDS.map((s) => (
										<button
											key={s}
											type="button"
											onClick={() => handleSpeedChange(s)}
											className={`block w-full text-left px-3 py-1.5 text-xs transition-colors hover:bg-white/10 ${playbackRate === s ? "text-[#fb7299] font-semibold" : "text-white"}`}
										>
											{s === 1 ? "正常" : `${s}x`}
										</button>
									))}
								</div>
							)}
						</div>

						{/* 全屏 */}
						<button
							type="button"
							onClick={toggleFullscreen}
							className="text-white hover:text-[#fb7299] transition-colors outline-none"
							title={isFullscreen ? "退出全屏" : "全屏"}
						>
							{isFullscreen ? <FullscreenExitIcon /> : <FullscreenEnterIcon />}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
