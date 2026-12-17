"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type ColorVal = "red" | "amber" | "green";
type StageKey = "zero" | "live";
type ModelKey = "club" | "mid" | "high";

const VALID_CODES = ["RENTGEN", "РЕНТГЕН"];
const STORAGE_KEY = "rg_saas_unlocked_v1";

interface PointItem {
	id: string;
	short: string;
	title: string;
	q: string;
	red: string;
	amber: string;
	green: string;
	cost: string;
	fix: string;
}

const POINTS: PointItem[] = [
	{
		id: "offer",
		short: "Вход",
		title: "1. Предложение на входе и попадание в задачу",
		q: "Понятно ли с первого экрана, какую конкретную задачу и кому решает продукт?",
		red: "Говоришь про фичи сервиса, программу уроков или «уютное комьюнити», но непонятно, какой конкретный результат получит человек.",
		amber: "Задача описана слишком широко («для всех, кто хочет расти»), без конкретной подпотребности и понятного результата.",
		green: "Сразу ясно, для кого продукт, какую боль закрывает и что человек получит уже на первом шаге.",
		cost: "Любой трафик уходит сразу, и создаётся иллюзия, что сервис, обучение или клуб никому не нужен.",
		fix: "Выбери 1 узкую подпотребность и перепиши первый экран словами живых клиентов, а не автора или разработчика.",
	},
	{
		id: "model",
		short: "Модель",
		title: "2. Модель воронки под твой формат и средний чек",
		q: "Совпадает ли механика продажи с ценой и сложностью твоего IT-сервиса, обучения или клуба?",
		red: "Связка скопирована с чужой ниши (дорогой B2B или флагман продаёшь кнопкой в лоб, или ради подписки за 2 500 ₽ зовёшь всех на созвон).",
		amber: "Модель в целом верная, но внутри слишком много лишних шагов, на которых люди остывают.",
		green: "Путь до оплаты точно совпадает с чеком, сложностью продукта и уровнем готовности клиента.",
		cost: "Либо сжигаешь время на ручных созвонах при мелком чеке, либо получаешь тишину на крупном.",
		fix: "Сверь свой проект с 3 моделями в Шаге 2 ниже и убери всё лишнее до первой оплаты.",
	},
	{
		id: "bridge",
		short: "Мостик",
		title: "3. Мостик от первого касания до первой оплаты",
		q: "Доводит ли триал (IT), бесплатный урок (онлайн-школа) или гостевой вход (клуб) до ощутимого результата?",
		red: "Человек зашёл, потыкал пустой интерфейс, открыл вводный ролик или чат и закрыл. К первому результату его никто не довёл.",
		amber: "Онбординг, триал или эфир есть, но до реального «вау-результата» на своей задаче доходит меньше трети.",
		green: "Пользователь быстро получает результат на своей задаче и сразу видит понятный шаг к оплате или подписке.",
		cost: "Ты платишь за привлечение, серверы, контент и токены, а до оплаты доходят единицы.",
		fix: "Убери лишние шаги на входе и доведи человека до 1 ощутимого результата до экрана оплаты.",
	},
	{
		id: "channel",
		short: "Клиенты",
		title: "4. Источник первых 20–50 платящих клиентов",
		q: "Есть ли повторяемый канал притока целевых людей каждую неделю, а не разовые всплески?",
		red: "Всё держится на знакомых, сарафане, старой базе или случайных запусках по настроению.",
		amber: "Есть 1 канал, но непонятно, какие заходы приводят именно платящих, а не просто просмотры.",
		green: "Есть 1–2 стабильных канала (контент, блогеры, партнёры, разборы), которые дают целевых каждую неделю.",
		cost: "Проект зависит от случайности, а разработка, команда и контент продолжают съедать деньги каждый месяц.",
		fix: "Прокликай 5–10 воронок сильных проектов из твоей модели и выбери 1 повторяемый канал на ближайшие 14 дней.",
	},
	{
		id: "followup",
		short: "Дожим",
		title: "5. Дожим ушедших и регулярные продления",
		q: "Что происходит с теми, кто спросил цену, ушёл с триала/вебинара или подошёл к продлению подписки?",
		red: "Человек замолчал или не продлил месяц, и контакт на этом обрывается навсегда.",
		amber: "Иногда пишешь вручную тем, кого вспомнил, без системы дожима и возврата спящей базы.",
		green: "Работает короткая мягкая цепочка касаний (пример, кейс, ответ на сомнение) и сценарий продлений.",
		cost: "До половины тёплых лидов остывают, а в клубах и подписках отток съедает всю прибыль от нового трафика.",
		fix: "Поставь 3 коротких касания после триала, эфира или вопроса о цене: живой пример → кейс → простой вопрос «актуально ещё?».",
	},
];

const MODEL_DATA: Record<
	ModelKey,
	{
		label: string;
		example: string;
		steps: [string, string, string][];
		nuance: string;
	}
> = {
	club: {
		label: "Клуб по подписке или простой сервис / бот (до 5 000 ₽/мес)",
		example: "Примеры: закрытый клуб по подписке, бот монтажа Reels (~2 000 ₽)",
		steps: [
			["01", "Блогер / нативка", "Поток целевых людей"],
			["02", "Telegram-бот", "Мгновенный вход"],
			["03", "1-й тест или польза", "Попробовал руками"],
			["04", "Подписка и продления", "Регулярный кэшфлоу"],
		],
		nuance:
			"Важный нюанс: здесь решают быстрый первый результат без созвонов и система продлений. В простом сервисе даже не обязателен личный бренд.",
	},
	mid: {
		label: "SaaS / ИИ-инструмент или онлайн-обучение (5 000–35 000 ₽)",
		example: "Примеры: Claude, Antigravity, Kimi, онлайн-практикум или курс",
		steps: [
			["01", "Точечный вход", "Под конкретную боль"],
			["02", "Триал или практикум", "Проверка на своей задаче"],
			["03", "Вау-результат", "«Это реально работает»"],
			["04", "Оплата / подписка", "Переход без давления"],
		],
		nuance:
			"Важный нюанс: сразу в лоб не берут. Продукт или обучение продают себя сами, когда человек получил первый ощутимый результат на своих данных.",
	},
	high: {
		label: "Сложный B2B-софт, внедрение или флагманская программа (от 100 000 ₽)",
		example: "Примеры: amoCRM, Bitrix24, корпоративное обучение, наставничество",
		steps: [
			["01", "Разборы / конференции", "Смыслы и масштаб"],
			["02", "Партнёры / база", "Сеть и доверие"],
			["03", "Демо или диагностика", "Расчёт на цифрах клиента"],
			["04", "Внедрение / флагман", "Высокий чек"],
		],
		nuance:
			"Важный нюанс: в лоб с лендинга такой чек не покупают, пока у человека или компании нет ясного понимания, зачем менять текущие процессы.",
	},
};

const STAGES: Record<StageKey, { label: string; note: string }> = {
	zero: {
		label: "Продаж пока 0 (прототип, запуск нового курса или клуба)",
		note: "Не строй сложного бота. Пройди Точки 1 и 3 ниже, сделай живой прототип или первый поток и иди к живым людям за первыми разговорами и оплатами.",
	},
	live: {
		label: "Первые оплаты есть (или проект дотируется из другого бизнеса)",
		note: "Проходи все 5 точек по порядку, сверяй модель под свой формат и чек и забирай план правок на ближайшие 7 дней.",
	},
};

const XS = [62, 174, 286, 398, 510];

function formatRub(val: number) {
	return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
}

export default function RentgenClient() {
	const [unlocked, setUnlocked] = useState(false);
	const [unlockedFromBot, setUnlockedFromBot] = useState(false);
	const [codeInput, setCodeInput] = useState("");
	const [codeError, setCodeError] = useState("");
	const [stage, setStage] = useState<StageKey>("live");
	const [model, setModel] = useState<ModelKey>("mid");
	const [points, setPoints] = useState<Record<string, ColorVal>>({});
	const [avgCheck, setAvgCheck] = useState(15000);
	const [prodInput, setProdInput] = useState("");
	const [trafficInput, setTrafficInput] = useState("");
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const key = (params.get("key") || "").trim().toUpperCase();
		if (VALID_CODES.includes(key)) {
			setUnlocked(true);
			setUnlockedFromBot(true);
			try {
				window.localStorage.setItem(STORAGE_KEY, "1");
			} catch {
				// ignore storage errors
			}
			return;
		}
		try {
			if (window.localStorage.getItem(STORAGE_KEY) === "1") {
				setUnlocked(true);
			}
		} catch {
			// ignore storage errors
		}
	}, []);

	function handleCodeSubmit(e: React.FormEvent) {
		e.preventDefault();
		const normalized = codeInput.trim().toUpperCase();
		if (VALID_CODES.includes(normalized)) {
			setCodeError("");
			setUnlocked(true);
			try {
				window.localStorage.setItem(STORAGE_KEY, "1");
			} catch {
				// ignore storage errors
			}
		} else {
			setCodeError("Код не подошёл. Забери бесплатный код в Telegram-боте ниже.");
		}
	}

	function setPointColor(id: string, val: ColorVal) {
		setPoints((prev) => ({ ...prev, [id]: val }));
	}

	function fillDemo() {
		setPoints({
			offer: "amber",
			model: "green",
			bridge: "red",
			channel: "amber",
			followup: "red",
		});
	}

	const stats = useMemo(() => {
		let score = 0;
		let answered = 0;
		const reds: PointItem[] = [];
		const ambers: PointItem[] = [];
		for (const p of POINTS) {
			const v = points[p.id];
			if (!v) continue;
			answered++;
			if (v === "green") score += 20;
			if (v === "amber") {
				score += 10;
				ambers.push(p);
			}
			if (v === "red") reds.push(p);
		}
		const firstRedIdx = POINTS.findIndex((p) => points[p.id] === "red");
		return { score, answered, reds, ambers, firstRedIdx };
	}, [points]);

	const repairInfo = useMemo(() => {
		const priorityOrder = ["offer", "model", "bridge", "followup", "channel"];
		const toFix = priorityOrder
			.map((id) => POINTS.find((p) => p.id === id)!)
			.filter((p) => points[p.id] === "red" || points[p.id] === "amber");

		if (toFix.length === 0) {
			return {
				label: "Базовый порядок ремонта",
				body: "1) Входное предложение → 2) Модель под формат и чек → 3) Мостик до первой оплаты → 4) Дожим и продления → 5) Трафик.",
			};
		}
		const chain = toFix.map((p, i) => `${i + 1}) ${p.title.replace(/^\d+\.\s*/, "")}`).join(" → ");
		const warn =
			points.offer === "red" || points.model === "red"
				? " Пока красная Точка 1 или 2, трафик не масштабируй."
				: "";
		return {
			label: "Твой персональный порядок ремонта на 7 дней",
			body: `${chain}.${warn}`,
		};
	}, [points]);

	const promptText = useMemo(() => {
		const prod = prodInput.trim() || "[опиши свой IT-продукт, онлайн-школу или клуб и средний чек в 1 строку]";
		const traffic = trafficInput.trim() || "[откуда сейчас приходят люди]";
		const redList = stats.reds.length ? stats.reds.map((p) => p.title).join("; ") : "пока не отмечены";
		const amberList = stats.ambers.length ? stats.ambers.map((p) => p.title).join("; ") : "пока не отмечены";
		return `Действуй как практик по системам продаж и пути клиента (CJM) для IT-продуктов, онлайн-школ и клубов по подписке. Без общих советов и воды.

Вот вводные по моему проекту:
1. Продукт (IT / онлайн-школа / клуб) и чек: ${prod}
2. Стадия: ${STAGES[stage].label}
3. Модель продаж по формату и чеку: ${MODEL_DATA[model].label}
4. Откуда сейчас приходят люди: ${traffic}
5. Красные точки (главные дыры): ${redList}
6. Жёлтые точки: ${amberList}

Сделай 3 вещи:
1) Назови 1 главную точку, из-за которой я сейчас теряю больше всего оплат или продлений, и объясни почему именно она первая.
2) Распиши конкретный план правок на 7 дней (по 1 понятному действию в день), который можно сделать без переписывания продукта или записи новых модулей.
3) Дай 3 точных вопроса к моим первым пользователям, ученикам или участникам, чтобы собрать их живые слова и переписать входное предложение.`;
	}, [prodInput, trafficInput, stage, model, stats.reds, stats.ambers]);

	const tgConsultHref = useMemo(() => {
		const text = stats.reds.length
			? `РАЗБОР. Модель: ${MODEL_DATA[model].label}. Красные точки: ${stats.reds.map((p) => p.short).join(", ")}. Хочу разобрать за 15 минут.`
			: `РАЗБОР. Модель: ${MODEL_DATA[model].label}. Прошёл светофор, хочу разобрать путь клиента за 15 минут.`;
		return `https://t.me/ilya_novator?text=${encodeURIComponent(text)}`;
	}, [model, stats.reds]);

	function handleCopyPrompt() {
		navigator.clipboard.writeText(promptText).then(() => {
			setCopied(true);
			setTimeout(() => setCopied(false), 2500);
		});
	}

	if (!unlocked) {
		return (
			<div className="rg-root">
				<section className="rg-gate">
					<div className="rg-gate-card">
						<svg
							width="64"
							height="64"
							viewBox="0 0 64 64"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							style={{ margin: "0 auto 6px", display: "block" }}
						>
							<rect x="20" y="6" width="24" height="52" rx="12" fill="#0f172a" stroke="#0f172a" strokeWidth="2" />
							<circle cx="32" cy="19" r="5" fill="#dc2626" />
							<circle cx="32" cy="32" r="5" fill="#f59e0b" />
							<circle cx="32" cy="45" r="5" fill="#10b981" />
						</svg>
						<div className="rg-eyebrow" style={{ marginBottom: 6 }}>
							Закрытый инструмент · IT, онлайн-школы и клубы
						</div>
						<h1>Как за 10 минут найти, где твой IT-продукт, онлайн-школа или клуб теряет оплаты</h1>
						<p>
							Интерактивная статья со светофором 5 точек отвала, 3 моделями продаж по формату и чеку и AI-промптом на
							план правок за 7 дней.
						</p>

						<form onSubmit={handleCodeSubmit}>
							<input
								className="rg-gate-input"
								type="text"
								placeholder="ВВЕДИ КОД ДОСТУПА"
								value={codeInput}
								onChange={(e) => setCodeInput(e.target.value)}
								autoComplete="off"
							/>
							<div className="rg-gate-error">{codeError}</div>
							<button type="submit" className="rg-btn-primary" style={{ width: "100%" }}>
								Открыть инструмент
							</button>
						</form>

						<p style={{ fontSize: 12.5, color: "var(--rg-muted)", margin: "16px 0 10px" }}>
							Нет кода? Выдаю бесплатно в боте за 5 секунд
						</p>
						<a
							className="rg-btn-secondary"
							style={{ width: "100%" }}
							href="https://t.me/ilya_novator_bot?start=m_saas"
							target="_blank"
							rel="noopener noreferrer"
							data-direct="1"
							data-goal="rentgen_gate_bot"
						>
							Забрать код в @ilya_novator_bot ↗
						</a>
					</div>
				</section>
			</div>
		);
	}

	const curModel = MODEL_DATA[model];
	const healthColor = stats.reds.length > 0 ? "#dc2626" : stats.ambers.length > 0 ? "#d97706" : "#059669";
	const revBefore = avgCheck * 5;
	const revAfter = avgCheck * 20;
	const revGap = revAfter - revBefore;

	return (
		<div className="rg-root">
			<article className="rg-article">
				{unlockedFromBot && (
					<div className="rg-unlocked-banner">
						<span>Доступ открыт автоматически по ссылке из Telegram-бота</span>
						<span className="rg-mono">KEY: RENTGEN</span>
					</div>
				)}

				<header className="rg-top">
					<div className="rg-brand-line">
						<span className="rg-live-dot" />
						Илья Новицкий · Системы продаж для IT, онлайн-школ и клубов
					</div>
					<div>Чтение и диагностика: 10 минут</div>
				</header>

				<div className="rg-eyebrow">Рабочий разбор для IT-продуктов, онлайн-школ и клубов</div>
				<h1 className="rg-title">Как за 10 минут найти, где твой IT-продукт, онлайн-школа или клуб теряет оплаты</h1>
				<p className="rg-sub">
					Светофор 5 точек отвала + матрица 3 моделей продаж + AI-промпт на план правок за 7 дней
				</p>

				{/* Усиление 1: Боль = презентация (Хормози) */}
				<p className="rg-prose">
					Знакомая картина. Сервис уже работает, курс записан, клуб открыт. Те, кто зашли внутрь, вроде хвалят и
					говорят, что полезно. А в конце месяца открываешь выписку, и оплаты не отбивают ни твоё время, ни команду,
					ни разработку. Хуже всего, когда этот проект приходится каждый месяц дотировать из другого твоего бизнеса.
				</p>
				<p className="rg-prose">
					В этот момент включается самый дорогой рефлекс. Идёшь к разработчикам, в нейросеть или к команде, получаешь
					список «давай добавим ещё фичу, запишем новый модуль и проведём ещё пару эфиров». Тратишь ещё месяц, а
					оплаты остаются на том же месте.
				</p>
				<p className="rg-prose">
					Потому что деньги теряются не внутри продукта. Они утекают в 5 конкретных точках между первым касанием,
					первой оплатой и продлением. Ниже честный маршрут на 10 минут: найдёшь свои красные зоны, посчитаешь потери
					и заберёшь готовый план правок на неделю.
				</p>

				{/* SVG №1: Продукт vs дырявая воронка */}
				<figure className="rg-figure">
					<svg viewBox="0 0 720 245" fill="none" xmlns="http://www.w3.org/2000/svg">
						<g>
							<rect x="12" y="10" width="196" height="48" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
							<circle cx="96" cy="66" r="3.5" fill="#cbd5e1" />
							<circle cx="102" cy="75" r="2.2" fill="#cbd5e1" />
							<text x="110" y="30" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="700" fill="#334155">
								«Добавлю ещё фичу / урок,
							</text>
							<text x="110" y="46" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="700" fill="#334155">
								и точно пойдут оплаты»
							</text>

							<g stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
								<path d="M58 148 v46 M58 164 h26 M84 164 v30" stroke="#94a3b8" strokeWidth="2" />
								<circle cx="88" cy="100" r="14" fill="#ffffff" />
								<circle cx="92" cy="98" r="1.3" fill="#0f172a" stroke="none" />
								<circle cx="97" cy="98" r="1.3" fill="#0f172a" stroke="none" />
								<path d="M91 105 c2.5 1.5 5 1.5 7 0" strokeWidth="1.6" />
								<path d="M86 114 Q78 136 80 158" />
								<path d="M84 126 Q104 138 124 138" />
								<path d="M82 132 Q100 143 118 142" />
								<path d="M80 158 L104 160 L108 194" />
								<path d="M112 146 h74" strokeWidth="2.4" />
								<path d="M174 146 v48" stroke="#94a3b8" strokeWidth="2" />
								<path d="M126 146 h32 L166 120 h-26 L132 146" fill="#ecfdf5" stroke="#0f172a" strokeWidth="2.2" />
							</g>
							<path d="M158 108 l3-7 M167 112 l6-4 M170 122 h7" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
							<text x="110" y="222" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" fill="#64748b">
								Фокус на доработке продукта
							</text>
						</g>

						<path d="M214 128 h32" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
						<path d="M240 122 L248 128 L240 134" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

						<g>
							<text x="298" y="20" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#0f172a">
								Вход / Трафик
							</text>
							{[276, 298, 320].map((cx, i) => (
								<g key={cx} stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round">
									<circle cx={cx} cy={36 + (i === 1 ? -4 : 0)} r="4.5" fill="#ffffff" />
									<path d={`M${cx - 6} ${50 + (i === 1 ? -4 : 0)} Q${cx} ${42 + (i === 1 ? -4 : 0)} ${cx + 6} ${50 + (i === 1 ? -4 : 0)}`} />
								</g>
							))}

							<path d="M261 62 L335 62 L318 113 L552 113 L552 139 L294 139 Z" fill="#ffffff" opacity="0.85" />
							<path
								d="M258 60 L338 60 L320 112 L552 112 M552 140 L292 140 L258 60"
								fill="none"
								stroke="#0f172a"
								strokeWidth="2.4"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>

							<path d="M298 66 L298 126 L588 126" stroke="#10b981" strokeWidth="3" strokeLinecap="round" className="rg-flow-line" />
							<path d="M582 120 L590 126 L582 132" stroke="#10b981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

							{[336, 384, 432, 480, 528].map((hx, idx) => (
								<g key={hx}>
									<circle cx={hx} cy="140" r="8" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.8" />
									<text x={hx} y="144" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="9.5" fontWeight="800" fill="#dc2626">
										{idx + 1}
									</text>
									<g className="rg-leak-drop" style={{ animationDelay: `${idx * 0.28}s` }}>
										<circle cx={hx} cy="166" r="8.5" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
										<text x={hx} y="170" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10.5" fontWeight="800" fill="#dc2626">
											₽
										</text>
									</g>
								</g>
							))}

							<text x="432" y="210" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#dc2626">
								Оплаты утекают в 5 точках пути
							</text>
						</g>

						<g>
							<path d="M602 104 L684 104 L672 154 L614 154 Z" fill="#ecfdf5" stroke="#059669" strokeWidth="2.4" strokeLinejoin="round" />
							<circle cx="643" cy="133" r="11" fill="#ffffff" stroke="#059669" strokeWidth="1.8" />
							<text x="643" y="137" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="800" fill="#059669">
								₽
							</text>
							<text x="643" y="176" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12.5" fontWeight="800" fill="#059669">
								Оплаты
							</text>
							<text x="643" y="193" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11" fill="#64748b">
								доходят единицы
							</text>
						</g>
					</svg>
					<figcaption className="rg-figure-cap">
						Пока в пути клиента открыты 2–3 дыры, новые фичи, уроки и трафик просто проливаются мимо кассы.
					</figcaption>
				</figure>

				{/* Усиление 2: Уравнение ценности + SVG №2 (Весы ценности по Хормози) */}
				<section className="rg-chapter" style={{ marginTop: 32 }}>
					<div className="rg-chapter-kicker">Почему сильные продукты не покупают</div>
					<h2>Клиент взвешивает не количество твоих фич и уроков</h2>
					<p className="rg-prose">
						В голове у покупателя всегда работают простые весы. На одной чаше результат, который он хочет получить, и
						вера в то, что у него получится. На другой время ожидания, сложность и страх зря потратить деньги.
					</p>
					<p className="rg-prose">
						Большинство IT-продуктов, онлайн-школ и клубов годами досыпают в левую чашу: дописывают функции, добавляют
						20 новых уроков и 4 эфира в неделю. Но пока правую чашу перетягивают непонятный вход, долгий путь до
						первого результата и тишина после вопроса о цене, человек просто закрывает вкладку.
					</p>

					{/* SVG №2: Весы ценности в стиле Хормози */}
					<figure className="rg-figure">
						<svg viewBox="0 0 720 240" fill="none" xmlns="http://www.w3.org/2000/svg">
							{/* Стойка весов */}
							<path d="M360 198 v-116 M312 198 h96" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />
							<polygon points="360,74 352,88 368,88" fill="#0f172a" />

							{/* Наклонённая перекладина (правая чаша тяжело перевешивает вниз) */}
							<line x1="170" y1="74" x2="550" y2="118" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />

							{/* Левая чаша (высоко) */}
							<g>
								<line x1="170" y1="74" x2="128" y2="132" stroke="#64748b" strokeWidth="1.8" />
								<line x1="170" y1="74" x2="212" y2="132" stroke="#64748b" strokeWidth="1.8" />
								<path d="M116 132 h108 c-6 14 -18 20 -54 20 c-36 0 -48 -6 -54 -20 Z" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
								{/* Кубики "Фичи", "Уроки", "Эфиры" */}
								<rect x="128" y="106" width="40" height="24" rx="5" fill="#ffffff" stroke="#059669" strokeWidth="1.8" />
								<text x="148" y="122" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="800" fill="#047857">Фичи</text>
								<rect x="172" y="106" width="42" height="24" rx="5" fill="#ffffff" stroke="#059669" strokeWidth="1.8" />
								<text x="193" y="122" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="800" fill="#047857">Уроки</text>
								<rect x="148" y="80" width="46" height="24" rx="5" fill="#ffffff" stroke="#059669" strokeWidth="1.8" />
								<text x="171" y="96" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="800" fill="#047857">Эфиры</text>

								<text x="170" y="178" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#047857">
									Накачивают продукт
								</text>
								<text x="170" y="194" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11" fill="#64748b">
									(чаша всё равно лёгкая)
								</text>
							</g>

							{/* Правая чаша (тяжело внизу) */}
							<g>
								<line x1="550" y1="118" x2="504" y2="174" stroke="#64748b" strokeWidth="1.8" />
								<line x1="550" y1="118" x2="596" y2="174" stroke="#64748b" strokeWidth="1.8" />
								<path d="M490 174 h120 c-6 14 -20 20 -60 20 c-40 0 -54 -6 -60 -20 Z" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.2" />
								{/* Тяжёлая гиря "Время + Сложность + Страх" */}
								<path d="M500 172 L512 124 h76 L600 172 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="2" strokeLinejoin="round" />
								<path d="M536 124 c0 -12 28 -12 28 0" stroke="#991b1b" strokeWidth="2.4" fill="none" />
								<text x="550" y="144" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10.5" fontWeight="800" fill="#ffffff">ВРЕМЯ</text>
								<text x="550" y="159" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="9.2" fontWeight="700" fill="#fecaca">СТРАХ · ТРЕНИЕ</text>

								<text x="550" y="218" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#dc2626">
									Перевешивает и стопорит оплату
								</text>
							</g>

							{/* Маленький человечек-клиент смотрит на весы и чешет голову */}
							<g stroke="#0f172a" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
								<circle cx="56" cy="128" r="11" fill="#ffffff" />
								<circle cx="60" cy="126" r="1.2" fill="#0f172a" stroke="none" />
								<path d="M56 139 v32 M56 171 l-9 26 M56 171 l9 26 M56 149 l-12 -14 l6 -8 M56 149 l12 10" />
							</g>
							<text x="56" y="106" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="15" fontWeight="800" fill="#dc2626">?</text>
						</svg>
						<figcaption className="rg-figure-cap">
							Оплаты вырастают в 2–3 раза, когда ты снимаешь гирю справа (режешь время до результата и трение), а не досыпаешь фичи слева.
						</figcaption>
					</figure>
				</section>

				{/* Развилка по стадии */}
				<p className="rg-prose" style={{ marginBottom: 10 }}>
					<strong>Отметь свою стадию сейчас</strong> (это подтянется в AI-промпт внизу):
				</p>
				<div className="rg-stage-switch">
					<button
						type="button"
						className={`rg-stage-pill ${stage === "zero" ? "active" : ""}`}
						onClick={() => setStage("zero")}
					>
						Продаж пока 0 (прототип / запуск)
					</button>
					<button
						type="button"
						className={`rg-stage-pill ${stage === "live" ? "active" : ""}`}
						onClick={() => setStage("live")}
					>
						Первые оплаты есть (или проект дотируется из другого бизнеса)
					</button>
				</div>
				<div className="rg-stage-note">{STAGES[stage].note}</div>

				{/* ГЛАВА 1 · СВЕТОФОР И ПУЛЬС */}
				<section className="rg-chapter">
					<div className="rg-chapter-kicker">Шаг 1 · Диагноз (5 минут)</div>
					<h2>Светофор 5 точек отвала</h2>
					<p className="rg-prose">
						Прокликай цвет для каждого узла ниже. Живая схема сразу покажет, где именно обрывается поток оплат, сколько
						стоит промедление и что поправить своими руками уже сегодня.
					</p>

					<div className="rg-dash">
						<div className="rg-dash-head">
							<div className="rg-dash-title">Пульс твоей воронки в реальном времени</div>
							<div className="rg-health-wrap">
								<div className="rg-health-bar">
									<div className="rg-health-fill" style={{ width: `${stats.score}%`, background: healthColor }} />
								</div>
								<div className="rg-health-num">{stats.score} / 100</div>
							</div>
						</div>

						<div className="rg-dash-grid">
							<svg viewBox="0 0 84 148" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 76, margin: "0 auto" }}>
								<rect x="14" y="6" width="56" height="122" rx="20" fill="#0f172a" />
								<rect x="37" y="128" width="10" height="18" rx="3" fill="#475569" />
								<circle
									cx="42"
									cy="34"
									r="14"
									fill="#dc2626"
									opacity={stats.reds.length > 0 ? 0.6 : 0}
									className={stats.reds.length > 0 ? "rg-pulse-ring-red" : ""}
								/>
								<circle cx="42" cy="34" r="13" fill={stats.reds.length > 0 ? "#dc2626" : "#334155"} />
								<circle
									cx="42"
									cy="67"
									r="13"
									fill={stats.reds.length === 0 && stats.ambers.length > 0 ? "#f59e0b" : "#334155"}
								/>
								<circle
									cx="42"
									cy="100"
									r="13"
									fill={stats.answered === 5 && stats.reds.length === 0 && stats.ambers.length === 0 ? "#10b981" : "#334155"}
								/>
							</svg>

							<svg viewBox="0 0 572 132" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto" }}>
								{[0, 1, 2, 3].map((i) => {
									const blocked = stats.firstRedIdx !== -1 && i >= stats.firstRedIdx;
									return (
										<line
											key={i}
											x1={XS[i] + 22}
											y1={54}
											x2={XS[i + 1] - 22}
											y2={54}
											stroke={blocked ? "#cbd5e1" : "#10b981"}
											strokeWidth="3"
											strokeLinecap="round"
											className={blocked ? "" : "rg-flow-line"}
										/>
									);
								})}

								{POINTS.map((p, idx) => {
									const cur = points[p.id];
									const x = XS[idx];
									const fill = cur === "red" ? "#fef2f2" : cur === "amber" ? "#fffbeb" : cur === "green" ? "#ecfdf5" : "#ffffff";
									const stroke = cur === "red" ? "#dc2626" : cur === "amber" ? "#d97706" : cur === "green" ? "#059669" : "#cbd5e1";
									const textCol = cur === "red" ? "#dc2626" : cur === "amber" ? "#d97706" : cur === "green" ? "#059669" : "#64748b";
									return (
										<g key={p.id}>
											{cur === "red" && (
												<>
													<circle cx={x} cy={54} r="22" fill="#dc2626" className="rg-pulse-ring-red" />
													<g className="rg-leak-drop">
														<path
															d={`M${x} 80 v14 M${x - 4} 90 L${x} 95 L${x + 4} 90`}
															stroke="#dc2626"
															strokeWidth="2"
															strokeLinecap="round"
															strokeLinejoin="round"
														/>
													</g>
													<text x={x} y={118} textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10.5" fontWeight="800" fill="#dc2626">
														Утечка
													</text>
												</>
											)}
											<circle cx={x} cy={54} r="20" fill={fill} stroke={stroke} strokeWidth="2.5" />
											<text x={x} y={59} textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="800" fill={textCol}>
												{idx + 1}
											</text>
											<text x={x} y={20} textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" fill="#334155">
												{p.short}
											</text>
										</g>
									);
								})}
							</svg>
						</div>

						<div className="rg-dash-caption">
							<span>
								{stats.answered === 0
									? "Отметь хотя бы одну точку ниже, чтобы схема ожила."
									: stats.reds.length > 0
										? `Отмечено ${stats.answered} из 5 · Найдено красных точек: ${stats.reds.length}. Поток тормозит на узле №${stats.firstRedIdx + 1}.`
										: stats.ambers.length > 0
											? `Отмечено ${stats.answered} из 5 · Критических дыр нет, есть ${stats.ambers.length} точки роста.`
											: `Отмечено ${stats.answered} из 5 · Все отмеченные узлы в зелёной зоне.`}
							</span>
							<button type="button" className="rg-example-link" onClick={fillDemo}>
								Показать пример заполнения
							</button>
						</div>
					</div>

					<div>
						{POINTS.map((p) => {
							const cur = points[p.id];
							const detailText = cur === "red" ? p.red : cur === "amber" ? p.amber : cur === "green" ? p.green : "";
							return (
								<div key={p.id} className="rg-point-row">
									<div className="rg-point-header">
										<div className="rg-point-info">
											<h3 className="rg-point-name">{p.title}</h3>
											<p className="rg-point-q">{p.q}</p>
										</div>
										<div className="rg-traffic-pills">
											<button
												type="button"
												className={`rg-t-pill ${cur === "red" ? "active-red" : ""}`}
												onClick={() => setPointColor(p.id, "red")}
											>
												<span className="rg-t-dot red" />
												Красный
											</button>
											<button
												type="button"
												className={`rg-t-pill ${cur === "amber" ? "active-amber" : ""}`}
												onClick={() => setPointColor(p.id, "amber")}
											>
												<span className="rg-t-dot amber" />
												Жёлтый
											</button>
											<button
												type="button"
												className={`rg-t-pill ${cur === "green" ? "active-green" : ""}`}
												onClick={() => setPointColor(p.id, "green")}
											>
												<span className="rg-t-dot green" />
												Зелёный
											</button>
										</div>
									</div>

									{cur && (
										<div className={`rg-point-detail is-${cur}`}>
											<p className="rg-detail-line">
												<strong>Сейчас:</strong> {detailText}
											</p>
											{cur === "red" || cur === "amber" ? (
												<>
													<p className="rg-detail-line">
														<strong>Цена промедления:</strong> {p.cost}
													</p>
													<p className="rg-detail-line">
														<strong>Первый шаг своими руками:</strong> {p.fix}
													</p>
												</>
											) : (
												<p className="rg-detail-line">
													<strong>Отлично:</strong> этот узел не тормозит оплаты, иди к следующему.
												</p>
											)}
										</div>
									)}
								</div>
							);
						})}
					</div>

					{/* Усиление 3: Математика на салфетке (×4 без нового трафика) + SVG №3 + ползунок чека */}
					<div className="rg-math-card">
						<div className="rg-chapter-kicker" style={{ marginBottom: 4 }}>
							Математика на салфетке
						</div>
						<h3 style={{ margin: "0 0 8px", fontSize: 20, lineHeight: 1.25 }}>
							Сколько денег остаётся на столе с тех же 1 000 заходов
						</h3>
						<p style={{ margin: "0 0 16px", fontSize: 14.5, color: "var(--rg-ink-2)" }}>
							Не нужно вливать новый бюджет в рекламу, чтобы вырасти. Подкрути всего 2 точки (вход и мостик до первой
							оплаты) и посмотри, что происходит на твоём среднем чеке:
						</p>

						{/* SVG №3: Две лестницы конверсии Было / Стало */}
						<svg viewBox="0 0 680 148" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto", marginBottom: 18 }}>
							{/* Левая воронка (Было) */}
							<text x="150" y="18" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#64748b">
								СЕЙЧАС (2 дыры открыты)
							</text>
							<rect x="20" y="30" width="260" height="24" rx="6" fill="#e2e8f0" />
							<text x="150" y="46" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="700" fill="#334155">1 000 заходов</text>

							<rect x="66" y="64" width="168" height="24" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.5" />
							<text x="150" y="80" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="700" fill="#991b1b">5% → 50 в тест / эфир</text>

							<rect x="115" y="98" width="70" height="26" rx="6" fill="#dc2626" />
							<text x="150" y="115" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#ffffff">5 оплат</text>

							{/* Стрелка x4 по центру */}
							<path d="M306 78 h56" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" className="rg-flow-line" />
							<path d="M356 71 L365 78 L356 85" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
							<rect x="314" y="42" width="44" height="24" rx="999" fill="#059669" />
							<text x="336" y="58" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#ffffff">×4</text>

							{/* Правая воронка (Стало) */}
							<text x="530" y="18" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#047857">
								ПОСЛЕ РЕМОНТА 2 ТОЧЕК
							</text>
							<rect x="400" y="30" width="260" height="24" rx="6" fill="#e2e8f0" />
							<text x="530" y="46" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="700" fill="#334155">Те же 1 000 заходов</text>

							<rect x="435" y="64" width="190" height="24" rx="6" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1.5" />
							<text x="530" y="80" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="700" fill="#047857">10% → 100 в тест / эфир</text>

							<rect x="465" y="98" width="130" height="26" rx="6" fill="#059669" />
							<text x="530" y="115" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#ffffff">20% → 20 оплат</text>
						</svg>

						<div className="rg-math-slider-row">
							<label htmlFor="rg-check-slider">Подвинь под свой средний чек:</label>
							<span className="rg-math-check-val">{formatRub(avgCheck)}</span>
						</div>
						<input
							id="rg-check-slider"
							className="rg-range"
							type="range"
							min={2000}
							max={150000}
							step={1000}
							value={avgCheck}
							onChange={(e) => setAvgCheck(Number(e.target.value))}
						/>

						<div className="rg-math-cols">
							<div className="rg-math-col">
								<div className="rg-mc-tag">Сейчас (5 оплат)</div>
								<div className="rg-mc-num">{formatRub(revBefore)}</div>
								<div className="rg-mc-sub">с каждой 1 000 целевых заходов</div>
							</div>
							<div className="rg-math-col after">
								<div className="rg-mc-tag">После правки 2 узлов (20 оплат)</div>
								<div className="rg-mc-num">{formatRub(revAfter)}</div>
								<div className="rg-mc-sub">без +1 ₽ дополнительного рекламного бюджета</div>
							</div>
						</div>

						<div className="rg-math-gap">
							Разница на том же трафике: <strong>{formatRub(revGap)}</strong> остаются на столе, пока эти две точки красные.
						</div>
					</div>
				</section>

				{/* ГЛАВА 2 · 3 МОДЕЛИ ПРОДАЖ */}
				<section className="rg-chapter">
					<div className="rg-chapter-kicker">Шаг 2 · Архитектура под формат и чек (2 минуты)</div>
					<h2>Не бывает одной «волшебной воронки»</h2>
					<p className="rg-prose">
						Механика продаж всегда зависит от формата, среднего чека и того, понимает ли человек ценность сразу. Выбери
						свою модель ниже, чтобы она подставилась в твой AI-промпт.
					</p>

					<div className="rg-model-tabs">
						<button
							type="button"
							className={`rg-model-tab ${model === "club" ? "active" : ""}`}
							onClick={() => setModel("club")}
						>
							<div className="rg-mt-price">До 5 000 ₽/мес</div>
							<div className="rg-mt-name">Клуб или простой сервис</div>
						</button>
						<button
							type="button"
							className={`rg-model-tab ${model === "mid" ? "active" : ""}`}
							onClick={() => setModel("mid")}
						>
							<div className="rg-mt-price">5 000–35 000 ₽</div>
							<div className="rg-mt-name">SaaS или онлайн-школа</div>
						</button>
						<button
							type="button"
							className={`rg-model-tab ${model === "high" ? "active" : ""}`}
							onClick={() => setModel("high")}
						>
							<div className="rg-mt-price">От 100 000 ₽</div>
							<div className="rg-mt-name">B2B-софт / флагман</div>
						</button>
					</div>

					<div className="rg-model-stage">
						<div className="rg-model-ex">{curModel.example}</div>
						<div className="rg-flow-steps">
							{curModel.steps.map((s, idx) => (
								<div key={s[0]} className={`rg-f-step ${idx === 3 ? "final" : ""}`}>
									<div className="rg-f-num">{s[0]}</div>
									<div className="rg-f-title">{s[1]}</div>
									<div className="rg-f-sub">{s[2]}</div>
								</div>
							))}
						</div>
						<p className="rg-model-nuance">{curModel.nuance}</p>
					</div>

					{/* Усиление 4: 2 реальные живые врезки в цифрах */}
					<p className="rg-prose" style={{ marginBottom: 8 }}>
						<strong>Как это сработало вживую на реальных проектах:</strong>
					</p>
					<div className="rg-cases-grid">
						<div className="rg-case-card">
							<div className="rg-case-num">17 млн ₽</div>
							<div className="rg-case-tag">Закрытый клуб по подписке · за 8 месяцев</div>
							<p>
								Не стали продавать «доступ в чат с эфирами». Выстроили понятный вход, доведение до первого результата и
								автоматические сценарии продлений и возврата участников.
							</p>
						</div>
						<div className="rg-case-card">
							<div className="rg-case-num">300 заявок/мес</div>
							<div className="rg-case-tag">Новый IT-сервис · 7 656 обращений за 4 мес</div>
							<p>
								У основателя был рабочий бизнес, но новый сервис не выходил в рынок. Собрали два двигателя: контент с
								переливом в бота и поток заявок на интеграции для партнёров в CRM.
							</p>
						</div>
					</div>

					<p className="rg-prose" style={{ marginBottom: 6 }}>
						<strong>И три базовых состояния покупателя, которые важно знать до любого бота:</strong>
					</p>

					<div className="rg-subseg-list">
						<div className="rg-subseg-item">
							<svg className="rg-subseg-icon" viewBox="0 0 56 56" fill="none" stroke="#0f172a" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
								<rect x="4" y="4" width="48" height="48" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
								<rect x="12" y="13" width="18" height="30" rx="2.5" fill="#ffffff" />
								<path d="M21 13v30 M12 28h18" />
								<path d="M33 21c4 0 6-2 10-2 M33 28c5 0 7-2 11-2 M33 35c4 0 6-2 9-2" stroke="#059669" />
							</svg>
							<h4>«Дует пластиковое окно»</h4>
							<p>
								Проблема горит прямо сейчас (нужна CRM до понедельника или срочно закрыть навык). Долгий прогрев не
								нужен: клиент сравнивает 3–5 вариантов по цене, срокам и доверию.
							</p>
						</div>

						<div className="rg-subseg-item">
							<svg className="rg-subseg-icon" viewBox="0 0 56 56" fill="none" stroke="#0f172a" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
								<rect x="4" y="4" width="48" height="48" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
								<circle cx="18" cy="18" r="4.5" fill="#ffffff" />
								<path d="M18 22.5v11 M18 33.5l-4 9 M18 33.5l4 9 M18 26l7-2.5" />
								<path d="M29 28l13-9 M29 28h14 M29 28l13 9" stroke="#059669" />
							</svg>
							<h4>«Хочу похудеть»</h4>
							<p>
								Никто не просыпается с мыслью «куплю SaaS или вступлю в клуб». Сначала человек чувствует дискомфорт,
								затем выбирает формат (самому, сервис, курс или клуб) и только потом ищет продукт.
							</p>
						</div>

						<div className="rg-subseg-item">
							<svg className="rg-subseg-icon" viewBox="0 0 56 56" fill="none" stroke="#0f172a" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
								<rect x="4" y="4" width="48" height="48" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
								<circle cx="28" cy="17" r="5" fill="#ffffff" />
								<path d="M28 22v6 M28 28L17 38 M28 28L39 38" />
								<circle cx="16" cy="40" r="4" fill="#ecfdf5" stroke="#059669" />
								<circle cx="40" cy="40" r="4" fill="#fef2f2" stroke="#dc2626" />
							</svg>
							<h4>«Чистая голова»</h4>
							<p>
								Базовая тема одна, а задачи разные (как в шампуне: убрать перхоть или добавить объём). В IT, обучении и
								клубе «выйти на первые оплаты» и «выстроить масштаб» требуют разных слов на входе.
							</p>
						</div>
					</div>
				</section>

				{/* ТЁМНАЯ КОНТРАСТНАЯ ВСТАВКА */}
				<section className="rg-dark-band">
					<div className="rg-dark-kicker">Шаг 3 · Порядок ремонта и роль AI</div>
					<h2>Что чинить первым и почему AI даёт максимум после живых слов</h2>

					<div className="rg-repair-box">
						<div className="rg-rh-label">{repairInfo.label}</div>
						<div className="rg-rh-body">{repairInfo.body}</div>
					</div>

					<p>
						AI блестяще собирает ветки, тексты и ботов за пару часов. Но решение о покупке у живого человека рождается не
						из алгоритма, а из этой цепочки:
					</p>

					<div className="rg-dark-chain">
						<div className="rg-dc-node">
							<div className="rg-dc-num">01</div>
							<div className="rg-dc-title">Смысл</div>
							<div className="rg-dc-sub">Точный триггер на входе</div>
						</div>
						<div className="rg-dc-node">
							<div className="rg-dc-num">02</div>
							<div className="rg-dc-title">Мысль + чувство</div>
							<div className="rg-dc-sub">Живой отклик внутри человека</div>
						</div>
						<div className="rg-dc-node">
							<div className="rg-dc-num">03</div>
							<div className="rg-dc-title">Интерпретация</div>
							<div className="rg-dc-sub">«О, это прямо про меня»</div>
						</div>
						<div className="rg-dc-node win">
							<div className="rg-dc-num">04</div>
							<div className="rg-dc-title">Покупка</div>
							<div className="rg-dc-sub">Осознанное желание оплатить</div>
						</div>
					</div>

					<p style={{ marginBottom: 18 }}>
						Поэтому сначала ты фиксируешь живые слова клиентов и свои красные точки выше, а затем отдаёшь их нейросети на
						упаковку и масштаб 24/7.
					</p>

					<div className="rg-dark-formula">
						Хороший продукт решает конкретную понятную проблему. Хорошее предложение показывает его сильные стороны
						нужным людям. <span>Если не покупают, продаёшь либо не то, либо не тем.</span>
					</div>
				</section>

				{/* ГЛАВА 4 · AI-ПРОМПТ */}
				<section className="rg-chapter" style={{ borderTop: "none", paddingTop: 10, marginTop: 12 }}>
					<div className="rg-chapter-kicker">Шаг 4 · Инструмент (2 минуты)</div>
					<h2>Готовый AI-промпт «План правок на 7 дней»</h2>
					<p className="rg-prose">
						Промпт уже собрал твою стадию, модель продаж и отмеченные точки светофора. При желании допиши пару слов о
						проекте, нажми кнопку и отдай в ChatGPT или Claude.
					</p>

					<div className="rg-inputs-row">
						<div className="rg-field">
							<label htmlFor="rg-prod">Продукт (IT / онлайн-школа / клуб) и чек (необязательно)</label>
							<input
								id="rg-prod"
								type="text"
								placeholder="Например: закрытый клуб по подписке, 3 900 ₽/мес"
								value={prodInput}
								onChange={(e) => setProdInput(e.target.value)}
							/>
						</div>
						<div className="rg-field">
							<label htmlFor="rg-traffic">Откуда сейчас идут люди (необязательно)</label>
							<input
								id="rg-traffic"
								type="text"
								placeholder="Например: Threads, Telegram-канал и сарафан"
								value={trafficInput}
								onChange={(e) => setTrafficInput(e.target.value)}
							/>
						</div>
					</div>

					<div className="rg-prompt-box rg-mono">{promptText}</div>

					<div className="rg-prompt-actions">
						<button type="button" className="rg-btn-primary" onClick={handleCopyPrompt}>
							Скопировать готовый промпт
						</button>
						{copied && <span className="rg-copy-status">Скопировано в буфер ✓</span>}
					</div>
				</section>

				{/* Усиление 5: Честная развилка «Два пути» + SVG №4 + Финал по Шагу 7 Хормози */}
				<section className="rg-chapter">
					<div className="rg-chapter-kicker">Что делать дальше</div>
					<h2>У тебя сейчас два нормальных пути</h2>

					{/* SVG №4: Развилка «Два пути» в стиле Хормози */}
					<figure className="rg-figure" style={{ marginTop: 18, marginBottom: 22 }}>
						<svg viewBox="0 0 700 205" fill="none" xmlns="http://www.w3.org/2000/svg">
							{/* Человечек слева на старте */}
							<g stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
								<circle cx="54" cy="86" r="11" fill="#ffffff" />
								<circle cx="58" cy="84" r="1.2" fill="#0f172a" stroke="none" />
								<path d="M54 97 v34 M54 131 l-9 26 M54 131 l9 26 M54 108 l15 -6 M54 108 l-10 12" />
							</g>
							<text x="54" y="178" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="800" fill="#334155">
								Ты сейчас
							</text>

							{/* Верхний путь: длинная кочковатая тропа (Сам 3-6 мес) */}
							<path
								d="M92 98 C150 38, 220 90, 290 46 C360 12, 430 78, 520 44 C560 32, 588 52, 608 72"
								stroke="#94a3b8"
								strokeWidth="2.4"
								strokeDasharray="6 6"
								fill="none"
							/>
							<rect x="210" y="14" width="260" height="28" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
							<text x="340" y="32" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="700" fill="#64748b">
								Путь 1 · Сам через тесты (3–6 мес)
							</text>

							{/* Нижний путь: прямой мост через реку (15-мин разбор) */}
							{/* Река / разрыв по центру */}
							<path d="M312 152 Q340 142 368 152 T424 152" stroke="#93c5fd" strokeWidth="2.4" fill="none" />
							<path d="M322 164 Q346 156 370 164 T416 164" stroke="#bfdbfe" strokeWidth="2" fill="none" />

							{/* Прямой зелёный мост */}
							<path d="M96 122 L592 122" stroke="#059669" strokeWidth="3.2" strokeLinecap="round" className="rg-flow-line" />
							<path d="M584 115 L594 122 L584 129" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

							<rect x="200" y="102" width="280" height="30" rx="15" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
							<text x="340" y="121" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11.5" fontWeight="800" fill="#047857">
								Путь 2 · Взгляд со стороны за 15 мин
							</text>

							{/* Финиш справа: стабильные оплаты */}
							<g>
								<circle cx="644" cy="112" r="24" fill="#ecfdf5" stroke="#059669" strokeWidth="2.4" />
								<text x="644" y="118" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="18" fontWeight="800" fill="#059669">
									₽
								</text>
								<text x="644" y="156" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#047857">
									Стабильные
								</text>
								<text x="644" y="172" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="800" fill="#047857">
									оплаты
								</text>
							</g>
						</svg>
					</figure>

					<div className="rg-paths-grid">
						<div className="rg-path-card">
							<h4>Путь 1 · Внедрить самому</h4>
							<p>
								У тебя уже есть светофор, порядок ремонта, готовый AI-промпт на 7 дней и бесплатная книга
								«Нейро-воронка». Спокойно бери и докручивай своими руками.
							</p>
						</div>
						<div className="rg-path-card fast">
							<h4>Путь 2 · Срезать месяцы проб</h4>
							<p>
								Изнутри проекта всегда есть 2–3 слепые зоны, которые не видно самому. За 15 минут вживую пройдёмся по
								твоим красным точкам, и ты уйдёшь с ясным планом первого шага.
							</p>
						</div>
					</div>
				</section>

				{/* ФИНАЛ ПО ШАГУ 7 ХОРМОЗИ */}
				<section className="rg-final-box" style={{ marginTop: 24 }}>
					<div className="rg-deficit-pill">
						<span className="rg-live-dot" />
						До 3 бесплатных разборов в неделю
					</div>
					<h2>Хочешь разобрать свои красные точки вживую со стороны?</h2>
					<p>
						Напиши мне в личку слово «РАЗБОР». Я беру до 3 бесплатных 15-минутных разборов в неделю, потому что сначала
						сам руками прохожу твой продукт, воронку и переписки глазами холодного клиента. Кнопка ниже сразу подставит
						твои отмеченные точки.
					</p>
					<a
						className="rg-btn-primary"
						href={tgConsultHref}
						target="_blank"
						rel="noopener noreferrer"
						data-direct="1"
						data-goal="rentgen_consult"
					>
						Написать «РАЗБОР» в @Ilya_novator ↗
					</a>
				</section>

				<div className="rg-footer-bar">
					<div>
						Книга бесплатно: <Link href="/book">ilya-novitsky.ru/book</Link> · Другие материалы:{" "}
						<Link href="/materialy">/materialy</Link> · Дневник:{" "}
						<a href="https://t.me/lowcortisol_ai" target="_blank" rel="noopener noreferrer">
							@lowcortisol_ai
						</a>
					</div>
					<button
						type="button"
						className="rg-btn-secondary"
						style={{ padding: "8px 14px", fontSize: 13 }}
						onClick={() => window.print()}
					>
						Сохранить в PDF
					</button>
				</div>
			</article>
		</div>
	);
}
