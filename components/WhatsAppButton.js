import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config.js';
import { ICONS } from './Icons.js';

/**
 * Botão flutuante do WhatsApp com tooltip no desktop e área confortável no celular.
 */
export function renderWhatsAppButton(message = SITE_CONFIG.whatsappMessages.default) {
  const href = buildWhatsAppUrl(message);
  return `
    <a
      href="${href}"
      class="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <span class="whatsapp-float__tooltip">Fale conosco pelo WhatsApp</span>
      ${ICONS.whatsapp}
    </a>
  `;
}
