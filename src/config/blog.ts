// Блог: порядок статей, тема, дата и вид финальной плашки (тексты плашек — content/pages/blog.ts).
// Новая статья — файл в content/blog + строка здесь.
export type Cta = "product" | "path" | "price" | "repeat" | "sreda" | "team";

export const posts: { slug: string; tag: string; cta: Cta; updated: string }[] = [
	{ slug: "avtovoronka-ot-kasaniya-do-prodlenij", tag: "Воронки продаж", cta: "path", updated: "2026-12-04" },
	{ slug: "kastomnye-ii-resheniya-za-7-dnej", tag: "Кастомные ИИ-решения", cta: "team", updated: "2026-12-04" },
	{ slug: "tri-oshibki-voronki", tag: "Воронки продаж", cta: "path", updated: "2026-10-29" },
	{ slug: "pochemu-klienty-ne-vozvrashhayutsya", tag: "Воронки продаж", cta: "repeat", updated: "2026-10-30" },
	{ slug: "pervye-platyashchie-klienty", tag: "Воронки продаж", cta: "product", updated: "2026-10-30" },
	{ slug: "kursy-po-ai-a-produkta-net", tag: "Воронки продаж", cta: "product", updated: "2026-10-29" },
	{ slug: "skolko-stoit-mvp", tag: "Кастомные ИИ-решения", cta: "product", updated: "2026-10-29" },
	{ slug: "podryadchiki-bez-rezultata", tag: "Кастомные ИИ-решения", cta: "path", updated: "2026-10-29" },
	{ slug: "vnedrenie-ii-v-biznes", tag: "Кастомные ИИ-решения", cta: "team", updated: "2026-10-29" },
	{ slug: "ii-v-prodazhah", tag: "ИИ-агенты и продажи", cta: "path", updated: "2026-10-29" },
	{ slug: "ii-sotrudnik-dlya-biznesa", tag: "ИИ-агенты и продажи", cta: "team", updated: "2026-10-29" },
	{ slug: "kak-sozdat-ii-agenta", tag: "ИИ-агенты и продажи", cta: "sreda", updated: "2026-10-29" },
];

export const covers = ["c-emerald", "c-dark", "c-sand", "c-lilac", "c-mint"];
