// Фирменный значок «N с лепестком» (знак NCAi, решение Ильи 13.10). Буква — цвет текста, лепесток — фирменный зелёный.
// Источник геометрии — scripts/brand/mark.py.
export default function BrandMark({ size = 28 }: { size?: number }) {
	return (
		<svg className="bmark" viewBox="45 35 405 390" height={size} width={Math.round((size * 405) / 390)} aria-hidden="true">
			<g transform="translate(24,-190) scale(1.15)">
				<path d="M100,505 V330 Q100,290 128,318 L262,478 Q300,520 305,468 V320" stroke="currentColor" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" fill="none" />
				<path d="M300,296 Q292,240 352,214 Q362,272 300,296 Z" fill="var(--acc)" />
				{/* Новогодняя шапка на букве N */}
				<g transform="rotate(-14 102 292)">
					<path d="M134,284 C124,230 92,212 52,244 C72,246 80,258 68,284 Z" fill="#e03a3a" />
					<circle cx="50" cy="247" r="11" fill="#f7f8fa" />
					<rect x="64" y="278" width="74" height="20" rx="10" fill="#f7f8fa" />
				</g>
			</g>
		</svg>
	);
}
