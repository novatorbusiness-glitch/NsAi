"use client";
import { useState } from "react";
import { home } from "@content/pages/home";

// Экран 2А: интерактивный путь воронки (4 этапа с потоком импульсов) + 3D-схема передачи системы клиенту.
export default function HomeFunnel() {
	const c = home.funnel;
	const [active, setActive] = useState(0);
	const current = c.stages[active];

	return (
		<section className="home-sec home-funnel-sec">
			<div className="wrap home-wrap">
				<div className="home-head">
					<span className="home-tag">{c.label}</span>
					<h2>{c.h2}</h2>
					<p>{c.lead}</p>
				</div>

				<div className="hf-grid">
					<div className="hf-flow">
						<div className="hf-track" aria-hidden="true">
							<span className="hf-pulse" />
						</div>
						<div className="hf-steps" role="tablist" aria-label="Этапы воронки">
							{c.stages.map((s, i) => (
								<button
									key={s.num}
									type="button"
									role="tab"
									aria-selected={active === i}
									className={active === i ? "hf-step on" : "hf-step"}
									onClick={() => setActive(i)}
									onMouseEnter={() => setActive(i)}
								>
									<span className="hf-num">{s.num}</span>
									<span className="hf-meta">
										<b>{s.title}</b>
										<small>{s.short}</small>
									</span>
								</button>
							))}
						</div>
						<div className="hf-detail" role="tabpanel">
							<span className="hf-detail-k">Этап {current.num} · {current.title}</span>
							<p>{current.detail}</p>
							<div className="hf-out">
								<b>Что проектирую на этом шаге:</b>
								<span>{current.deliverable}</span>
							</div>
						</div>
					</div>

					<div className="hf-asset">
						<div className="hf-scene">
							<div className="hf-sheet back" aria-hidden="true" />
							<div className="hf-sheet mid" aria-hidden="true" />
							<div className="hf-doc">
								<div className="hf-doc-top">
									<span className="hf-doc-pill">{c.scheme.badge}</span>
									<span className="hf-doc-live">7 дней</span>
								</div>
								<h3>{c.scheme.docTitle}</h3>
								<p className="hf-doc-sub">{c.scheme.docSub}</p>
								<ul className="hf-layers">
									{c.scheme.layers.map((l) => (
										<li key={l.k}>
											<b>{l.k}</b>
											<span>{l.v}</span>
										</li>
									))}
								</ul>
							</div>
						</div>
						<div className="hf-asset-copy">
							<h3>{c.scheme.title}</h3>
							<p>{c.scheme.text}</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
