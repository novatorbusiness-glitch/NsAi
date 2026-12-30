"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const VALID_CODES = ["AI5", "АИ5", "AI5LAB", "CALC"];
const STORAGE_KEY = "calc_ai5_unlocked_v1";
const WEEKS_PER_MONTH = 4.3;
const AI_SAVE_RATIO = 0.7;

type ProfileKey = "expert" | "freelancer" | "founder";

const PROFILES: { key: ProfileKey; label: string }[] = [
	{ key: "expert", label: "Эксперт / консультант" },
	{ key: "freelancer", label: "Фрилансер" },
	{ key: "founder", label: "Предприниматель / малая команда" },
];

const RATE_CHIPS = [1500, 3000, 5000, 10000];

interface TaskDef {
	id: string;
	label: string;
	defaultHours: number;
}

interface DeptDef {
	id: string;
	num: string;
	name: string;
	short: string;
	roles: [string, string];
	effect: string;
	tasks: TaskDef[];
}

const DEPARTMENTS: DeptDef[] = [
	{
		id: "pack",
		num: "01",
		name: "Упаковка и смыслы",
		short: "Упаковка",
		roles: ["Маркетолог-стратег", "Методолог"],
		effect: "Ускоряют сборку офферов, лендингов, презентаций, кейсов и продуктовой линейки",
		tasks: [
			{ id: "pack_offers", label: "Офферы, заголовки, тексты лендингов и сайтов", defaultHours: 1.5 },
			{ id: "pack_cases", label: "Презентации, упаковка кейсов и портфолио", defaultHours: 1 },
			{ id: "pack_lineup", label: "Продуктовая линейка, программы и тарифы", defaultHours: 0.5 },
			{ id: "pack_research", label: "Анализ конкурентов, ЦА и распаковка смыслов", defaultHours: 0.5 },
		],
	},
	{
		id: "traffic",
		num: "02",
		name: "Трафик и контент",
		short: "Трафик",
		roles: ["Копирайтер", "Специалист по трафику и видео"],
		effect: "Переводят 1 мысль в контент-план, посты, сценарии и адаптации под все площадки",
		tasks: [
			{ id: "traffic_plan", label: "Придумывание тем, контент-план и рубрики", defaultHours: 1.5 },
			{ id: "traffic_posts", label: "Написание постов, статей и веток (TG, Threads, TenChat, Дзен)", defaultHours: 3 },
			{ id: "traffic_video", label: "Сценарии для Reels, Shorts, YouTube и эфиров", defaultHours: 1.5 },
			{ id: "traffic_adapt", label: "Адаптация под разные площадки и обложки/визуалы", defaultHours: 1.5 },
			{ id: "traffic_outreach", label: "Комментинг, поиск площадок, партнёров и блогеров", defaultHours: 0 },
		],
	},
	{
		id: "sales",
		num: "03",
		name: "Продажи и переписки",
		short: "Продажи",
		roles: ["Менеджер по продажам", "Специалист по клиентам"],
		effect: "Готовят персональные КП за минуты, ускоряют переписки и дожимают «подумаю»",
		tasks: [
			{ id: "sales_kp", label: "Подготовка индивидуальных КП и расчётов под клиента", defaultHours: 2 },
			{ id: "sales_inbox", label: "Ответы на входящие и переписки в мессенджерах", defaultHours: 2 },
			{ id: "sales_followup", label: "Дожим тех, кто сказал «подумаю», и разбор возражений", defaultHours: 1.5 },
			{ id: "sales_calls", label: "Подготовка к созвонам и разбор записей/итогов встреч", defaultHours: 0.5 },
		],
	},
	{
		id: "ops",
		num: "04",
		name: "Операционка и контроль",
		short: "Операционка",
		roles: ["Личный ассистент", "Контролёр качества"],
		effect: "Собирают план недели, конспекты и сводки, проверяют тексты и задачи по чек-листу",
		tasks: [
			{ id: "ops_plan", label: "Планирование недели, приоритизация и трекер задач", defaultHours: 1.5 },
			{ id: "ops_notes", label: "Конспекты встреч, сводки, отчёты и таблицы", defaultHours: 1.5 },
			{ id: "ops_qa", label: "Ручная вычитка, правка текстов и контроль подрядчиков", defaultHours: 1 },
			{ id: "ops_kb", label: "Ведение базы знаний, документов и инструкций", defaultHours: 0 },
		],
	},
	{
		id: "auto",
		num: "05",
		name: "Автоматизация и возня с ИИ",
		short: "Автоматизация",
		roles: ["Разработчик-автоматизатор", "Архитектор"],
		effect: "Убирают повторный ввод контекста в новых чатах и связывают таблицы, ботов и CRM",
		tasks: [
			{ id: "auto_context", label: "Объяснять нейросетям контекст бизнеса с нуля в новых чатах", defaultHours: 2 },
			{ id: "auto_transfer", label: "Ручной перенос данных между таблицами, ботами и CRM", defaultHours: 1 },
			{ id: "auto_scripts", label: "Сборка и починка рассылок, ботов и мелких скриптов", defaultHours: 0 },
		],
	},
];

function buildInitialHours(): Record<string, number> {
	const map: Record<string, number> = {};
	for (const d of DEPARTMENTS) {
		for (const t of d.tasks) {
			map[t.id] = t.defaultHours;
		}
	}
	return map;
}

function buildZeroHours(): Record<string, number> {
	const map: Record<string, number> = {};
	for (const d of DEPARTMENTS) {
		for (const t of d.tasks) {
			map[t.id] = 0;
		}
	}
	return map;
}

function clampHours(val: number, max = 12): number {
	return Math.max(0, Math.min(max, Math.round(val * 2) / 2));
}

function formatNum(val: number): string {
	return Math.round(val)
		.toString()
		.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function formatHours(val: number): string {
	const rounded = Math.round(val * 10) / 10;
	return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1).replace(".", ",");
}

export default function KalkulyatorClient() {
	const [unlocked, setUnlocked] = useState(false);
	const [unlockedFromBot, setUnlockedFromBot] = useState(false);
	const [codeInput, setCodeInput] = useState("");
	const [codeError, setCodeError] = useState("");

	const [profile, setProfile] = useState<ProfileKey>("expert");
	const [hourlyRate, setHourlyRate] = useState<number>(3000);

	const [showHelper, setShowHelper] = useState(false);
	const [monthlyIncome, setMonthlyIncome] = useState<number>(300000);
	const [weeklyWorkHours, setWeeklyWorkHours] = useState<number>(40);
	const [helperApplied, setHelperApplied] = useState(false);

	const [hours, setHours] = useState<Record<string, number>>(buildZeroHours);
	const [customLabel, setCustomLabel] = useState("");
	const [customHours, setCustomHours] = useState<number>(0);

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

	const computedHelperRate = useMemo(() => {
		const safeHours = Math.max(1, weeklyWorkHours);
		const safeIncome = Math.max(0, monthlyIncome);
		return Math.round(safeIncome / (safeHours * WEEKS_PER_MONTH));
	}, [monthlyIncome, weeklyWorkHours]);

	function applyHelperRate() {
		if (computedHelperRate > 0) {
			setHourlyRate(computedHelperRate);
			setHelperApplied(true);
			setTimeout(() => setHelperApplied(false), 2000);
		}
	}

	function setTaskHours(taskId: string, val: number) {
		setHours((prev) => ({ ...prev, [taskId]: clampHours(val, 12) }));
	}

	const calc = useMemo(() => {
		const deptStats = DEPARTMENTS.map((d) => {
			const weekHours = d.tasks.reduce((sum, t) => sum + (hours[t.id] || 0), 0);
			const monthHours = weekHours * WEEKS_PER_MONTH;
			const monthCost = Math.round(monthHours * hourlyRate);
			return { ...d, weekHours, monthHours, monthCost };
		});

		const customMonthHours = customHours * WEEKS_PER_MONTH;
		const customMonthCost = Math.round(customMonthHours * hourlyRate);

		const totalWeek = deptStats.reduce((s, d) => s + d.weekHours, 0) + customHours;
		const totalMonth = totalWeek * WEEKS_PER_MONTH;
		const workdaysMonth = totalMonth / 8;
		const workdaysYear = (totalMonth * 12) / 8;

		const costMonth = Math.round(totalMonth * hourlyRate);
		const costYear = Math.round(totalMonth * 12 * hourlyRate);

		const savedWeek = totalWeek * AI_SAVE_RATIO;
		const savedMonth = totalMonth * AI_SAVE_RATIO;
		const savedCostMonth = Math.round(costMonth * AI_SAVE_RATIO);

		const sortedDepts = [...deptStats].sort((a, b) => b.weekHours - a.weekHours);
		const topTwo = sortedDepts.filter((d) => d.weekHours > 0).slice(0, 2);

		const chartItems: {
			id: string;
			num: string;
			name: string;
			weekHours: number;
			monthCost: number;
		}[] = deptStats.map((d) => ({
			id: d.id,
			num: d.num,
			name: d.name,
			weekHours: d.weekHours,
			monthCost: d.monthCost,
		}));

		if (customHours > 0) {
			chartItems.push({
				id: "custom",
				num: "+",
				name: customLabel.trim() || "Дополнительная своя рутина",
				weekHours: customHours,
				monthCost: customMonthCost,
			});
		}

		chartItems.sort((a, b) => b.weekHours - a.weekHours);
		const maxChartHours = Math.max(1, chartItems[0]?.weekHours || 1);

		return {
			deptStats,
			chartItems,
			maxChartHours,
			topTwo,
			totalWeek,
			totalMonth,
			workdaysMonth,
			workdaysYear,
			costMonth,
			costYear,
			savedWeek,
			savedMonth,
			savedCostMonth,
		};
	}, [hours, hourlyRate, customHours, customLabel]);

	const profileLabel = PROFILES.find((p) => p.key === profile)?.label || "Эксперт / консультант";

	const tgShareHref = useMemo(() => {
		const topText =
			calc.topTwo.length > 0
				? calc.topTwo.map((d) => `${d.short} (${formatHours(d.weekHours)} ч/нед)`).join(" и ")
				: "пока по нулям";
		const customNote =
			customHours > 0
				? `\nСвоя рутина: ${customLabel.trim() || "дополнительные задачи"} (${formatHours(customHours)} ч/нед).`
				: "";
		const msg =
			`Привет, Илья! Прошёл калькулятор потерянных часов в бизнесе.\n` +
			`Формат: ${profileLabel}, цена часа: ${formatNum(hourlyRate)} ₽.\n` +
			`Рутина забирает: ${formatHours(calc.totalWeek)} ч/нед (~${formatNum(calc.costMonth)} ₽/мес).\n` +
			`Главные утечки: ${topText}.${customNote}\n` +
			`Хочу понять, с каких ИИ-ролей начать у себя.`;
		return `https://t.me/ilya_novator?text=${encodeURIComponent(msg)}`;
	}, [calc.topTwo, calc.totalWeek, calc.costMonth, hourlyRate, profileLabel, customHours, customLabel]);

	if (!unlocked) {
		return (
			<div className="kl-root">
				<section className="kl-gate">
					<div className="kl-gate-card kl-frame">
						<span className="kl-cross tl" aria-hidden="true">+</span>
						<span className="kl-cross tr" aria-hidden="true">+</span>
						<span className="kl-cross bl" aria-hidden="true">+</span>
						<span className="kl-cross br" aria-hidden="true">+</span>

						<div className="kl-lab-badge">
							<span className="kl-live-dot" />
							AI PRODUCTS LAB // TOOL-01
						</div>

						<h1>Калькулятор потерянных часов в бизнесе</h1>
						<p>
							Посчитай за 2 минуты, сколько часов и денег сжигает рутина в 5 ключевых направлениях: упаковка, трафик,
							продажи, операционка и автоматизация. Узнай, что можно делегировать ИИ уже на этой неделе.
						</p>

						<div className="kl-gate-pills">
							<span className="kl-gate-pill">5 направлений · 20 задач</span>
							<span className="kl-gate-pill">Формула цены часа</span>
							<span className="kl-gate-pill">Расчёт потерь в ₽</span>
						</div>

						<a
							className="kl-btn-bright"
							style={{ width: "100%" }}
							href="https://t.me/ilya_novator_bot?start=m_calc"
							target="_blank"
							rel="noopener noreferrer"
							data-direct="1"
							data-goal="calc_gate_bot"
						>
							Получить бесплатный код в Telegram-боте ↗
						</a>

						<div className="kl-gate-divider">или введи код доступа</div>

						<form onSubmit={handleCodeSubmit}>
							<input
								className="kl-gate-input"
								type="text"
								placeholder="КОД ДОСТУПА"
								value={codeInput}
								onChange={(e) => setCodeInput(e.target.value)}
								autoComplete="off"
							/>
							<div className="kl-gate-error">{codeError}</div>
							<button type="submit" className="kl-btn-ghost" style={{ width: "100%" }}>
								Открыть калькулятор
							</button>
						</form>
					</div>
				</section>
			</div>
		);
	}

	const firstDept = calc.topTwo[0];
	const secondDept = calc.topTwo[1];
	const priorityRolesList = [
		...(firstDept ? [firstDept.roles[0], firstDept.roles[1]] : []),
		...(secondDept ? [secondDept.roles[0]] : []),
	];

	return (
		<div className="kl-root">
			<div className="kl-wrap">
				{unlockedFromBot && (
					<div className="kl-unlocked-banner">
						<span>Доступ открыт автоматически по ссылке из Telegram-бота</span>
						<span className="kl-mono">KEY: AI5</span>
					</div>
				)}

				<header className="kl-top">
					<div className="kl-brand-line">
						<span className="kl-live-dot" />
						AI PRODUCTS LAB // TOOL-01
					</div>
					<div>ВРЕМЯ РАСЧЁТА: 2 МИН</div>
				</header>

				<div className="kl-hero">
					<h1 className="kl-title">Калькулятор потерянных часов в бизнесе</h1>
					<p className="kl-lead">
						Посчитай за 2 минуты, сколько часов и денег сжигает рутина в 5 ключевых направлениях: упаковка, трафик,
						продажи, операционка и автоматизация. <strong>Отметь свои часы в задачах ниже — внизу страницы сразу соберётся твой вердикт по цифрам и дашборд по твоим ответам</strong>{" "}
						(<a href="#verdict" style={{ color: "var(--kl-accent)", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>перейти к вердикту ↓</a>).
					</p>
				</div>

				{/* ШАГ 1 · ПРОФИЛЬ И ЦЕНА ЧАСА */}
				<section className="kl-section">
					<div className="kl-step-head">
						<div>
							<div className="kl-step-kicker">Шаг 01 · Вводные</div>
							<h2>Твой формат и цена одного часа</h2>
						</div>
					</div>

					<div className="kl-card">
						<span className="kl-field-label">Кто ты по формату работы</span>
						<div className="kl-chips">
							{PROFILES.map((p) => (
								<button
									key={p.key}
									type="button"
									className={`kl-chip ${profile === p.key ? "active" : ""}`}
									onClick={() => setProfile(p.key)}
								>
									{p.label}
								</button>
							))}
						</div>

						<span className="kl-field-label">Сколько стоит твой 1 рабочий час</span>
						<div className="kl-rate-row">
							{RATE_CHIPS.map((r) => (
								<button
									key={r}
									type="button"
									className={`kl-chip ${hourlyRate === r ? "active" : ""}`}
									onClick={() => setHourlyRate(r)}
								>
									{formatNum(r)} ₽
								</button>
							))}
							<div className="kl-rate-input-wrap">
								<input
									className="kl-rate-input"
									type="number"
									min={100}
									max={500000}
									step={100}
									aria-label="Своя цена часа в рублях"
									value={hourlyRate || ""}
									onChange={(e) => {
										const val = Number(e.target.value);
										setHourlyRate(Number.isFinite(val) && val >= 0 ? val : 0);
									}}
								/>
								<span className="kl-rate-unit">₽/час</span>
							</div>
						</div>

						<button
							type="button"
							className="kl-helper-toggle"
							onClick={() => setShowHelper((v) => !v)}
							aria-expanded={showHelper}
						>
							{showHelper ? "Скрыть расчёт цены часа ↑" : "Не знаю цену своего часа → посчитать"}
						</button>

						{showHelper && (
							<div className="kl-helper-box">
								<div className="kl-helper-formula">
									Цена часа = Доход в месяц ÷ (Часов в неделю × 4.3)
								</div>
								<div className="kl-helper-grid">
									<div className="kl-helper-field">
										<label htmlFor="kl-income">Доход в месяц (₽)</label>
										<input
											id="kl-income"
											type="number"
											min={0}
											step={10000}
											value={monthlyIncome || ""}
											onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value) || 0))}
										/>
									</div>
									<div className="kl-helper-field">
										<label htmlFor="kl-work-hours">Рабочих часов в неделю</label>
										<input
											id="kl-work-hours"
											type="number"
											min={1}
											max={100}
											step={1}
											value={weeklyWorkHours || ""}
											onChange={(e) => setWeeklyWorkHours(Math.max(1, Number(e.target.value) || 1))}
										/>
									</div>
								</div>
								<div className="kl-helper-foot">
									<div className="kl-helper-result">
										Расчётная цена часа: <strong>{formatNum(computedHelperRate)} ₽/час</strong>
									</div>
									<button type="button" className="kl-btn-bright" onClick={applyHelperRate}>
										{helperApplied ? "Подставлено ✓" : "Подставить эту цену часа"}
									</button>
								</div>
							</div>
						)}
					</div>
				</section>

				{/* ШАГ 2 · 5 НАПРАВЛЕНИЙ ДЕЛА (20 ЗАДАЧ) + СВОЯ РУТИНА */}
				<section className="kl-section">
					<div className="kl-step-head">
						<div>
							<div className="kl-step-kicker">Шаг 02 · 5 направлений дела (20 задач)</div>
							<h2>Сколько часов в неделю уходит на рутину</h2>
						</div>
						<div className="kl-reset-links">
							<button
								type="button"
								className="kl-link-btn"
								onClick={() => {
									setHours(buildInitialHours());
									setCustomHours(0);
									setCustomLabel("");
								}}
							>
								Средние значения
							</button>
							<button
								type="button"
								className="kl-link-btn"
								onClick={() => {
									setHours(buildZeroHours());
									setCustomHours(0);
								}}
							>
								Обнулить всё
							</button>
						</div>
					</div>

					<div className="kl-dept-list">
						{calc.deptStats.map((dept) => (
							<div key={dept.id} className="kl-dept-card">
								<div className="kl-dept-head">
									<div className="kl-dept-title">
										<span className="kl-dept-num">{dept.num}</span>
										<h3 className="kl-dept-name">{dept.name}</h3>
									</div>
									<div className="kl-dept-sum">{formatHours(dept.weekHours)} ч / нед</div>
								</div>

								<div className="kl-task-list">
									{dept.tasks.map((task) => {
										const val = hours[task.id] || 0;
										return (
											<div key={task.id} className="kl-task-row">
												<div className="kl-task-top">
													<label htmlFor={`slider-${task.id}`} className="kl-task-label">
														{task.label}
													</label>
													<div className="kl-stepper">
														<button
															type="button"
															className="kl-step-btn"
															aria-label={`Уменьшить часы: ${task.label}`}
															onClick={() => setTaskHours(task.id, val - 0.5)}
														>
															−
														</button>
														<span className={`kl-task-val ${val === 0 ? "is-zero" : ""}`}>
															{formatHours(val)} ч
														</span>
														<button
															type="button"
															className="kl-step-btn"
															aria-label={`Увеличить часы: ${task.label}`}
															onClick={() => setTaskHours(task.id, val + 0.5)}
														>
															+
														</button>
													</div>
												</div>
												<input
													id={`slider-${task.id}`}
													className="kl-slider"
													type="range"
													min={0}
													max={12}
													step={0.5}
													value={val}
													onChange={(e) => setTaskHours(task.id, Number(e.target.value))}
												/>
											</div>
										);
									})}
								</div>
							</div>
						))}
					</div>

					{/* Дополнительная своя рутина */}
					<div className="kl-custom-card">
						<h3 className="kl-custom-title">Не нашли свою задачу? Добавьте свою рутину</h3>
						<div className="kl-custom-grid">
							<input
								className="kl-custom-input"
								type="text"
								placeholder="Например: монтаж видео, сверка оплат, поиск подрядчиков..."
								aria-label="Название своей рутинной задачи"
								value={customLabel}
								onChange={(e) => setCustomLabel(e.target.value)}
							/>
							<div className="kl-stepper">
								<button
									type="button"
									className="kl-step-btn"
									aria-label="Уменьшить часы своей рутины"
									onClick={() => setCustomHours((v) => clampHours(v - 0.5, 15))}
								>
									−
								</button>
								<span className={`kl-task-val ${customHours === 0 ? "is-zero" : ""}`}>
									{formatHours(customHours)} ч
								</span>
								<button
									type="button"
									className="kl-step-btn"
									aria-label="Увеличить часы своей рутины"
									onClick={() => setCustomHours((v) => clampHours(v + 0.5, 15))}
								>
									+
								</button>
							</div>
						</div>
						<input
							className="kl-slider"
							type="range"
							min={0}
							max={15}
							step={0.5}
							aria-label="Часов в неделю на свою рутину"
							value={customHours}
							onChange={(e) => setCustomHours(clampHours(Number(e.target.value), 15))}
						/>
					</div>
				</section>

				{/* ШАГ 3 · ЛАБОРАТОРНЫЙ ВЕРДИКТ + МОСТ К ИИ-ОТДЕЛАМ */}
				<section id="verdict" className="kl-verdict kl-frame" aria-live="polite">
					<span className="kl-cross tl" aria-hidden="true">+</span>
					<span className="kl-cross tr" aria-hidden="true">+</span>
					<span className="kl-cross bl" aria-hidden="true">+</span>
					<span className="kl-cross br" aria-hidden="true">+</span>

					<div className="kl-verdict-head">
						<div className="kl-verdict-kicker">
							<span className="kl-live-dot" />
							AI PRODUCTS LAB // ВЕРДИКТ ПО ЦИФРАМ
						</div>
						<div className="kl-verdict-profile">
							{profileLabel} · {formatNum(hourlyRate)} ₽/час
						</div>
					</div>

					<h2>
						{calc.totalWeek > 0
							? `Рутина забирает ${formatHours(calc.totalWeek)} ч в неделю, или ${formatNum(calc.costMonth)} ₽ каждый месяц`
							: "Отметь часы в задачах выше — здесь сразу появится твой вердикт и дашборд"}
					</h2>
					<p className="kl-verdict-bridge">
						Вот сколько времени сгорает в твоём деле, и какие конкретные ИИ-отделы и роли заберут эту рутину за тебя.
					</p>

					<div className="kl-kpi-grid">
						<div className="kl-kpi-card">
							<div className="kl-kpi-tag">Потеря времени</div>
							<div className="kl-kpi-num">{formatHours(calc.totalMonth)} ч / мес</div>
							<div className="kl-kpi-sub">
								{formatHours(calc.workdaysMonth)} рабочих дней в месяц · {formatHours(calc.workdaysYear)} дней в год
							</div>
						</div>

						<div className="kl-kpi-card">
							<div className="kl-kpi-tag">Цена этой рутины</div>
							<div className="kl-kpi-num">{formatNum(calc.costMonth)} ₽ / мес</div>
							<div className="kl-kpi-sub">{formatNum(calc.costYear)} ₽ в год по твоей ставке часа</div>
						</div>

						<div className="kl-kpi-card is-save">
							<div className="kl-kpi-tag">Личная ИИ-команда</div>
							<div className="kl-kpi-num">+{formatHours(calc.savedWeek)} ч / нед</div>
							<div className="kl-kpi-sub">
								~70% рутины уходит ИИ-отделам (+{formatHours(calc.savedMonth)} ч и {formatNum(calc.savedCostMonth)} ₽/мес)
							</div>
						</div>
					</div>

					{/* Рейтинг по направлениям */}
					<div className="kl-bars-box">
						<div className="kl-bars-title">Где утекает больше всего времени (от главного узла к меньшему)</div>
						<div className="kl-bar-list">
							{calc.chartItems.map((d, idx) => {
								const pct = calc.totalWeek > 0 ? Math.round((d.weekHours / calc.totalWeek) * 100) : 0;
								const barWidth = d.weekHours > 0 ? Math.max(4, Math.round((d.weekHours / calc.maxChartHours) * 100)) : 0;
								const barColor =
									d.weekHours === 0
										? "rgba(255,255,255,0.14)"
										: idx === 0
											? "#ef4444"
											: idx === 1
												? "#f59e0b"
												: "#7fd3b6";
								return (
									<div key={d.id} className="kl-bar-item">
										<div className="kl-bar-meta">
											<span className="kl-bar-name">
												<span className="kl-mono" style={{ color: "#849c94", fontSize: 11.5 }}>
													{d.num}
												</span>
												{d.name}
												{d.weekHours > 0 && idx === 0 && <span className="kl-rank-pill is-1">Утечка #1</span>}
												{d.weekHours > 0 && idx === 1 && <span className="kl-rank-pill is-2">Утечка #2</span>}
											</span>
											<span className="kl-bar-nums">
												{formatHours(d.weekHours)} ч/нед · {pct}% · {formatNum(d.monthCost)} ₽/мес
											</span>
										</div>
										<div className="kl-bar-track">
											<div className="kl-bar-fill" style={{ width: `${barWidth}%`, background: barColor }} />
										</div>
									</div>
								);
							})}
						</div>
					</div>

					{/* Персональная рекомендация по 2 приоритетным ИИ-отделам и ролям */}
					<div className="kl-rec-box">
						<div className="kl-rec-kicker">Какие ИИ-отделы и роли включать в первую очередь</div>
						{calc.topTwo.length > 0 ? (
							<>
								<p className="kl-rec-lead">
									Твои 2 приоритетных направления прямо сейчас:{" "}
									<strong>
										{firstDept.name}
										{secondDept ? ` и ${secondDept.name}` : ""}
									</strong>
									. Чтобы не распыляться на всё сразу, сначала подключай{" "}
									<strong>{priorityRolesList.join(", ")}</strong>: именно эти ИИ-роли снимут основную рутину уже в
									первую неделю.
								</p>

								<div className="kl-roles-grid">
									{calc.topTwo.map((d, idx) => (
										<div key={d.id} className="kl-role-card">
											<div className="kl-role-dept">
												Приоритет #{idx + 1} · {d.num} {d.short} ({formatHours(d.weekHours)} ч/нед)
											</div>
											<div className="kl-role-names">
												{d.roles[0]} и {d.roles[1]}
											</div>
											<div className="kl-role-effect">{d.effect}</div>
										</div>
									))}
								</div>
							</>
						) : (
							<p className="kl-rec-lead" style={{ marginBottom: 0 }}>
								Выставь ползунки выше хотя бы в одном направлении, и здесь появятся твои приоритетные ИИ-роли.
							</p>
						)}
					</div>

					{/* Мостик к продукту AI Products Lab (@FunnelsBot?start=from_calc) */}
					<div className="kl-rec-box" style={{ marginTop: 14, borderColor: "rgba(127,211,182,0.45)", background: "rgba(15,110,86,0.14)" }}>
						<div className="kl-rec-kicker">AI PRODUCTS LAB · ЛИЧНАЯ ИИ-КОМАНДА ЗА 15 МИНУТ</div>
						<p className="kl-rec-lead" style={{ marginBottom: 10 }}>
							<strong>Собери свою ИИ-команду из 5 отделов за 15 минут, освободи голову и верни себе 20+ часов в неделю.</strong>
						</p>
						<p className="kl-rec-lead" style={{ marginBottom: 8, fontSize: 13.5, color: "#cbd5e1" }}>
							Нажимаешь 2 кнопки и записываешь 2 коротких голосовых в боте (всего 2 минуты) и получаешь готовый архив под своё дело. Все файлы и общая память лежат локально у тебя на компьютере. Внутри сразу работают 5 отделов (упаковка, трафик, продажи, операционка и автоматизация), 10 прошитых ролей и пульт DASHBOARD.html.
						</p>
						<p className="kl-rec-lead" style={{ marginBottom: 8, fontSize: 13.5, color: "#cbd5e1" }}>
							Чтобы не споткнуться на старте, добавили 4 бонуса. Видеозапуск за 5 минут, готовую связку доступа из РФ без VPN на весь компьютер, протокол «Фокус в деньги» и 7 дней в закрытом клубе «Состояние × ИИ × Деньги» за 0 ₽.
						</p>
						<p className="kl-rec-lead" style={{ marginBottom: 0, fontSize: 13.5, color: "#7fd3b6" }}>
							Реальная ценность всего набора <s>14 900 ₽</s>. <strong>Сегодня для первого потока всё это стоит 990 ₽.</strong> Если архив технически не развернулся по инструкции, пересоберём и пришлём исправный файл или вернём все 990 ₽ без лишних разговоров.
						</p>
					</div>

					<div className="kl-cta-row">
						<a
							className="kl-btn-bright"
							href="https://t.me/FunnelsBot?start=from_calc"
							target="_blank"
							rel="noopener noreferrer"
							data-direct="1"
							data-goal="calc_offer_990"
						>
							Забрать всё за 990 ₽ ↗
						</a>
						<a
							className="kl-btn-ghost"
							href={tgShareHref}
							target="_blank"
							rel="noopener noreferrer"
							data-direct="1"
							data-goal="calc_dm_share"
						>
							Скинуть свой расчёт Илье в личку ↗
						</a>
					</div>
				</section>

				<div className="kl-foot-note">
					<span>AI PRODUCTS LAB // ИЛЬЯ НОВИЦКИЙ</span>
					<Link href="/materialy">← Все бесплатные материалы</Link>
				</div>
			</div>
		</div>
	);
}
