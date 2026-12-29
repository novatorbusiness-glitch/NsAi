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
		effect: "Ускоряют сборку офферов, лендингов, презентаций и кейсов из твоих заметок",
		tasks: [
			{ id: "pack_offers", label: "Офферы, лендинги, презентации", defaultHours: 2 },
			{ id: "pack_cases", label: "Упаковка кейсов и продуктов", defaultHours: 1.5 },
		],
	},
	{
		id: "traffic",
		num: "02",
		name: "Трафик и контент",
		short: "Трафик",
		roles: ["Копирайтер", "Специалист по контенту"],
		effect: "Переводят 1 мысль в посты, ветки, сценарии и адаптации под все площадки",
		tasks: [
			{ id: "traffic_posts", label: "Посты, ветки, сценарии видео", defaultHours: 4.5 },
			{ id: "traffic_adapt", label: "Адаптация под TG, Threads, TenChat, Дзен", defaultHours: 2.5 },
		],
	},
	{
		id: "sales",
		num: "03",
		name: "Продажи и переписки",
		short: "Продажи",
		roles: ["Менеджер КП", "Специалист по возражениям"],
		effect: "Готовят персональные КП за минуты и дают точные ответы на «подумаю»",
		tasks: [
			{ id: "sales_kp", label: "Подготовка КП и разбор запросов", defaultHours: 3 },
			{ id: "sales_followup", label: "Дожим «подумаю» и возражения", defaultHours: 2.5 },
		],
	},
	{
		id: "ops",
		num: "04",
		name: "Операционка и контроль",
		short: "Операционка",
		roles: ["Личный ассистент", "Контролёр качества"],
		effect: "Собирают план недели, сводки, конспекты и проверяют тексты и задачи по чек-листу",
		tasks: [
			{ id: "ops_plan", label: "План недели, сводки, конспекты", defaultHours: 2.5 },
			{ id: "ops_qa", label: "Ручная проверка текстов и задач", defaultHours: 1.5 },
		],
	},
	{
		id: "auto",
		num: "05",
		name: "Автоматизация и возня с чатами ИИ",
		short: "Автоматизация",
		roles: ["Архитектор связок", "Разработчик-автоматизатор"],
		effect: "Убирают повторный ввод контекста в новых чатах и связывают инструменты напрямую",
		tasks: [
			{
				id: "auto_chats",
				label: "Объяснять нейросетям контекст бизнеса с нуля в новых чатах + ручной перенос данных",
				defaultHours: 3,
			},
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

	const [hours, setHours] = useState<Record<string, number>>(buildInitialHours);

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
		setHours((prev) => ({ ...prev, [taskId]: val }));
	}

	const calc = useMemo(() => {
		const deptStats = DEPARTMENTS.map((d) => {
			const weekHours = d.tasks.reduce((sum, t) => sum + (hours[t.id] || 0), 0);
			const monthHours = weekHours * WEEKS_PER_MONTH;
			const monthCost = Math.round(monthHours * hourlyRate);
			return { ...d, weekHours, monthHours, monthCost };
		});

		const totalWeek = deptStats.reduce((s, d) => s + d.weekHours, 0);
		const totalMonth = totalWeek * WEEKS_PER_MONTH;
		const workdaysMonth = totalMonth / 8;
		const workdaysYear = (totalMonth * 12) / 8;

		const costMonth = Math.round(totalMonth * hourlyRate);
		const costYear = Math.round(totalMonth * 12 * hourlyRate);

		const savedWeek = totalWeek * AI_SAVE_RATIO;
		const savedMonth = totalMonth * AI_SAVE_RATIO;
		const savedCostMonth = Math.round(costMonth * AI_SAVE_RATIO);

		const sorted = [...deptStats].sort((a, b) => b.weekHours - a.weekHours);
		const maxDeptHours = Math.max(1, sorted[0]?.weekHours || 1);
		const topTwo = sorted.filter((d) => d.weekHours > 0).slice(0, 2);

		return {
			deptStats,
			sorted,
			maxDeptHours,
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
	}, [hours, hourlyRate]);

	const profileLabel = PROFILES.find((p) => p.key === profile)?.label || "Эксперт / консультант";

	const tgShareHref = useMemo(() => {
		const topText =
			calc.topTwo.length > 0
				? calc.topTwo.map((d) => `${d.short} (${formatHours(d.weekHours)} ч/нед)`).join(" и ")
				: "пока по нулям";
		const msg =
			`Привет, Илья! Прошёл калькулятор 5 ИИ-отделов.\n` +
			`Формат: ${profileLabel}, цена часа: ${formatNum(hourlyRate)} ₽.\n` +
			`Рутина забирает: ${formatHours(calc.totalWeek)} ч/нед (~${formatNum(calc.costMonth)} ₽/мес).\n` +
			`Главные утечки: ${topText}.\n` +
			`Хочу понять, с каких ИИ-ролей начать у себя.`;
		return `https://t.me/ilya_novator?text=${encodeURIComponent(msg)}`;
	}, [calc.topTwo, calc.totalWeek, calc.costMonth, hourlyRate, profileLabel]);

	if (!unlocked) {
		return (
			<div className="kl-root">
				<section className="kl-gate">
					<div className="kl-gate-card">
						<div className="kl-lab-badge">
							<span className="kl-live-dot" />
							AI PRODUCTS LAB // LAB-01
						</div>
						<h1>Калькулятор потерянных часов по 5 ИИ-отделам</h1>
						<p>
							Посчитай за 2 минуты, сколько часов и рублей в месяц сжигает рутина, и какие 2 ИИ-отдела вернут до 70%
							твоего времени.
						</p>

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
							<button type="submit" className="kl-btn-ghost-dark" style={{ width: "100%" }}>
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

				<header className="kl-hero">
					<div className="kl-lab-badge">
						<span className="kl-live-dot" />
						AI PRODUCTS LAB // LAB-01 · КАЛЬКУЛЯТОР РУТИНЫ
					</div>
					<h1 className="kl-title">Калькулятор потерянных часов по 5 ИИ-отделам</h1>
					<p className="kl-lead">
						Выставь цену своего часа и реальные часы на рутину в неделю. Ниже сразу соберётся твой расчёт потерь в
						рублях и 2 приоритетных ИИ-отдела, которые разгружают быстрее всего.
					</p>
				</header>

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
										Твоя расчётная цена часа: <strong>{formatNum(computedHelperRate)} ₽/час</strong>
									</div>
									<button type="button" className="kl-btn-primary" onClick={applyHelperRate}>
										{helperApplied ? "Подставлено ✓" : "Подставить эту цену часа"}
									</button>
								</div>
							</div>
						)}
					</div>
				</section>

				{/* ШАГ 2 · 5 ИИ-ОТДЕЛОВ */}
				<section className="kl-section">
					<div className="kl-step-head">
						<div>
							<div className="kl-step-kicker">Шаг 02 · 5 слоёв рутины</div>
							<h2>Сколько часов в неделю уходит на задачи по отделам</h2>
						</div>
						<div className="kl-reset-links">
							<button type="button" className="kl-link-btn" onClick={() => setHours(buildInitialHours())}>
								Средние значения
							</button>
							<button type="button" className="kl-link-btn" onClick={() => setHours(buildZeroHours())}>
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
													<span className="kl-task-val">{formatHours(val)} ч/нед</span>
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
				</section>

				{/* ШАГ 3 · ТЁМНЫЙ ДАШБОРД ВЕРДИКТА */}
				<section className="kl-verdict" aria-live="polite">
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
						Рутина забирает {formatHours(calc.totalWeek)} ч в неделю, или {formatNum(calc.costMonth)} ₽ каждый месяц
					</h2>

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
							<div className="kl-kpi-tag">Личная ИИ-команда · Слой 1</div>
							<div className="kl-kpi-num">+{formatHours(calc.savedWeek)} ч / нед</div>
							<div className="kl-kpi-sub">
								~70% рутины уходит ИИ-отделам (+{formatHours(calc.savedMonth)} ч и {formatNum(calc.savedCostMonth)} ₽/мес)
							</div>
						</div>
					</div>

					{/* Рейтинг 5 отделов */}
					<div className="kl-bars-box">
						<div className="kl-bars-title">Где утекает больше всего времени (от главного узла к меньшему)</div>
						<div className="kl-bar-list">
							{calc.sorted.map((d, idx) => {
								const pct = calc.totalWeek > 0 ? Math.round((d.weekHours / calc.totalWeek) * 100) : 0;
								const barWidth = d.weekHours > 0 ? Math.max(4, Math.round((d.weekHours / calc.maxDeptHours) * 100)) : 0;
								const barColor =
									d.weekHours === 0
										? "rgba(255,255,255,0.15)"
										: idx === 0
											? "#ef4444"
											: idx === 1
												? "#f59e0b"
												: "#7fd3b6";
								return (
									<div key={d.id} className="kl-bar-item">
										<div className="kl-bar-meta">
											<span className="kl-bar-name">
												<span className="kl-mono" style={{ color: "#94a3b8", fontSize: 12 }}>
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

					{/* Персональная рекомендация по 2 приоритетным отделам и ролям */}
					<div className="kl-rec-box">
						<div className="kl-rec-kicker">С чего запускать ИИ-команду в первую очередь</div>
						{calc.topTwo.length > 0 ? (
							<>
								<p className="kl-rec-lead">
									Твои 2 приоритетных отдела прямо сейчас:{" "}
									<strong>
										{firstDept.name}
										{secondDept ? ` и ${secondDept.name}` : ""}
									</strong>
									. Чтобы не распыляться на всё сразу, сначала включай{" "}
									<strong>{priorityRolesList.join(", ")}</strong>: именно эти роли снимут основную нагрузку уже в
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
								Выставь ползунки выше хотя бы на одном отделе, и здесь появятся твои приоритетные ИИ-роли.
							</p>
						)}
					</div>

					<div className="kl-cta-row">
						<a
							className="kl-btn-bright"
							href="https://t.me/lowcortisol_ai"
							target="_blank"
							rel="noopener noreferrer"
							data-direct="1"
							data-goal="calc_channel"
						>
							Узнать про 5 ИИ-отделов и живой разбор ↗
						</a>
						<a
							className="kl-btn-ghost-dark"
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
					<span>AI Products Lab · Илья Новицкий</span>
					<Link href="/materialy">← Все бесплатные материалы</Link>
				</div>
			</div>
		</div>
	);
}
