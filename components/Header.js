import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config.js';
import { ICONS } from './Icons.js';
import { Button } from './Button.js';

/**
 * Header fixo/sticky com navegação desktop, menu hambúrguer mobile e efeito ao rolar.
 * @param {Object} options
 * @param {string} [options.basePath=''] Prefixo relativo até a raiz (ex: '', '../', '../../')
 * @param {'home'|'blog'} [options.activePage='home']
 */
export function renderHeader({ basePath = '', activePage = 'home' } = {}) {
  const anchorPrefix = activePage === 'home' ? '' : `${basePath}index.html`;
  const blogHref = `${basePath}blog/`;

  const navLinks = [
    { label: 'Início', href: `${anchorPrefix}#inicio`, id: 'inicio' },
    { label: 'Sobre nós', href: `${anchorPrefix}#sobre`, id: 'sobre' },
    { label: 'Produtos', href: `${anchorPrefix}#produtos`, id: 'produtos' },
    { label: 'Diferenciais', href: `${anchorPrefix}#diferenciais`, id: 'diferenciais' },
    { label: 'Como pedir', href: `${anchorPrefix}#como-pedir`, id: 'como-pedir' },
    { label: 'Blog', href: blogHref, id: 'blog', isBlog: true },
    { label: 'Contato', href: `${anchorPrefix}#contato`, id: 'contato' },
  ];

  const desktopLinksHtml = navLinks
    .map((item) => {
      const activeClass =
        (activePage === 'blog' && item.isBlog) || (activePage === 'home' && item.id === 'inicio')
          ? 'is-active'
          : '';
      return `<a href="${item.href}" class="site-nav__link ${activeClass}">${item.label}</a>`;
    })
    .join('');

  const mobileLinksHtml = navLinks
    .map(
      (item) => `
      <a href="${item.href}" class="mobile-drawer__link">
        <span>${item.label}</span>
        ${ICONS.chevronRight}
      </a>
    `,
    )
    .join('');

  const whatsappHref = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.default);

  return `
    <header class="site-header" id="site-header">
      <div class="container site-header__inner">
        <a href="${basePath}index.html#inicio" class="brand-link" aria-label="${SITE_CONFIG.brandName} - Voltar ao início">
          <img
            src="${basePath}assets/images/logo-lavis.png"
            alt="Logomarca ${SITE_CONFIG.brandName}"
            class="brand-link__logo"
            width="50"
            height="50"
          />
          <span class="brand-link__text">
            <span class="brand-link__name">${SITE_CONFIG.shortName}</span>
            <span class="brand-link__sub">Bolos Caseiros</span>
          </span>
        </a>

        <nav class="site-nav" aria-label="Navegação principal">
          ${desktopLinksHtml}
        </nav>

        <div class="site-header__actions">
          ${Button({
            label: 'WhatsApp',
            href: whatsappHref,
            variant: 'primary',
            size: 'sm',
            icon: 'whatsapp',
            external: true,
            ariaLabel: 'Falar com a Lavis pelo WhatsApp',
          })}
        </div>

        <button
          type="button"
          class="menu-toggle"
          id="menu-toggle"
          aria-label="Abrir menu de navegação"
          aria-expanded="false"
          aria-controls="mobile-drawer"
        >
          ${ICONS.menu}
        </button>
      </div>
    </header>

    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
      <div class="mobile-drawer__backdrop" data-drawer-close></div>
      <div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Menu principal">
        <div>
          <div class="mobile-drawer__top">
            <a href="${basePath}index.html#inicio" class="brand-link">
              <img
                src="${basePath}assets/images/logo-lavis.png"
                alt="Logomarca ${SITE_CONFIG.brandName}"
                class="brand-link__logo"
                width="44"
                height="44"
              />
              <span class="brand-link__text">
                <span class="brand-link__name">${SITE_CONFIG.shortName}</span>
                <span class="brand-link__sub">Bolos Caseiros</span>
              </span>
            </a>
            <button type="button" class="mobile-drawer__close" data-drawer-close aria-label="Fechar menu">
              ${ICONS.close}
            </button>
          </div>
          <nav class="mobile-drawer__links" aria-label="Navegação mobile">
            ${mobileLinksHtml}
          </nav>
        </div>
        <div>
          ${Button({
            label: 'Falar pelo WhatsApp',
            href: whatsappHref,
            variant: 'whatsapp',
            size: 'lg',
            icon: 'whatsapp',
            external: true,
          })}
        </div>
      </div>
    </div>
  `;
}

/**
 * Inicializa comportamentos do Header (scroll + drawer mobile).
 */
export function initHeader() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (toggleBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    toggleBtn.addEventListener('click', openDrawer);
    drawer.querySelectorAll('[data-drawer-close], .mobile-drawer__link').forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }
}
