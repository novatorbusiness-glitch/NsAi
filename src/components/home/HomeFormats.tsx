import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

function StepMiniViz({ type }: { type: string }) {
	if (type === "plan") {
		return (
			<svg className="hf-viz" viewBox="0 0 220 56" aria-hidden="true">
				<circle cx="24" cy="14" r="4" fill="#6ee7b7" opacity="0.55" />
				<circle cx="24" cy="42" r="4" fill="#6ee7b7" opacity="0.55" />
				<circle cx="56" cy="28" r="4.5" fill="#34d399" opacity="0.8" />
				<path d="M 28,15 L 52,27 M 28,41 L 52,29 M 61,28 L 112,28" stroke="#2fb58a" strokeWidth="1.6" strokeDasharray="3 3" />
				<rect x="112" y="13" width="90" height="30" rx="8" fill="rgba(47,181,138,0.16)" stroke="rgba(127,211,182,0.5)" strokeWidth="1.2" />
				<text x="157" y="32" textAnchor="middle" fill="#eef5f2" fontSize="11" fontWeight="700">Карта роста</text>
			</svg>
		);
	}
	if (type === "funnel") {
		return (
			<svg className="hf-viz" viewBox="0 0 220 56" aria-hidden="true">
				<rect x="10" y="14" width="48" height="28" rx="7" fill="rgba(47,181,138,0.12)" stroke="rgba(127,211,182,0.35)" />
				<text x="34" y="32" textAnchor="middle" fill="#b9c7c2" fontSize="10" fontWeight="600">Трафик</text>
				<path d="M 59,28 L 76,28" stroke="#2fb58a" strokeWidth="1.6" />
				<rect x="78" y="14" width="52" height="28" rx="7" fill="rgba(47,181,138,0.18)" stroke="rgba(127,211,182,0.45)" />
				<text x="104" y="32" textAnchor="middle" fill="#eef5f2" fontSize="10" fontWeight="600">Бот</text>
				<path d="M 131,28 L 148,28" stroke="#2fb58a" strokeWidth="1.6" />
				<rect x="150" y="14" width="58" height="28" rx="7" fill="rgba(47,181,138,0.28)" stroke="#34d399" />
				<text x="179" y="32" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">Оплата</text>
			</svg>
		);
	}
	return (
		<svg className="hf-viz" viewBox="0 0 220 56" aria-hidden="true">
			<rect x="12" y="10" width="56" height="16" rx="5" fill="rgba(47,181,138,0.12)" stroke="rgba(127,211,182,0.3)" />
			<text x="40" y="21" textAnchor="middle" fill="#b9c7c2" fontSize="9" fontWeight="600">Звонки</text>
			<rect x="12" y="31" width="56" height="16" rx="5" fill="rgba(47,181,138,0.12)" stroke="rgba(127,211,182,0.3)" />
			<text x="40" y="42" textAnchor="middle" fill="#b9c7c2" fontSize="9" fontWeight="600">База</text>
			<path d="M 70,18 L 106,28 M 70,39 L 106,28" stroke="#2fb58a" strokeWidth="1.5" />
			<rect x="108" y="12" width="98" height="32" rx="9" fill="rgba(47,181,138,0.22)" stroke="#34d399" />
			<text x="157" y="32" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">ИИ-агенты</text>
		</svg>
	);
}

// Визуальный маршрут работы: 01 План роста → 02 Готовая воронка → 03 ИИ-сервисы.
export default function HomeFormats() {
	const c = home.formats;
	return (
		<section className="home-sec home-formats-sec" aria-labelledby="home-formats-title">
			<div className="wrap home-wrap">
				<div className="home-head">
					<span className="home-tag">{c.label}</span>
					<h2 id="home-formats-title"><Rich t={c.h2} /></h2>
					<p><Rich t={c.lead} /></p>
				</div>
				<div className="hf-path">
					{c.cards.map((card, i) => {
						const body = (
							<>
								<div className="hf-top">
									<span className="home-tag">{card.tag}</span>
									{i < c.cards.length - 1 && <span className="hf-arrow" aria-hidden="true">→</span>}
								</div>
								<StepMiniViz type={card.viz} />
								<h3>{card.title}</h3>
								<p className="hf-summary"><Rich t={card.text} /></p>
								<ul className="hf-bullets">
									{card.bullets.map((b) => (
										<li key={b}>{b}</li>
									))}
								</ul>
							</>
						);

						return "href" in card && card.href ? (
							<a key={card.tag} className="home-card hf-step home-card-link" href={card.href}>
								{body}
							</a>
						) : (
							<article key={card.tag} className="home-card hf-step">
								{body}
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}
