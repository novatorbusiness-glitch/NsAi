import Link from "next/link";
import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

// Экран 1: Hero с архитектурным чертежом связей (от разрозненных точек входа к единой системе продаж).
export default function Hero() {
	const c = home.hero;
	return (
		<section className="home-hero">
			<div className="home-arch" aria-hidden="true">
				<svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice">
					{/* Тонкие направляющие архитектуры: разрозненные входы -> логические узлы -> результат */}
					<path className="ha-line" d="M -40,120 C 260,120 420,250 740,250 C 1020,250 1180,170 1480,170" />
					<path className="ha-line" d="M -40,340 C 310,340 460,250 740,250 C 1020,250 1200,360 1480,360" />
					<path className="ha-line" d="M -40,490 C 340,490 520,390 860,390 C 1140,390 1280,260 1480,260" />

					{/* Бегущие изумрудные импульсы по маршрутам системы */}
					<path className="ha-pulse p1" d="M -40,120 C 260,120 420,250 740,250 C 1020,250 1180,170 1480,170" />
					<path className="ha-pulse p2" d="M -40,340 C 310,340 460,250 740,250 C 1020,250 1200,360 1480,360" />
					<path className="ha-pulse p3" d="M -40,490 C 340,490 520,390 860,390 C 1140,390 1280,260 1480,260" />

					{/* Узлы связки на фоне */}
					<g className="ha-nodes">
						<circle cx="740" cy="250" r="5" />
						<circle cx="740" cy="250" r="16" className="ha-ring" />
						<circle cx="860" cy="390" r="4" />
						<circle cx="1160" cy="210" r="4" />
						<circle cx="1220" cy="340" r="5" />
						<circle cx="1220" cy="340" r="14" className="ha-ring" />
					</g>
				</svg>
			</div>
			<div className="wrap home-wrap">
				<div className="home-role">
					<img className="home-avatar" src="/images/site/ilya-avatar.jpg" alt="Илья Новицкий" width={56} height={56} />
					<span className="home-pill">{c.pill}</span>
				</div>
				<h1 className="home-h1"><Rich t={c.h1} /></h1>
				<p className="home-h1-sub">{c.sub}</p>
				<div className="home-facts">
					{c.facts.map((f) =>
						"href" in f && f.href ? (
							<Link key={f.text} className="home-fact" href={f.href}>
								<b>{f.num}</b>
								<span>{f.text}</span>
							</Link>
						) : (
							<div key={f.text} className="home-fact">
								<b>{f.num}</b>
								<span>{f.text}</span>
							</div>
						),
					)}
				</div>
				<div className="home-cards">
					{c.cards.map((card) =>
						"href" in card && card.href ? (
							<a key={card.tag} className="home-card home-card-link" href={card.href}>
								<span className="home-tag">{card.tag}</span>
								<h2>{card.title}</h2>
								<p><Rich t={card.text} /></p>
							</a>
						) : (
							<article key={card.tag} className="home-card">
								<span className="home-tag">{card.tag}</span>
								<h2>{card.title}</h2>
								<p><Rich t={card.text} /></p>
							</article>
						),
					)}
				</div>
				<div className="home-cta">
					<a className="home-btn-p" href={c.primaryHref} target="_blank" rel="noopener noreferrer" data-direct="1" data-goal="cta_start">
						{c.primaryCta}
					</a>
					<Link className="home-btn-s" href={c.secondaryHref}>
						{c.secondaryCta}
					</Link>
				</div>
				<p className="home-subnote">
					{c.subNoteBefore}
					<a href="#strategy">{c.subNoteLink}</a>
					{c.subNoteAfter}
				</p>
			</div>
		</section>
	);
}
