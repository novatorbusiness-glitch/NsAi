"use client";
import { useEffect, useRef, useState } from "react";
import { home } from "@content/pages/home";

// Настоящая визуальная воронка с потоком частиц (широкий вход -> сужение к покупке -> цикл возврата).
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
			y: (i / 34),
			lane: ((i * 37) % 100) / 100 - 0.5, // -0.5 .. 0.5
			speed: 0.0022 + (i % 5) * 0.0005,
			r: 1.6 + (i % 3) * 0.7,
			loop: i % 4 === 0,
		}));

		const tick = () => {
			const { width: w, height: h } = canvas;
			ctx.clearRect(0, 0, w, h);
			const cx = w / 2;

			for (const p of particles) {
				p.y += p.speed;
				if (p.y > 1.03) p.y = -0.03;

				// Сужение воронки от верха (0.44*w) до покупки (~0.72 высоты -> 0.19*w), затем лёгкое расширение цикла возврата
				const spread =
					p.y < 0.72
						? (0.44 - p.y * 0.34) * w
						: (0.195 + (p.y - 0.72) * 0.28) * w;
				const x = cx + p.lane * spread * 2;
				const y = p.y * h;

				ctx.beginPath();
				ctx.arc(x, y, p.r, 0, Math.PI * 2);
				ctx.fillStyle = p.loop ? "rgba(127, 211, 182, 0.78)" : "rgba(47, 181, 138, 0.55)";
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

	return (
		<section className="home-sec home-funnel-sec">
			<div className="wrap home-wrap">
				<div className="home-head">
					<span className="home-tag">{c.label}</span>
					<h2>{c.h2}</h2>
					<p>{c.lead}</p>
				</div>

				<div className="vf-layout">
					<div className="vf-visual">
						<canvas ref={canvasRef} className="vf-canvas" aria-hidden="true" />
						<div className="vf-tiers" role="tablist" aria-label="Этапы автоворонки">
							{c.stages.map((s, i) => (
								<button
									key={s.num}
									type="button"
									role="tab"
									aria-selected={active === i}
									style={{ "--w": `${s.width}%` } as React.CSSProperties}
									className={active === i ? `vf-tier t${i + 1} on` : `vf-tier t${i + 1}`}
									onClick={() => setActive(i)}
									onMouseEnter={() => setActive(i)}
								>
									<span className="vf-n">{s.num}</span>
									<span className="vf-t">
										<b>{s.title}</b>
										<small>{s.short}</small>
									</span>
								</button>
							))}
						</div>
					</div>

					<div className="vf-info" role="tabpanel">
						<span className="vf-k">Этап {current.num} · {current.short}</span>
						<h3>{current.title}</h3>
						<p className="vf-desc">{current.detail}</p>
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
