import Link from "next/link";
import { home } from "@content/pages/home";

// Изолированный одноэкранный Hero (декабрь 2026) на точном позиционировании.
export default function Hero() {
	const c = home.hero;
	return (
		<section className="home-hero">
			<div className="wrap home-wrap">
				<div className="home-role">
					<span className="home-pill">{c.pill}</span>
				</div>
				<h1 className="home-h1">{c.h1}</h1>
				<div className="home-facts">
					{c.facts.map((f) =>
						"href" in f && f.href ? (
							<Link key={f.text} className="home-fact" href={f.href}>
								<span>{f.text}</span>
							</Link>
						) : (
							<div key={f.text} className="home-fact">
								<span>{f.text}</span>
							</div>
						),
					)}
				</div>
				<div className="home-cards">
					{c.cards.map((card) => (
						<article key={card.tag} className="home-card">
							<span className="home-tag">{card.tag}</span>
							<h2>{card.title}</h2>
							<p>{card.text}</p>
						</article>
					))}
				</div>
				<div className="home-cta">
					<a className="home-btn-p" href={c.primaryHref} target="_blank" rel="noopener noreferrer" data-direct="1" data-goal="cta_start">
						{c.primaryCta}
					</a>
					<Link className="home-btn-s" href={c.secondaryHref}>
						{c.secondaryCta}
					</Link>
				</div>
			</div>
		</section>
	);
}
