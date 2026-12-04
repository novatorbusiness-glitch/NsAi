import { home } from "@content/pages/home";

// Переходный одноэкранный Hero (декабрь 2026): бейдж, заголовок, подзаголовок, 2 карточки форматов и CTA в Telegram.
export default function Hero() {
	const c = home.hero;
	return (
		<section className="hero hero-one">
			<div className="wrap hero-inner">
				<div className="role"><span className="pill">{c.pill}</span></div>
				<h1>{c.h1}</h1>
				<p className="lead">{c.lead}</p>
				<div className="hero-cards">
					{c.cards.map((card) => (
						<article key={card.title} className="hero-card">
							<h2>{card.title}</h2>
							<p>{card.text}</p>
						</article>
					))}
				</div>
				<div className="cta-row">
					<a className="btn p" href={c.ctaHref} target="_blank" rel="noopener noreferrer" data-direct="1" data-goal="cta_start">
						{c.cta}
					</a>
				</div>
			</div>
		</section>
	);
}
