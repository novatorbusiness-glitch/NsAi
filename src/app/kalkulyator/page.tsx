import type { Metadata } from "next";
import KalkulyatorClient from "@/components/kalkulyator/KalkulyatorClient";
import { pageMeta } from "@/lib/seo";
import "@/styles/pages/kalkulyator.css";

export const metadata: Metadata = pageMeta(
	{
		title: "Калькулятор потерянных часов по 5 ИИ-отделам",
		description:
			"Посчитай, сколько часов и рублей в месяц сжигает рутина по 5 отделам бизнеса, и узнай, какие 2 ИИ-отдела и роли вернут до 70% времени.",
	},
	"/kalkulyator",
	"kalkulyator",
);

export default function Page() {
	return <KalkulyatorClient />;
}
