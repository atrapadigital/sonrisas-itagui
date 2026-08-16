export function getCalendlyUrl(): string {
	const base = import.meta.env.PUBLIC_CALENDLY_URL ?? 'https://calendly.com/tu-usuario/valoracion-odontologica';
	const params = new URLSearchParams({
		locale: 'es',
		hide_gdpr_banner: '1',
		primary_color: '0d3b66',
		text_color: '0b2540',
		background_color: 'ffffff',
	});
	return `${base}${base.includes('?') ? '&' : '?'}${params.toString()}`;
}
