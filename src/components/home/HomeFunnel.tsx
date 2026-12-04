"use client";
import { useEffect, useRef, useState } from "react";
import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

// Настоящая конусообразная SVG-воронка + живой поток частиц внутри стенок + цикл возврата клиента.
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

		const particles = Array.from({ length: 36 }, (_, i) => ({
			t: i / 36,
			lane: ((i * 53) % 100) / 100 - 0.5, // -0.5 .. 0.5
			speed: 0.0024 + (i % 5) * 0.00045,
			r: 1.5 + (i % 3) * 0.7,
			ret: i % 5 === 0,
		}));

		const tick = () => {
			const { width: w, height: h } = canvas;
			ctx.clearRect(0, 0, w, h);
			const cx = w / 2;

			for (const p of particles) {
				p.t += p.speed;
				if (p.t > 1.02) p.t = -0.02;

				let x: number;
				let y: number;
				if (p.ret && p.t > 0.72) {
					// Часть частиц поднимается вверх по правой возвратной дуге (повторные покупки)
					const k = (p.t - 0.72) / 0.3;
					y = (0.72 - k * 0.42) * h;
					x = cx + (0.13 + Math.sin(k * Math.PI) * 0.25) * w;
				} else {
					y = (0.04 + Math.min(p.t, 0.75) * 0.92) * h;
					const halfW = (0.42 - Math.min(p.t, 0.75) * 0.36) * w;
					x = cx + p.lane * halfW * 1.75;
				}

				ctx.beginPath();
				ctx.arc(x, y, p.r, 0, Math.PI * 2);
				ctx.fillStyle = p.ret ? "rgba(127, 211, 182, 0.85)" : "rgba(47, 181, 138, 0.62)";
				ctx.fill();
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
		};
	}, []);

	// Координаты 3 сужающихся ярусов трапеций + 4-й узел возврата и дуга в viewBox 0 0 520 380
	const shapes = [
		"M 34,20 L 486,20 L 434,94 L 86,94 Z",
		"M 92,104 L 428,104 L 378,178 L 142,178 Z",
		"M 148,188 L 372,188 L 330,260 L 190,260 Z",
		"M 140,286 L 380,286 Q 396,286 396,302 L 396,338 Q 396,354 380,354 L 140,354 Q 124,354 124,338 L 124,302 Q 124,286 140,286 Z",
	];
	const labelY = [52, 136, 220, 316];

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
						<svg className="vf-svg" viewBox="0 0 520 380" role="tablist" aria-label="Визуализация воронки продаж">
							<defs>
								<linearGradient id="vfCone" x1="0" y1="0" x2="0" y2="1">
									<stop offset="0%" stopColor="rgba(47,181,138,0.22)" />
									<stop offset="100%" stopColor="rgba(47,181,138,0.04)" />
								</linearGradient>
								<linearGradient id="vfActive" x1="0" y1="0" x2="1" y2="1">
									<stop offset="0%" stopColor="rgba(47,181,138,0.42)" />
									<stop offset="100%" stopColor="rgba(16,185,129,0.18)" />
								</linearGradient>
							</defs>

							{/* Внешний контур самой воронки */}
							<path d="M 24,14 L 496,14 L 336,266 L 184,266 Z" fill="url(#vfCone)" stroke="rgba(127,211,182,0.16)" strokeWidth="1" />

							{/* Дуга повторных продаж и лояльности (от 4 этапа обратно вверх) */}
							<path
								d="M 396,320 C 468,320 482,190 442,140"
								fill="none"
								stroke={active === 3 ? "#7fd3b6" : "rgba(127,211,182,0.38)"}
								strokeWidth={active === 3 ? "2.4" : "1.6"}
								strokeDasharray="5 5"
								className="vf-loop-arc"
							/>
							<polygon
								points="436,133 449,138 441,148"
								fill={active === 3 ? "#7fd3b6" : "rgba(127,211,182,0.5)"}
							/>

							{c.stages.map((s, i) => {
								const isOn = active === i;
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
											fill={isOn ? "url(#vfActive)" : "rgba(10,16,14,0.78)"}
											stroke={isOn ? "#34d399" : "rgba(127,211,182,0.28)"}
											strokeWidth={isOn ? "2" : "1.1"}
										/>
										<text x="260" y={labelY[i]} textAnchor="middle" className="vf-svg-t">
											{s.num} · {s.title}
										</text>
										<text x="260" y={labelY[i] + 20} textAnchor="middle" className="vf-svg-s">
											{s.short}
										</text>
									</g>
								);
							})}
						</svg>
					</div>

					<div className="vf-info" role="tabpanel">
						<span className="vf-k">Этап {current.num} · {current.short}</span>
						<h3>{current.title}</h3>
						<p className="vf-desc"><Rich t={current.detail} /></p>
						<ul className="vf-points">
							{current.points.map((pt) => (
								<li key={pt}>{pt}</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}
