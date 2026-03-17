import { useEffect, useRef } from "react";

export default function Labubu() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		// canvas is a real HTMLCanvasElement so getContext("2d") always returns non-null
		const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;

		const W = 400;
		const H = 530;
		ctx.clearRect(0, 0, W, H);

		const cx = 200;

		// Color palette
		const BROWN = "#7B3A1C";
		const DARK = "#1A0400";
		const PINK_EAR = "#F2AABF";
		const SKIN = "#F5C5A0";
		const NOSE_RED = "#FF1F4F";
		const SW = 3; // default stroke width

		function style(fill: string, stroke = DARK, lw = SW) {
			ctx.fillStyle = fill;
			ctx.strokeStyle = stroke;
			ctx.lineWidth = lw;
			ctx.lineJoin = "round";
			ctx.lineCap = "round";
		}

		// ── LEFT EAR ──────────────────────────────────────────────────────
		style(BROWN);
		ctx.beginPath();
		ctx.ellipse(148, 80, 27, 74, -0.07, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		style(PINK_EAR);
		ctx.beginPath();
		ctx.ellipse(148, 83, 15, 54, -0.07, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// ── RIGHT EAR ─────────────────────────────────────────────────────
		style(BROWN);
		ctx.beginPath();
		ctx.ellipse(252, 80, 27, 74, 0.07, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		style(PINK_EAR);
		ctx.beginPath();
		ctx.ellipse(252, 83, 15, 54, 0.07, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// ── BODY ──────────────────────────────────────────────────────────
		style(BROWN);
		ctx.beginPath();
		ctx.moveTo(97, 318);
		ctx.bezierCurveTo(84, 368, 84, 418, 100, 452);
		ctx.bezierCurveTo(112, 472, 138, 484, 165, 483);
		ctx.bezierCurveTo(183, 482, 195, 468, 200, 457);
		ctx.bezierCurveTo(205, 468, 217, 482, 235, 483);
		ctx.bezierCurveTo(262, 484, 288, 472, 300, 452);
		ctx.bezierCurveTo(316, 418, 316, 368, 303, 318);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();

		// ── HEAD (brown dome) ─────────────────────────────────────────────
		style(BROWN);
		ctx.beginPath();
		ctx.arc(cx, 216, 113, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// ── FACE SKIN ─────────────────────────────────────────────────────
		style(SKIN);
		ctx.beginPath();
		ctx.ellipse(cx, 222, 83, 91, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// ── LEFT EYE ──────────────────────────────────────────────────────
		style("#000");
		ctx.beginPath();
		ctx.ellipse(161, 206, 20, 28, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		ctx.fillStyle = "white";
		ctx.beginPath();
		ctx.ellipse(166, 196, 7, 10, -0.3, 0, Math.PI * 2);
		ctx.fill();

		// ── RIGHT EYE ─────────────────────────────────────────────────────
		style("#000");
		ctx.beginPath();
		ctx.ellipse(239, 206, 20, 28, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		ctx.fillStyle = "white";
		ctx.beginPath();
		ctx.ellipse(244, 196, 7, 10, 0.3, 0, Math.PI * 2);
		ctx.fill();

		// ── EYEBROWS (furrowed – inner corners lower → angry look) ─────────
		ctx.strokeStyle = DARK;
		ctx.lineWidth = 4.5;
		ctx.lineCap = "round";

		// left brow: outer end high, inner end low (slopes down toward nose)
		ctx.beginPath();
		ctx.moveTo(140, 166);
		ctx.quadraticCurveTo(161, 160, 181, 171);
		ctx.stroke();

		// right brow: inner end low, outer end high
		ctx.beginPath();
		ctx.moveTo(219, 171);
		ctx.quadraticCurveTo(239, 160, 260, 166);
		ctx.stroke();

		// ── NOSE ──────────────────────────────────────────────────────────
		style(NOSE_RED, DARK, 2);
		ctx.beginPath();
		ctx.arc(cx, 239, 11, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// ── MOUTH INTERIOR ────────────────────────────────────────────────
		style("#BB0F2C", DARK, SW);
		ctx.beginPath();
		ctx.ellipse(cx, 263, 58, 19, 0, 0, Math.PI);
		ctx.fill();
		ctx.stroke();

		// ── TEETH (triangular, upper row) ─────────────────────────────────
		const toothCount = 9;
		const mL = cx - 55;
		const toothW = 110 / toothCount;
		const toothTop = 253;
		const toothBot = 274;

		ctx.fillStyle = "white";
		ctx.strokeStyle = DARK;
		ctx.lineWidth = 1.5;

		for (let i = 0; i < toothCount; i++) {
			const x1 = mL + i * toothW;
			const xm = x1 + toothW / 2;
			const x2 = x1 + toothW;
			ctx.beginPath();
			ctx.moveTo(x1, toothTop);
			ctx.lineTo(xm, toothBot);
			ctx.lineTo(x2, toothTop);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}

		// ── LEFT HAND / CLAWS ─────────────────────────────────────────────
		style(SKIN, DARK, SW);
		ctx.beginPath();
		ctx.ellipse(89, 356, 24, 17, -0.3, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// 4 claw spikes fanning out to the left
		const lhClawAngles = [-1.1, -0.6, -0.1, 0.4];
		for (const angle of lhClawAngles) {
			const bx = 89 + Math.cos(angle) * 19;
			const by = 356 + Math.sin(angle) * 13;
			const tx = 89 + Math.cos(angle) * 31;
			const ty = 356 + Math.sin(angle) * 21;
			const perp = angle + Math.PI / 2;
			ctx.fillStyle = SKIN;
			ctx.strokeStyle = DARK;
			ctx.lineWidth = SW;
			ctx.beginPath();
			ctx.moveTo(bx + Math.cos(perp) * 4, by + Math.sin(perp) * 4);
			ctx.lineTo(tx, ty);
			ctx.lineTo(bx - Math.cos(perp) * 4, by - Math.sin(perp) * 4);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}

		// ── RIGHT HAND / CLAWS ────────────────────────────────────────────
		style(SKIN, DARK, SW);
		ctx.beginPath();
		ctx.ellipse(311, 356, 24, 17, 0.3, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// 4 claw spikes fanning out to the right
		const rhClawAngles = [Math.PI + 1.1, Math.PI + 0.6, Math.PI + 0.1, Math.PI - 0.4];
		for (const angle of rhClawAngles) {
			const bx = 311 + Math.cos(angle) * 19;
			const by = 356 + Math.sin(angle) * 13;
			const tx = 311 + Math.cos(angle) * 31;
			const ty = 356 + Math.sin(angle) * 21;
			const perp = angle + Math.PI / 2;
			ctx.fillStyle = SKIN;
			ctx.strokeStyle = DARK;
			ctx.lineWidth = SW;
			ctx.beginPath();
			ctx.moveTo(bx + Math.cos(perp) * 4, by + Math.sin(perp) * 4);
			ctx.lineTo(tx, ty);
			ctx.lineTo(bx - Math.cos(perp) * 4, by - Math.sin(perp) * 4);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}

		// ── LEFT FOOT ─────────────────────────────────────────────────────
		style(SKIN, DARK, SW);
		ctx.beginPath();
		ctx.ellipse(162, 476, 33, 19, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// 3 toe claws pointing down
		for (let i = 0; i < 3; i++) {
			const x = 145 + i * 17;
			ctx.fillStyle = SKIN;
			ctx.strokeStyle = DARK;
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(x - 5, 476);
			ctx.lineTo(x, 494);
			ctx.lineTo(x + 5, 476);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}

		// ── RIGHT FOOT ────────────────────────────────────────────────────
		style(SKIN, DARK, SW);
		ctx.beginPath();
		ctx.ellipse(238, 476, 33, 19, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();

		// 3 toe claws pointing down
		for (let i = 0; i < 3; i++) {
			const x = 221 + i * 17;
			ctx.fillStyle = SKIN;
			ctx.strokeStyle = DARK;
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(x - 5, 476);
			ctx.lineTo(x, 494);
			ctx.lineTo(x + 5, 476);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
	}, []);

	return (
		<div
			style={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				minHeight: "100vh",
				backgroundColor: "#fff",
			}}
		>
			<canvas ref={canvasRef} width={400} height={530} />
		</div>
	);
}
