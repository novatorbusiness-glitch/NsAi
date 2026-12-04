import type { CSSProperties } from "react";

// Лёгкий новогодний снег по верхней части экрана (без JS-таймеров, с плавным затуханием).
const FLAKES = [
	{ l: 3, s: 3, d: 9, o: -1, p: 0.45 },
	{ l: 8, s: 2, d: 12, o: -5, p: 0.35 },
	{ l: 13, s: 4, d: 8, o: -3, p: 0.55 },
	{ l: 18, s: 2.5, d: 11, o: -7, p: 0.4 },
	{ l: 23, s: 3.5, d: 10, o: -2, p: 0.5 },
	{ l: 29, s: 2, d: 13, o: -8, p: 0.3 },
	{ l: 34, s: 4, d: 9.5, o: -4, p: 0.5 },
	{ l: 39, s: 3, d: 11.5, o: -6, p: 0.4 },
	{ l: 44, s: 2.5, d: 8.5, o: -1.5, p: 0.45 },
	{ l: 50, s: 3.5, d: 12.5, o: -9, p: 0.5 },
	{ l: 55, s: 2, d: 10.5, o: -3.5, p: 0.35 },
	{ l: 61, s: 4, d: 9, o: -6.5, p: 0.55 },
	{ l: 66, s: 3, d: 11, o: -2.5, p: 0.4 },
	{ l: 72, s: 2.5, d: 13.5, o: -7.5, p: 0.35 },
	{ l: 77, s: 3.5, d: 8.8, o: -4.5, p: 0.5 },
	{ l: 83, s: 2, d: 12, o: -1.8, p: 0.35 },
	{ l: 88, s: 4, d: 9.8, o: -5.5, p: 0.55 },
	{ l: 93, s: 3, d: 11.2, o: -3.2, p: 0.45 },
	{ l: 97, s: 2.5, d: 10.2, o: -8.2, p: 0.4 },
	{ l: 11, s: 3, d: 14, o: -10, p: 0.35 },
	{ l: 27, s: 3.5, d: 10.8, o: -6.2, p: 0.45 },
	{ l: 47, s: 2, d: 9.2, o: -4.1, p: 0.35 },
	{ l: 69, s: 3, d: 12.8, o: -9.5, p: 0.45 },
	{ l: 85, s: 3.5, d: 10.4, o: -7.1, p: 0.45 },
];

export default function Snowfall() {
	return (
		<div className="snow-layer" aria-hidden="true">
			{FLAKES.map((f, i) => (
				<span
					key={i}
					className="snow-flake"
					style={
						{
							left: `${f.l}%`,
							width: `${f.s}px`,
							height: `${f.s}px`,
							opacity: f.p,
							animationDuration: `${f.d}s`,
							animationDelay: `${f.o}s`,
						} as CSSProperties
					}
				/>
			))}
		</div>
	);
}
