import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config.js';
import { renderHeader, initHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';
import { renderWhatsAppButton } from '../components/WhatsAppButton.js';
import { Button } from '../components/Button.js';

/**
 * Monta Header, Footer, CTA do WhatsApp e botão flutuante nas páginas individuais de artigo.
 */
function initArticleShell() {
  const headerSlot = document.getElementById('article-header-slot');
  const footerSlot = document.getElementById('article-footer-slot');
  const ctaSlot = document.getElementById('article-cta-slot');
  const waSlot = document.getElementById('article-wa-slot');

  if (headerSlot) {
    headerSlot.innerHTML = renderHeader({ basePath: '../../', activePage: 'blog' });
  }
  if (footerSlot) {
    footerSlot.innerHTML = renderFooter({ basePath: '../../', activePage: 'blog' });
  }
  if (ctaSlot) {
    ctaSlot.innerHTML = `
      <div class="article-cta">
        <h2>Bateu vontade de saborear um bolo fresquinho?</h2>
        <p>Encomende agora mesmo nossos bolos, tortas e doces feitos com carinho.</p>
        ${Button({
          label: 'Fazer pedido pelo WhatsApp',
          href: buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.default),
          variant: 'whatsapp',
          size: 'lg',
          icon: 'whatsapp',
          external: true,
        })}
      </div>
    `;
  }
  if (waSlot) {
    waSlot.innerHTML = renderWhatsAppButton();
  }

  initHeader();
}

initArticleShell();
