import { Button } from './Button.js';

/**
 * Card reutilizável de Artigo do Blog.
 * @param {Object} post
 * @param {string} [basePath='']
 */
export function renderBlogCard(post, basePath = '') {
  const articleHref = `${basePath}blog/${post.slug}/`;

  return `
    <article class="blog-card">
      <a href="${articleHref}" class="blog-card__media" aria-label="Ler ${post.title}">
        <img
          src="${basePath}${post.image}"
          alt="${post.alt}"
          class="blog-card__img"
          loading="lazy"
          width="480"
          height="300"
        />
        <span class="blog-card__category">${post.category}</span>
      </a>
      <div class="blog-card__body">
        <div class="blog-card__meta">${post.publishedLabel} • ${post.readTime}</div>
        <h3 class="blog-card__title">
          <a href="${articleHref}">${post.title}</a>
        </h3>
        <p class="blog-card__excerpt">${post.excerpt}</p>
        <div>
          ${Button({
            label: 'Leia mais',
            href: articleHref,
            variant: 'secondary',
            size: 'sm',
            icon: 'arrowRight',
          })}
        </div>
      </div>
    </article>
  `;
}
