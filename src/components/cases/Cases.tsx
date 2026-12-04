import Rich from "@/components/ui/Rich";
import { keisy } from "@content/pages/keisy";

function CaseSpark({ viz }: { viz?: string }) {
	if (!viz) return null;
	if (viz === "growth") {
		return (
			<svg className="kc-viz" viewBox="0 0 220 36" aria-hidden="true">
				<path d="M4,32 C50,29 88,22 128,15 C166,9 194,5 216,3" fill="none" stroke="#2fb58a" strokeWidth="2.2" />
				<path d="M4,32 C50,29 88,22 128,15 C166,9 194,5 216,3 L216,36 L4,36 Z" fill="rgba(47,181,138,0.14)" />
				<circle cx="216" cy="3" r="3" fill="#7fd3b6" />
			</svg>
		);
	}
	if (viz === "bars") {
		return (
			<svg className="kc-viz" viewBox="0 0 220 36" aria-hidden="true">
				{[8, 13, 19, 26, 32].map((h, i) => (
					<rect key={h} x={i * 44 + 4} y={34 - h} width="28" height={h} rx="4" fill={i === 4 ? "#2fb58a" : "rgba(127,211,182,0.24)"} />
				))}
			</svg>
		);
	}
	return (
		<svg className="kc-viz" viewBox="0 0 220 36" aria-hidden="true">
			<polyline points="4,28 46,24 88,27 130,13 172,16 216,5" fill="none" stroke="#7fd3b6" strokeWidth="2.2" />
			<circle cx="216" cy="5" r="3" fill="#7fd3b6" />
		</svg>
	);
}

// 01 · Единая сетка всех 8 кейсов (без деления на ключевые/отрасли).
export default function Cases() {
	const c = keisy.cases;
	const l = c.labels;
	return (
		<section id="cases" className="keisy-sec">
			<div className="wrap">
				<div className="khead">
					<span className="ktag">{c.num} / {c.label}</span>
					<h2><Rich t={c.h2} /></h2>
					<p><Rich t={c.lead} /></p>
				</div>
				<div className="kcards">
					{c.items.map((k) => (
						<article className="kc" key={k.area}>
							<p className="kc-a">{k.area}</p>
							<h3>{k.title}</h3>
							<p className="kc-n"><b>{k.num}</b><span>{k.outcome}</span></p>
							<CaseSpark viz={"viz" in k ? k.viz : undefined} />
							<details>
								<summary>{c.more}</summary>
								<dl>
									<dt>{l.task}</dt><dd><Rich t={k.task} /></dd>
									<dt>{l.decision}</dt><dd><Rich t={k.decision} /></dd>
									<dt>{l.role}</dt><dd><Rich t={k.role} /></dd>
								</dl>
							</details>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
