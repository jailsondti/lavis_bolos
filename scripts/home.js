import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config.js';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products.js';
import { BLOG_POSTS } from '../data/blogPosts.js';
import { renderHeader, initHeader } from '../components/Header.js';
import { renderHero } from '../components/Hero.js';
import { renderSectionTitle } from '../components/SectionTitle.js';
import { renderProductCard } from '../components/ProductCard.js';
import { renderBlogCard } from '../components/BlogCard.js';
import { renderButton } from '../components/ButtonWrapper.js';
import { renderWhatsAppButton } from '../components/WhatsAppButton.js';
import { renderFooter } from '../components/Footer.js';
import { ICONS } from '../components/Icons.js';
import { initRevealAnimations } from './reveal.js';

function renderAboutSection() {
  const pillars = [
    { icon: 'award', label: 'Produção artesanal' },
    { icon: 'leaf', label: 'Ingredientes selecionados' },
    { icon: 'heart', label: 'Feito com carinho' },
    { icon: 'sparkles', label: 'Qualidade em cada detalhe' },
  ];

  return `
    <section class="section" id="sobre">
      <div class="container about__grid">
        <div class="about__media reveal">
          <div class="about__img-wrap">
            <img
              src="assets/images/about-bakery.jpg"
              alt="Preparação artesanal de bolo caseiro com calda de chocolate na Lavis"
              class="about__img"
              loading="lazy"
              width="600"
              height="450"
            />
          </div>
          <div class="about__badge">
            <span class="about__badge-icon">${ICONS.heartFilled}</span>
            <div class="about__badge-text">
              Receitas com afeto
              <span class="about__badge-sub">Cuidado em cada etapa</span>
            </div>
          </div>
        </div>

        <div class="reveal">
          ${renderSectionTitle({
            eyebrow: 'Sobre nós',
            script: 'Nossa história',
            heading: 'Feito com carinho, do nosso forno para você',
            align: 'left',
          })}

          <p class="about__text">
            Somos apaixonados por transformar ingredientes simples em momentos especiais. Cada bolo, torta e doce é preparado com cuidado, atenção aos detalhes e aquele sabor caseiro que traz boas lembranças.
          </p>
          <p class="about__text">
            Nossa produção artesanal valoriza ingredientes selecionados, receitas equilibradas e um atendimento próximo, para que você sinta confiança e carinho desde o primeiro contato até a última fatia.
          </p>

          <div class="about__pillars">
            ${pillars
              .map(
                (item) => `
              <div class="pillar-pill">
                <span class="pillar-pill__icon">${ICONS[item.icon]}</span>
                <span>${item.label}</span>
              </div>
            `,
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProductsSection() {
  const filtersHtml = PRODUCT_CATEGORIES.map(
    (cat, index) => `
      <button
        type="button"
        class="filter-tab ${index === 0 ? 'is-active' : ''}"
        data-filter="${cat.id}"
        aria-pressed="${index === 0 ? 'true' : 'false'}"
      >
        ${cat.label}
      </button>
    `,
  ).join('');

  return `
    <section class="section section--soft" id="produtos">
      <div class="container">
        <div class="reveal">
          ${renderSectionTitle({
            eyebrow: 'Cardápio Artesanal',
            script: 'Feito no dia',
            heading: 'Nossas delícias',
            subtitle: 'Escolha seu sabor favorito',
          })}
        </div>

        <div class="products__filters reveal" role="group" aria-label="Filtrar produtos por categoria">
          ${filtersHtml}
        </div>

        <div class="products__grid" id="products-grid">
          ${PRODUCTS.map((product) => renderProductCard(product)).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderFeaturesSection() {
  const features = [
    {
      icon: 'award',
      title: 'Feito artesanalmente',
      desc: 'Cada produto é preparado com cuidado e atenção aos detalhes.',
    },
    {
      icon: 'home',
      title: 'Sabor caseiro',
      desc: 'Receitas que valorizam aquele sabor gostoso de comida feita em casa.',
    },
    {
      icon: 'leaf',
      title: 'Ingredientes selecionados',
      desc: 'Escolhemos nossos ingredientes pensando na qualidade e no sabor.',
    },
    {
      icon: 'heart',
      title: 'Feito com carinho',
      desc: 'Porque acreditamos que carinho também faz parte da receita.',
    },
    {
      icon: 'smile',
      title: 'Atendimento próximo',
      desc: 'Estamos sempre prontos para ajudar você a escolher a melhor opção.',
    },
  ];

  return `
    <section class="section" id="diferenciais">
      <div class="container">
        <div class="reveal">
          ${renderSectionTitle({
            eyebrow: 'Nossos Diferenciais',
            script: 'Com todo cuidado',
            heading: 'Por que escolher nossos produtos?',
            subtitle: 'Cada receita carrega dedicação, qualidade e o verdadeiro sabor artesanal.',
          })}
        </div>

        <div class="features__grid reveal">
          ${features
            .map(
              (f) => `
            <article class="feature-card">
              <div class="feature-card__icon">${ICONS[f.icon]}</div>
              <h3 class="feature-card__title">${f.title}</h3>
              <p class="feature-card__desc">${f.desc}</p>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderHowToOrderSection() {
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.howToOrder);
  const steps = [
    {
      num: '01',
      icon: 'shoppingBag',
      title: 'Escolha suas delícias',
      desc: 'Confira nossos bolos, tortas e doces.',
    },
    {
      num: '02',
      icon: 'messageCircle',
      title: 'Fale conosco',
      desc: 'Clique no WhatsApp e informe o que deseja.',
    },
    {
      num: '03',
      icon: 'truck',
      title: 'Combine a entrega',
      desc: 'Defina disponibilidade, quantidade e detalhes do pedido.',
    },
  ];

  return `
    <section class="section section--soft" id="como-pedir">
      <div class="container">
        <div class="reveal">
          ${renderSectionTitle({
            eyebrow: 'Simples e Rápido',
            script: 'Passo a passo',
            heading: 'Como fazer seu pedido?',
            subtitle: 'Em poucos cliques você garante suas delícias fresquinhas.',
          })}
        </div>

        <div class="steps__grid reveal">
          ${steps
            .map(
              (step, idx) => `
            <article class="step-card">
              <span class="step-card__num">${step.num}</span>
              <div class="step-card__icon">${ICONS[step.icon]}</div>
              <h3 class="step-card__title">${step.title}</h3>
              <p class="step-card__desc">${step.desc}</p>
            </article>
            ${
              idx < steps.length - 1
                ? `<div class="step-arrow" aria-hidden="true">${ICONS.chevronRight}</div>`
                : ''
            }
          `,
            )
            .join('')}
        </div>

        <div class="steps__cta reveal">
          ${renderButton({
            label: 'Fazer meu pedido pelo WhatsApp',
            href: whatsappUrl,
            variant: 'primary',
            size: 'lg',
            icon: 'whatsapp',
            external: true,
          })}
        </div>
      </div>
    </section>
  `;
}

function renderSpecialCtaSection() {
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.specialOrder);

  return `
    <section class="special-cta">
      <div class="container special-cta__inner reveal">
        <span class="special-cta__eyebrow">Celebre com doçura</span>
        <h2 class="special-cta__title">
          Tem uma ocasião especial?<br />Deixe o momento ainda mais doce.
        </h2>
        <p class="special-cta__text">
          Conte para nós o que você precisa e vamos ajudar a encontrar a delícia perfeita para sua ocasião.
        </p>
        ${renderButton({
          label: 'Falar com a gente',
          href: whatsappUrl,
          variant: 'white',
          size: 'lg',
          icon: 'whatsapp',
          external: true,
        })}
      </div>
    </section>
  `;
}

function renderBlogPreviewSection() {
  const posts = BLOG_POSTS.slice(0, 3);

  return `
    <section class="section" id="blog">
      <div class="container">
        <div class="reveal">
          ${renderSectionTitle({
            eyebrow: 'Blog Lavis',
            script: 'Receitas e dicas',
            heading: 'Do nosso forno para sua cozinha',
            subtitle: 'Receitas, dicas e curiosidades para deixar seus momentos ainda mais gostosos.',
          })}
        </div>

        <div class="blog-grid reveal">
          ${posts.map((post) => renderBlogCard(post)).join('')}
        </div>

        <div class="blog-preview__more reveal">
          ${renderButton({
            label: 'Ver todos os artigos do Blog',
            href: 'blog/',
            variant: 'secondary',
            size: 'lg',
            icon: 'arrowRight',
          })}
        </div>
      </div>
    </section>
  `;
}

function renderContactSection() {
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.default);
  const { contact } = SITE_CONFIG;
  const extras = [
    contact.hours ? `<span><strong>Horário:</strong> ${contact.hours}</span>` : '',
    contact.address ? `<span><strong>Endereço:</strong> ${contact.address}</span>` : '',
    contact.email ? `<span><strong>E-mail:</strong> ${contact.email}</span>` : '',
  ]
    .filter(Boolean)
    .join('');

  return `
    <section class="section section--soft" id="contato">
      <div class="container">
        <div class="contact-box reveal">
          <span class="section-title__script">Atendimento com carinho</span>
          <h2 class="contact-box__title">Vamos adoçar seu dia?</h2>
          <p class="contact-box__text">
            Tem alguma dúvida ou quer fazer um pedido? Fale com a gente pelo WhatsApp.
          </p>
          ${renderButton({
            label: 'Chamar no WhatsApp',
            href: whatsappUrl,
            variant: 'whatsapp',
            size: 'lg',
            icon: 'whatsapp',
            external: true,
          })}
          ${extras ? `<div class="contact-box__extras">${extras}</div>` : ''}
        </div>
      </div>
    </section>
  `;
}

function initProductFilter() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const grid = document.getElementById('products-grid');
  if (!filterButtons.length || !grid) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('is-active', isSelected);
        b.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      });

      const filtered =
        category === 'todos' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

      grid.innerHTML = filtered.map((product) => renderProductCard(product)).join('');
    });
  });
}

function initHomePage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${renderHeader({ basePath: '', activePage: 'home' })}
    <main>
      ${renderHero()}
      ${renderAboutSection()}
      ${renderProductsSection()}
      ${renderFeaturesSection()}
      ${renderHowToOrderSection()}
      ${renderSpecialCtaSection()}
      ${renderBlogPreviewSection()}
      ${renderContactSection()}
    </main>
    ${renderFooter({ basePath: '', activePage: 'home' })}
    ${renderWhatsAppButton()}
  `;

  initHeader();
  initProductFilter();
  initRevealAnimations();
}

initHomePage();
