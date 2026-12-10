import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config.js';
import { Button } from './Button.js';
import { ICONS } from './Icons.js';

/**
 * Seção Hero inspirada na composição visual de referência com identidade própria Lavis.
 */
export function renderHero() {
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.hero);

  return `
    <section class="hero" id="inicio">
      <div class="container hero__grid">
        <div class="hero__content">
          <span class="hero__pill">
            ${ICONS.heartFilled}
            <span>Feito com carinho, pra você!</span>
          </span>

          <h1 class="hero__title">
            Bolos e doces <span class="text-pink">feitos para adoçar</span> seus melhores momentos
          </h1>

          <p class="hero__subtitle">
            Sabores caseiros, receitas especiais e aquele carinho que transforma cada pedaço em uma experiência deliciosa.
          </p>

          <div class="hero__actions">
            ${Button({
              label: 'Ver nossos produtos',
              href: '#produtos',
              variant: 'primary',
              size: 'lg',
              icon: 'arrowRight',
            })}
            ${Button({
              label: 'Falar pelo WhatsApp',
              href: whatsappUrl,
              variant: 'secondary',
              size: 'lg',
              icon: 'whatsapp',
              external: true,
              ariaLabel: 'Falar com a Lavis pelo WhatsApp',
            })}
          </div>

          <div class="hero__trust">
            <img
              src="assets/images/logo-lavis.png"
              alt="Selo artesanal Lavis Bolos Caseiros"
              class="hero__trust-avatar"
              width="46"
              height="46"
            />
            <p class="hero__trust-text">
              <strong>Confeitaria artesanal</strong> com ingredientes selecionados e preparo cuidadoso para cada encomenda.
            </p>
          </div>
        </div>

        <div class="hero__visual">
          <div class="hero__circle-wrap">
            <div class="hero__circle-bg"></div>
            <div class="hero__circle-ring"></div>

            <span class="hero__deco hero__deco--dot-1" aria-hidden="true"></span>
            <span class="hero__deco hero__deco--dot-2" aria-hidden="true"></span>
            <span class="hero__deco hero__deco--heart" aria-hidden="true">${ICONS.heartFilled}</span>
            <span class="hero__deco hero__deco--sparkle" aria-hidden="true">${ICONS.sparkles}</span>

            <div class="hero__image-frame">
              <img
                src="assets/images/hero-cake.jpg"
                alt="Bolo artesanal de chocolate com cobertura cremosa da Lavis Bolos Caseiros"
                class="hero__image"
                width="440"
                height="440"
                fetchpriority="high"
              />
            </div>

            <div class="hero__float-card hero__float-card--top">
              <img
                src="assets/images/products/doce-brigadeiro.jpg"
                alt="Brigadeiros artesanais"
                class="hero__float-thumb"
                width="42"
                height="42"
              />
              <div>
                <div class="hero__float-title">Docinhos Artesanais</div>
                <div class="hero__float-sub">Feitos no dia</div>
              </div>
            </div>

            <div class="hero__float-card hero__float-card--bottom">
              <img
                src="assets/images/products/bolo-cenoura.jpg"
                alt="Bolo de Cenoura com Chocolate"
                class="hero__float-thumb"
                width="42"
                height="42"
              />
              <div>
                <div class="hero__float-title">Bolos Caseiros</div>
                <div class="hero__float-sub">Sabor de carinho</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
