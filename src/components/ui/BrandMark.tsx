// Фирменный значок «N с лепестком» (знак NCAi, решение Ильи 13.10). Буква — цвет текста, лепесток — фирменный зелёный.
// Источник геометрии — scripts/brand/mark.py.
export default function BrandMark({ size = 34 }: { size?: number }) {
	return (
		<svg className="bmark" viewBox="25 -25 430 450" height={size} width={Math.round((size * 430) / 450)} aria-hidden="true">
			<g transform="translate(24,-190) scale(1.15)">
				<path d="M100,505 V330 Q100,290 128,318 L262,478 Q300,520 305,468 V320" stroke="currentColor" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" fill="none" />
				<path d="M300,296 Q292,240 352,214 Q362,272 300,296 Z" fill="var(--acc)" />
				{/* Новогодняя шапка на букве N */}
				<g transform="rotate(-18 102 290)">
					<path d="M148,286 C138,195 92,165 36,210 C64,214 78,236 58,286 Z" fill="#ef4444" />
					<circle cx="34" cy="214" r="18" fill="#ffffff" />
					<rect x="52" y="276" width="102" height="28" rx="14" fill="#ffffff" />
				</g>
			</g>
		</svg>
	);
}
