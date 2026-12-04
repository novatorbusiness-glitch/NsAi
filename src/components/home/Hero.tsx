import Link from "next/link";
import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

// Экран 1: Hero с плавными многослойными SVG-волнами и выделением смыслов.
export default function Hero() {
	const c = home.hero;
	return (
		<section className="home-hero">
			<div className="home-waves" aria-hidden="true">
				<svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="hw w1">
					<path d="M0,192 C240,120 480,260 720,180 C960,100 1200,240 1440,170 L1440,320 L0,320 Z" />
				</svg>
				<svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="hw w2">
					<path d="M0,210 C320,270 620,130 920,200 C1140,250 1300,160 1440,195 L1440,320 L0,320 Z" />
				</svg>
				<svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="hw w3">
					<path d="M0,235 C280,175 560,275 860,210 C1120,155 1280,245 1440,220 L1440,320 L0,320 Z" />
				</svg>
			</div>
			<div className="wrap home-wrap">
				<div className="home-role">
					<span className="home-pill">{c.pill}</span>
				</div>
				<h1 className="home-h1">{c.h1}</h1>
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
					{c.cards.map((card) => (
						<article key={card.tag} className="home-card">
							<span className="home-tag">{card.tag}</span>
							<h2>{card.title}</h2>
							<p><Rich t={card.text} /></p>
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
