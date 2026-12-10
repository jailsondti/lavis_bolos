/**
 * Componente SectionTitle reutilizável.
 */
export function SectionTitle({
  eyebrow = '',
  script = '',
  heading,
  subtitle = '',
  align = 'center',
}) {
  const alignClass = align === 'left' ? 'section-title--left' : '';
  return `
    <header class="section-title ${alignClass}">
      ${eyebrow ? `<span class="section-title__eyebrow">${eyebrow}</span>` : ''}
      ${script ? `<span class="section-title__script">${script}</span>` : ''}
      <h2 class="section-title__heading">${heading}</h2>
      ${subtitle ? `<p class="section-title__subtitle">${subtitle}</p>` : ''}
    </header>
  `;
}

export const renderSectionTitle = SectionTitle;
