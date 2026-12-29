import type { Metadata } from "next";
import KalkulyatorClient from "@/components/kalkulyator/KalkulyatorClient";
import { pageMeta } from "@/lib/seo";
import "@/styles/pages/kalkulyator.css";

export const metadata: Metadata = pageMeta(
	{
		title: "Калькулятор потерянных часов в бизнесе",
		description:
			"Посчитай за 2 минуты, сколько часов и денег сжигает рутина в 5 ключевых направлениях: упаковка, трафик, продажи, операционка и автоматизация.",
	},
	"/kalkulyator",
	"kalkulyator",
);

export default function Page() {
	return <KalkulyatorClient />;
}
