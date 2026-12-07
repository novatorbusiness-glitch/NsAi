// Фирменный значок «N с лепестком» (знак NCAi, решение Ильи 13.10). Буква — цвет текста, лепесток — фирменный зелёный.
// Источник геометрии — scripts/brand/mark.py.
export default function BrandMark({ size = 40 }: { size?: number }) {
	return (
		<svg className="bmark" viewBox="-15 -80 480 510" height={size} width={Math.round((size * 480) / 510)} aria-hidden="true">
			<g transform="translate(24,-190) scale(1.15)">
				<path d="M100,505 V330 Q100,290 128,318 L262,478 Q300,520 305,468 V320" stroke="currentColor" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" fill="none" />
				<path d="M300,296 Q292,240 352,214 Q362,272 300,296 Z" fill="var(--acc)" />
				{/* Новогодняя шапка на букве N */}
				<g transform="rotate(-18 102 288)">
					<path d="M168,284 C156,155 96,110 12,174 C52,182 72,216 44,284 Z" fill="#ef4444" />
					<circle cx="10" cy="180" r="26" fill="#eef3f1" stroke="#64746e" strokeWidth={6} />
					<rect x="36" y="268" width="142" height="38" rx="19" fill="#eef3f1" stroke="#64746e" strokeWidth={6} />
				</g>
			</g>
		</svg>
	);
}
