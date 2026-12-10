import { BLOG_POSTS, BLOG_CATEGORIES } from '../data/blogPosts.js';
import { renderHeader, initHeader } from '../components/Header.js';
import { renderBlogCard } from '../components/BlogCard.js';
import { renderFooter } from '../components/Footer.js';
import { renderWhatsAppButton } from '../components/WhatsAppButton.js';
import { ICONS } from '../components/Icons.js';

let activeCategory = 'Todas';
let searchQuery = '';

function filterAndRenderPosts() {
  const grid = document.getElementById('blog-grid');
  const empty = document.getElementById('blog-empty');
  if (!grid || !empty) return;

  const query = searchQuery.trim().toLowerCase();
  const filtered = BLOG_POSTS.filter((post) => {
    const matchesCategory = activeCategory === 'Todas' || post.category === activeCategory;
    const matchesQuery =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
  } else {
    empty.hidden = true;
    grid.innerHTML = filtered.map((post) => renderBlogCard(post, '../')).join('');
  }
}

function initBlogPage() {
  const app = document.getElementById('blog-app');
  if (!app) return;

  const categoriesHtml = BLOG_CATEGORIES.map(
    (cat, idx) => `
      <button
        type="button"
        class="filter-tab ${idx === 0 ? 'is-active' : ''}"
        data-blog-category="${cat}"
        aria-pressed="${idx === 0 ? 'true' : 'false'}"
      >
        ${cat}
      </button>
    `,
  ).join('');

  app.innerHTML = `
    ${renderHeader({ basePath: '../', activePage: 'blog' })}
    <main>
      <section class="blog-hero">
        <div class="container">
          <span class="section-title__script">Do nosso forno para sua cozinha</span>
          <h1 class="blog-hero__title">Blog</h1>
          <p class="blog-hero__subtitle">
            Receitas testadas, segredos de confeitaria artesanal e dicas carinhosas para seus bolos ficarem sempre fofinhos e deliciosos.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="blog-controls">
            <div class="products__filters" style="margin-bottom:0;" role="group" aria-label="Filtrar artigos por categoria">
              ${categoriesHtml}
            </div>

            <div class="blog-search">
              <span class="blog-search__icon">${ICONS.search}</span>
              <label for="blog-search-input" class="sr-only">Pesquisar artigos</label>
              <input
                type="search"
                id="blog-search-input"
                class="blog-search__input"
                placeholder="Pesquisar receitas ou dicas..."
                autocomplete="off"
              />
            </div>
          </div>

          <div class="blog-grid" id="blog-grid"></div>
          <div class="blog-empty" id="blog-empty" hidden>
            <p>Nenhum artigo encontrado para essa busca. Tente outro termo ou categoria.</p>
          </div>
        </div>
      </section>
    </main>
    ${renderFooter({ basePath: '../', activePage: 'blog' })}
    ${renderWhatsAppButton()}
  `;

  initHeader();
  filterAndRenderPosts();

  document.querySelectorAll('[data-blog-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-blog-category') || 'Todas';
      document.querySelectorAll('[data-blog-category]').forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('is-active', isSelected);
        b.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      });
      filterAndRenderPosts();
    });
  });

  const searchInput = document.getElementById('blog-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      filterAndRenderPosts();
    });
  }
}

initBlogPage();
