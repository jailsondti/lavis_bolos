import { Button } from './Button.js';
export function renderButton(props) {
  return Button(props);
}
export function renderSectionTitle(props) {
  const alignClass = props.align === 'left' ? 'section-title--left' : '';
  return `
    <header class="section-title ${alignClass}">
      ${props.eyebrow ? `<span class="section-title__eyebrow">${props.eyebrow}</span>` : ''}
      ${props.script ? `<span class="section-title__script">${props.script}</span>` : ''}
      <h2 class="section-title__heading">${props.heading}</h2>
      ${props.subtitle ? `<p class="section-title__subtitle">${props.subtitle}</p>` : ''}
    </header>
  `;
}
