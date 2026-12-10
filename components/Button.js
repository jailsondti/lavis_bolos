import { ICONS } from './Icons.js';

/**
 * Componente Button reutilizável.
 * @param {Object} props
 * @param {string} props.label
 * @param {string} [props.href]
 * @param {'primary'|'secondary'|'whatsapp'|'white'} [props.variant='primary']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {string} [props.icon]
 * @param {boolean} [props.external=false]
 * @param {string} [props.ariaLabel]
 * @returns {string}
 */
export function Button({
  label,
  href = '#',
  variant = 'primary',
  size = 'md',
  icon = '',
  external = false,
  ariaLabel = '',
}) {
  const sizeClass = size !== 'md' ? `btn--${size}` : '';
  const iconHtml = icon && ICONS[icon] ? ICONS[icon] : '';
  const targetAttrs = external ? 'target="_blank" rel="noopener noreferrer"' : '';
  const ariaAttr = ariaLabel ? `aria-label="${ariaLabel}"` : '';

  return `
    <a href="${href}" class="btn btn--${variant} ${sizeClass}" ${targetAttrs} ${ariaAttr}>
      ${iconHtml}
      <span>${label}</span>
    </a>
  `;
}
