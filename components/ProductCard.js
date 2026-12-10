import { buildProductWhatsAppUrl } from '../data/config.js';
import { Button } from './Button.js';

/**
 * Card reutilizável de Produto (sem preços fictícios).
 * @param {Object} product
 * @param {string} [basePath='']
 */
export function renderProductCard(product, basePath = '') {
  const whatsappUrl = buildProductWhatsAppUrl(product.name);

  return `
    <article class="product-card" data-category="${product.category}">
      <div class="product-card__media">
        <img
          src="${basePath}${product.image}"
          alt="${product.alt}"
          class="product-card__img"
          loading="lazy"
          width="400"
          height="300"
        />
        <span class="product-card__badge">${product.categoryLabel}</span>
      </div>
      <div class="product-card__body">
        <h3 class="product-card__title">${product.name}</h3>
        <p class="product-card__desc">${product.description}</p>
        <div class="product-card__footer">
          <span class="product-card__availability">${product.availabilityText}</span>
          ${Button({
            label: 'Quero pedir',
            href: whatsappUrl,
            variant: 'primary',
            size: 'sm',
            icon: 'whatsapp',
            external: true,
            ariaLabel: `Pedir ${product.name} pelo WhatsApp`,
          })}
        </div>
      </div>
    </article>
  `;
}
