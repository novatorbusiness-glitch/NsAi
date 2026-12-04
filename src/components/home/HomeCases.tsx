import Link from "next/link";
import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

function CaseViz({ kind }: { kind: string }) {
	if (kind === "growth") {
		return (
			<svg className="hc-viz" viewBox="0 0 220 44" aria-hidden="true">
				<path d="M4,38 C45,36 72,30 104,24 C140,17 175,10 216,4" fill="none" stroke="#2fb58a" strokeWidth="2.2" />
				<path d="M4,38 C45,36 72,30 104,24 C140,17 175,10 216,4 L216,44 L4,44 Z" fill="rgba(47,181,138,0.14)" />
				<circle cx="216" cy="4" r="3.5" fill="#7fd3b6" />
			</svg>
		);
	}
	if (kind === "bars") {
		const heights = [10, 15, 22, 30, 38];
		return (
			<svg className="hc-viz" viewBox="0 0 220 44" aria-hidden="true">
				{heights.map((h, i) => (
					<rect
						key={h}
						x={i * 44 + 4}
						y={42 - h}
						width="28"
						height={h}
						rx="4"
						fill={i === heights.length - 1 ? "#2fb58a" : "rgba(127,211,182,0.24)"}
					/>
				))}
			</svg>
		);
	}
	return (
		<svg className="hc-viz" viewBox="0 0 220 44" aria-hidden="true">
			<polyline points="4,34 46,30 88,33 130,16 172,20 216,6" fill="none" stroke="#7fd3b6" strokeWidth="2.2" />
			<circle cx="130" cy="16" r="3" fill="#2fb58a" />
			<circle cx="216" cy="6" r="3.5" fill="#7fd3b6" />
		</svg>
	);
}

function CustomViz({ kind }: { kind: string }) {
	if (kind === "ltv") {
		return (
			<div className="cviz cviz-ltv" aria-hidden="true">
				<span>LTV</span>
				<i />
				<b>+10 клиенток</b>
			</div>
		);
	}
	if (kind === "radar") {
		return (
			<div className="cviz cviz-radar" aria-hidden="true">
				<span className="cr-ring" />
				<span className="cr-dot" />
				<b>Запрос → Лид</b>
			</div>
		);
	}
	return (
		<div className="cviz cviz-nodes" aria-hidden="true">
			<span>Звонки</span>
			<i />
			<span>Отчёты</span>
			<i />
			<span>Доска</span>
		</div>
	);
}

// Экран 3: открытые денежные цифры с индивидуальными графиками + кастомные ИИ-решения.
export default function HomeCases() {
	const c = home.cases;
	return (
		<section className="home-sec home-cases-sec">
			<div className="wrap home-wrap">
				<div className="home-head">
					<span className="home-tag">{c.label}</span>
					<h2><Rich t={c.h2} /></h2>
					<p><Rich t={c.lead} /></p>
				</div>

				<div className="hc-metrics">
					{c.items.map((item) => (
						<article key={item.tag} className="hc-metric">
							<span className="hc-tag">{item.tag}</span>
							<div className="hc-num">{item.num}</div>
							<p className="hc-sub">{item.sub}</p>
							<CaseViz kind={item.viz} />
							<p className="hc-text"><Rich t={item.text} /></p>
						</article>
					))}
				</div>

				<div className="hcust">
					<div className="hcust-head">
						<span className="home-tag">{c.customLabel}</span>
						<h3><Rich t={c.customTitle} /></h3>
					</div>
					<div className="hcust-grid">
						{c.custom.map((item) => (
							<article key={item.name} className="hcust-item">
								<CustomViz kind={item.viz} />
								<span className="hcust-tag">{item.tag}</span>
								<h4>{item.name}</h4>
								<p><Rich t={item.text} /></p>
							</article>
						))}
					</div>
				</div>

				<div className="hc-more">
					<Link className="home-btn-s" href={c.ctaHref}>
						{c.cta}
					</Link>
				</div>
			</div>
		</section>
	);
}
