import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config.js';

/**
 * Rodapé elegante com logomarca oficial, links de navegação, blog e WhatsApp.
 * @param {Object} options
 * @param {string} [options.basePath='']
 * @param {'home'|'blog'} [options.activePage='home']
 */
export function renderFooter({ basePath = '', activePage = 'home' } = {}) {
  const anchorPrefix = activePage === 'home' ? '' : `${basePath}index.html`;
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.default);
  const { contact } = SITE_CONFIG;

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="site-footer__grid">
          <div class="site-footer__brand">
            <a href="${basePath}index.html#inicio" class="site-footer__logo-wrap">
              <img
                src="${basePath}assets/images/logo-lavis.png"
                alt="Logomarca ${SITE_CONFIG.brandName}"
                class="site-footer__logo"
                width="64"
                height="64"
                loading="lazy"
              />
              <div>
                <div class="site-footer__brand-name">${SITE_CONFIG.shortName}</div>
                <div class="site-footer__tagline">${SITE_CONFIG.tagline}</div>
              </div>
            </a>
            <p class="site-footer__desc">${SITE_CONFIG.description}</p>
          </div>

          <div>
            <h3 class="site-footer__title">Navegação</h3>
            <ul class="site-footer__list">
              <li><a href="${anchorPrefix}#inicio" class="site-footer__link">Início</a></li>
              <li><a href="${anchorPrefix}#sobre" class="site-footer__link">Sobre nós</a></li>
              <li><a href="${anchorPrefix}#produtos" class="site-footer__link">Produtos</a></li>
              <li><a href="${anchorPrefix}#diferenciais" class="site-footer__link">Diferenciais</a></li>
              <li><a href="${anchorPrefix}#como-pedir" class="site-footer__link">Como pedir</a></li>
              <li><a href="${basePath}blog/" class="site-footer__link">Blog</a></li>
              <li><a href="${anchorPrefix}#contato" class="site-footer__link">Contato</a></li>
            </ul>
          </div>

          <div>
            <h3 class="site-footer__title">Atendimento</h3>
            <ul class="site-footer__list">
              <li>
                <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="site-footer__link">
                  Falar pelo WhatsApp
                </a>
              </li>
              ${
                contact.instagramUrl && contact.instagramHandle
                  ? `<li><a href="${contact.instagramUrl}" target="_blank" rel="noopener noreferrer" class="site-footer__link">Instagram (${contact.instagramHandle})</a></li>`
                  : ''
              }
              ${
                contact.email
                  ? `<li><a href="mailto:${contact.email}" class="site-footer__link">${contact.email}</a></li>`
                  : ''
              }
              ${contact.address ? `<li>${contact.address}</li>` : ''}
              ${contact.hours ? `<li>${contact.hours}</li>` : ''}
            </ul>
          </div>
        </div>

        <div class="site-footer__bottom">
          <span>${SITE_CONFIG.tagline}</span>
          <span>Copyright © ${SITE_CONFIG.copyrightYear} ${SITE_CONFIG.brandName} — Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  `;
}
