import type { Metadata } from "next";
import RentgenClient from "@/components/rentgen/RentgenClient";
import { pageMeta } from "@/lib/seo";
import "@/styles/pages/rentgen.css";

export const metadata: Metadata = pageMeta(
	{
		title: "Как за 10 минут найти, где твой IT или SaaS-продукт теряет оплаты",
		description:
			"Интерактивный светофор 5 точек отвала, матрица 3 моделей продаж по чеку и готовый AI-промпт на план правок за 7 дней.",
	},
	"/rentgen",
	"rentgen",
);

export default function Page() {
	return <RentgenClient />;
}
