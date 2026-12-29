// Всё, что меняется на сайте, — здесь: имя, роль, меню, контакты, реквизиты.
export const site = {
	url: "https://ilya-novitsky.ru",
	name: "Илья Новицкий",
	role: "архитектор воронок и ИИ-решений",
	og: "/og/home.jpg",
	roleFooter: "архитектор воронок и ИИ-решений",
	metrikaId: 112582890,
	contacts: {
		telegram: "https://t.me/Ilya_novator",
		telegramHandle: "@Ilya_novator",
		maxPhone: "+7 965 872-45-68",
		max: "https://max.ru/u/f9LHodD0cOJ7sFFvli4XlmkEOONE_hl47mUJ5CDNggHpSU7D9dpD65nPB3w",
		channel: "https://t.me/lowcortisol_ai",
		channelHandle: "@lowcortisol_ai",
		// Бот выдачи бесплатных материалов и диагностики (@ilya_novator_bot).
		materialsBot: "https://t.me/ilya_novator_bot?start=menu",
		email: "ilya.novitskii@yandex.ru",
	},
	// Книга на Литрес (вышла 24.10): ссылка на карточке книги на главной, на /book и в разметке Book.
	litres: "https://www.litres.ru/book/il-ia-novitskii-34062304/neiro-voronka-kak-stroit-sistemy-prodazh-74459107/",
	requisites: "Новицкий Илья Сергеевич, самозанятый (НПД), ИНН 550115335168",
	// Шапка: четыре пункта меню; мобильное меню и подвал — те же разделы.
	nav: [
		{ href: "/keisy", label: "Кейсы" },
		{ href: "/materialy", label: "Материалы" },
		{ href: "/blog", label: "Блог" },
		{ href: "/book", label: "Книга" },
	],
	menu: [
		{ href: "/keisy", label: "Кейсы" },
		{ href: "/materialy", label: "Материалы" },
		{ href: "/blog", label: "Блог" },
		{ href: "/book", label: "Книга" },
	],
	footerNav: [
		{ href: "/keisy", label: "Кейсы" },
		{ href: "/materialy", label: "Материалы" },
		{ href: "/blog", label: "Блог" },
		{ href: "/book", label: "Книга" },
	],
	legal: [
		{ href: "/offer", label: "Публичная оферта" },
		{ href: "/privacy", label: "Политика обработки данных" },
		{ href: "/consent", label: "Согласие на обработку данных" },
	],
} as const;
