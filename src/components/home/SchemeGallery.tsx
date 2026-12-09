import Link from "next/link";
import "./SchemeGallery.css";

const SCHEMES = [
	{
		src: "/images/site/scheme-club.jpg",
		w: 1000,
		h: 744,
		tag: "Клуб по подписке",
		result: "17 млн ₽ за 8 месяцев",
		note: "Ветвления, тарифы, продления и CRM",
	},
	{
		src: "/images/site/scheme-autowebinar.jpg",
		w: 1000,
		h: 411,
		tag: "Автовебинарная воронка",
		result: "6 млн ₽",
		note: "Прогрев, эфир и серия дожима",
	},
	{
		src: "/images/site/scheme-leadmagnet.jpg",
		w: 1000,
		h: 530,
		tag: "Лид-магнитная воронка",
		result: "12 000 в бота · 3 500 в канал",
		note: "Выдача магнита и сотни продаж первого недорогого продукта",
	},
	{
		src: "/images/site/scheme-webinar.jpg",
		w: 1000,
		h: 570,
		tag: "Вебинарная воронка",
		result: "Полный цикл до оплат",
		note: "Касания до вебинара, доходимость и продажи",
	},
];

// Кольцевая галерея реальных схем воронок (размыты детали клиентов, видна архитектура и цифры).
export default function SchemeGallery() {
	const track = [...SCHEMES, ...SCHEMES];
	return (
		<section className="sg-sec" aria-label="Схемы воронок">
			<div className="wrap">
				<div className="sg-head">
					<span className="sg-label">03 / РЕАЛЬНЫЕ СХЕМЫ В РАБОТЕ</span>
					<h2>Реальные схемы воронок, которые уже принесли деньги</h2>
					<p>Внутрянку и детали клиентов мы размыли, а реальные цифры оставили. Хочешь увидеть всю систему целиком или разобрать, какая связка сработает у тебя?</p>
					<div className="home-cta" style={{ marginTop: 18 }}>
						<Link className="home-btn-s" href="/materialy">
							Забрать карту-навигатор и схемы бесплатно →
						</Link>
					</div>
				</div>
				<div className="sg-marquee">
					<div className="sg-track">
						{track.map((item, idx) => (
							<figure className="sg-card" key={`${item.src}-${idx}`} aria-hidden={idx >= SCHEMES.length}>
								<div className="sg-img-wrap">
									<img src={item.src} width={item.w} height={item.h} alt={`${item.tag}, ${item.result}`} loading="lazy" decoding="async" />
									<span className="sg-pill">{item.tag}</span>
								</div>
								<figcaption className="sg-cap">
									<b>{item.result}</b>
									<span>{item.note}</span>
								</figcaption>
							</figure>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
