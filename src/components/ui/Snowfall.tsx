import type { CSSProperties } from "react";

// Инженерная сетка лаборатории с редкими импульсами трафика по верхней части экрана.
const PULSES_X = [
	{ top: 64, delay: "0s", duration: "11s" },
	{ top: 192, delay: "-5.5s", duration: "14s" },
];

const PULSES_Y = [
	{ left: "18%", delay: "-2s", duration: "9s" },
	{ left: "62%", delay: "-6.5s", duration: "12s" },
	{ left: "84%", delay: "-4s", duration: "10.5s" },
];

export default function Snowfall() {
	return (
		<div className="lab-layer" aria-hidden="true">
			{PULSES_X.map((p, i) => (
				<span
					key={`x-${i}`}
					className="lab-pulse-x"
					style={{ top: `${p.top}px`, animationDelay: p.delay, animationDuration: p.duration } as CSSProperties}
				/>
			))}
			{PULSES_Y.map((p, i) => (
				<span
					key={`y-${i}`}
					className="lab-pulse-y"
					style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration } as CSSProperties}
				/>
			))}
		</div>
	);
}
