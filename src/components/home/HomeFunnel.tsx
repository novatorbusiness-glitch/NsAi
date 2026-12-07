"use client";
import { useEffect, useRef, useState } from "react";
import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

// Конусообразная SVG-воронка с живым потоком частиц и боковой петлёй возврата (LTV-цикл).
export default function HomeFunnel() {
	const c = home.funnel;
	const [active, setActive] = useState(0);
	const current = c.stages[active];
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		let raf = 0;
		const resize = () => {
			const r = canvas.getBoundingClientRect();
			canvas.width = Math.max(1, Math.floor(r.width));
			canvas.height = Math.max(1, Math.floor(r.height));
		};
		resize();
		window.addEventListener("resize", resize);

		const particles = Array.from({ length: 34 }, (_, i) => ({
			t: i / 34,
			lane: ((i * 53) % 100) / 100 - 0.5,
			speed: 0.0024 + (i % 5) * 0.00045,
			r: 1.5 + (i % 3) * 0.65,
			ret: i % 4 === 0,
		}));

		const tick = () => {
			const { width: w, height: h } = canvas;
			ctx.clearRect(0, 0, w, h);

			// Центр конуса смещён влево (~37% ширины), чтобы справа шла петля возврата
			const coneCx = w * 0.37;

			for (const p of particles) {
				p.t += p.speed;
				if (p.t > 1.02) p.t = -0.02;

				if (p.ret) {
					// Частицы возврата поднимаются по правой дуге от выхода к прогреву
					const u = 1 - p.t;
					const y = (0.36 + u * 0.5) * h;
					const arcOffset = Math.sin(u * Math.PI) * 0.14 * w;
					const x = w * 0.72 + arcOffset + p.lane * 10;
					ctx.beginPath();
					ctx.arc(x, y, p.r, 0, Math.PI * 2);
					ctx.fillStyle = "rgba(127, 211, 182, 0.72)";
					ctx.fill();
				} else {
					const y = (0.06 + p.t * 0.76) * h;
					const halfW = (0.31 - p.t * 0.24) * w;
					const x = coneCx + p.lane * halfW * 1.5;
					ctx.beginPath();
					ctx.arc(x, y, p.r, 0, Math.PI * 2);
					ctx.fillStyle = "rgba(47, 181, 138, 0.56)";
					ctx.fill();
				}
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
		};
	}, []);

	// 3 сужающихся яруса конуса (cx = 205) + боковая капсула возврата на дуге LTV (4-й этап)
	const shapes = [
		"M 24,22 L 386,22 L 334,104 L 76,104 Z",
		"M 82,114 L 328,114 L 278,196 L 132,196 Z",
		"M 138,206 L 272,206 L 236,288 L 174,288 Z",
		"M 362,176 L 534,176 Q 550,176 550,192 L 550,228 Q 550,244 534,244 L 362,244 Q 346,244 346,228 L 346,192 Q 346,176 362,176 Z",
	];
	const labelPos = [
		{ x: 205, y: 58, sub: "лид-магнит · квиз" },
		{ x: 205, y: 150, sub: "серия · кейсы" },
		{ x: 205, y: 242, sub: "заявка · оплата" },
		{ x: 448, y: 205, sub: "база · продления" },
	];

	const loopActive = active === 3;

	return (
		<section className="home-sec home-funnel-sec">
			<div className="wrap home-wrap">
				<div className="home-head">
					<span className="home-tag">{c.label}</span>
					<h2><Rich t={c.h2} /></h2>
					<p><Rich t={c.lead} /></p>
				</div>

				<div className="vf-layout">
					<div className="vf-visual">
						<canvas ref={canvasRef} className="vf-canvas" aria-hidden="true" />
						<svg className="vf-svg" viewBox="0 0 570 355" role="tablist" aria-label="Визуализация воронки продаж">
							<defs>
								<linearGradient id="vfCone" x1="0" y1="0" x2="0" y2="1">
									<stop offset="0%" stopColor="rgba(47,181,138,0.22)" />
									<stop offset="100%" stopColor="rgba(47,181,138,0.04)" />
								</linearGradient>
								<linearGradient id="vfActive" x1="0" y1="0" x2="1" y2="1">
									<stop offset="0%" stopColor="rgba(47,181,138,0.44)" />
									<stop offset="100%" stopColor="rgba(16,185,129,0.2)" />
								</linearGradient>
								<marker id="vfReturnArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
									<path d="M 0,1 L 7,4 L 0,7 Z" fill={loopActive ? "#34d399" : "rgba(127,211,182,0.75)"} />
								</marker>
							</defs>

							{/* Внешний конус воронки */}
							<path d="M 14,14 L 396,14 L 242,294 L 168,294 Z" fill="url(#vfCone)" stroke="rgba(127,211,182,0.16)" strokeWidth="1" />

							{/* Замкнутая петля возврата от оплаты обратно в прогрев */}
							<path
								d="M 205,296 C 205,336 448,336 448,248 L 448,162 C 448,130 400,128 338,148"
								fill="none"
								stroke={loopActive ? "#34d399" : "rgba(127,211,182,0.45)"}
								strokeWidth={loopActive ? "2.4" : "1.6"}
								strokeDasharray={loopActive ? "none" : "5 4"}
								markerEnd="url(#vfReturnArrow)"
								className="vf-loop-arc"
							/>

							{c.stages.map((s, i) => {
								const isOn = active === i;
								const pos = labelPos[i];
								return (
									<g
										key={s.num}
										role="tab"
										tabIndex={0}
										aria-selected={isOn}
										className={isOn ? "vf-g on" : "vf-g"}
										onClick={() => setActive(i)}
										onMouseEnter={() => setActive(i)}
										onKeyDown={(e) => {
											if (e.key === "Enter" || e.key === " ") {
												e.preventDefault();
												setActive(i);
											}
										}}
									>
										<path
											d={shapes[i]}
											fill={isOn ? "url(#vfActive)" : "rgba(10,16,14,0.82)"}
											stroke={isOn ? "#34d399" : "rgba(127,211,182,0.3)"}
											strokeWidth={isOn ? "2" : "1.1"}
										/>
										<text x={pos.x} y={pos.y} textAnchor="middle" className="vf-svg-t">
											{s.num} · {i === 3 ? "Возврат и LTV" : s.title}
										</text>
										<text x={pos.x} y={pos.y + 19} textAnchor="middle" className="vf-svg-s">
											{pos.sub}
										</text>
									</g>
								);
							})}
						</svg>
					</div>

					<div className="vf-info" role="tabpanel">
						<div className="vf-tabs" aria-label="Выбор этапа воронки">
							{c.stages.map((s, i) => (
								<button
									key={s.num}
									type="button"
									className={active === i ? "vf-tab on" : "vf-tab"}
									onClick={() => setActive(i)}
								>
									{s.num}
								</button>
							))}
						</div>
						<span className="vf-k">Этап {current.num} · {current.short}</span>
						<h3>{current.title}</h3>
						<p className="vf-desc"><Rich t={current.detail} /></p>
						<div className="vf-chips">
							{current.chips.map((ch) => (
								<span key={ch} className="vf-chip">{ch}</span>
							))}
						</div>
						<ul className="vf-points">
							{current.points.map((pt) => (
								<li key={pt}>{pt}</li>
							))}
						</ul>
						<div className="vf-outcome">
							<b>Результат этапа</b>
							<span>{current.outcome}</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
