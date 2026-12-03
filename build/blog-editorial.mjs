const origin = 'https://essentielpme.com';
export const editorialAuthors = {
  fr: { '@type': 'Organization', name: 'La rédaction d’Essentiel PME', url: origin + '/blogue/' },
  en: { '@type': 'Organization', name: 'Essentiel PME Editorial Team', url: origin + '/en/blog/' },
};

function constructionReferences(article) {
  const french = article.lang === 'fr';
  return [
    [article.googleSource, 'https://support.google.com/google-ads/answer/9510373' + (french ? '?hl=fr' : '')],
    [article.metaSource, 'https://www.facebook.com/business/ads/ad-objectives/lead-generation/lead-ads-with-forms' + (french ? '?locale=fr_CA' : '')],
    article.measurement,
    article.ads,
  ];
}

function renderConstructionGuides(guides) {
  return `<section class="editorial-guides" aria-labelledby="construction-guides">
        <h2 id="construction-guides">${guides.title}</h2>
        <p>${guides.details}</p>
        <form data-construction-guides data-sending="${guides.sending}" data-error="${guides.error}" data-success="${guides.success}" action="/api/contact/submit" method="post" hidden>
          <label for="construction-guide-email">${guides.email}</label>
          <input id="construction-guide-email" type="email" name="email" autocomplete="email" maxlength="320" aria-describedby="construction-guide-purpose" required>
          <p id="construction-guide-purpose" class="editorial-form-note">${guides.purpose} <a href="${guides.privacy[1]}">${guides.privacy[0]}</a></p>
          <button class="btn btn-primary" type="submit">${guides.button}</button>
        </form>
        <p class="editorial-form-status" data-construction-status role="status"></p>
        <noscript><p>${guides.noscript}</p></noscript>
        <ul data-construction-downloads hidden>
          <li><a href="/assets/guides/guide-site-web-construction.pdf" hreflang="fr-CA" download>${guides.website}</a></li>
          <li><a href="/assets/guides/guide-construction.pdf" hreflang="fr-CA" download>${guides.advertising}</a></li>
        </ul>
      </section>`;
}

function renderSection(section) {
  const { id, heading, opening, columns, rows, paragraphs, steps, example, closing } = section;
  return `<section aria-labelledby="${id}">
    <h2 id="${id}">${heading}</h2>
    ${opening ? '<p>' + opening + '</p>' : ''}
    ${rows ? `<div class="editorial-table-wrap">
      <table class="editorial-table" aria-labelledby="${id}">
        <thead><tr>${columns.map(column => '<th scope="col">' + column + '</th>').join('')}</tr></thead>
        <tbody>${rows.map(row => '<tr><th scope="row">' + row[0] + '</th><td>' + row[1] + '</td></tr>').join('')}</tbody>
      </table>
    </div>` : ''}
    ${paragraphs ? paragraphs.map(paragraph => '<p>' + paragraph + '</p>').join('\n    ') : ''}
    ${steps ? '<ol>' + steps.map(([label, detail]) => '<li><strong>' + label + '</strong> ' + detail + '</li>').join('') + '</ol>' : ''}
    ${example ? '<p class="editorial-example">' + example + '</p>' : ''}
    ${closing ? '<p>' + closing + '</p>' : ''}
  </section>`;
}

export function renderBlogArticle(article) {
  const { guides } = article;
  const author = editorialAuthors[article.lang];
  const references = article.references || constructionReferences(article);
  return `<main id="contenu">
  <article>
    <header class="editorial-hero">
      <div class="editorial-width">
        <a class="eyebrow" href="${article.blog}">${article.blogLabel}</a>
        <h1>${article.title}</h1>
        <p class="editorial-byline"><a rel="author" href="${author.url}">${author.name}</a>${article.datePublished ? ` · <time datetime="${article.datePublished}">${article.dateLabel}</time>` : ''}</p>
      </div>
    </header>
    <div class="editorial-width editorial-body">
      ${article.intro.map(paragraph => '<p>' + paragraph + '</p>').join('\n      ')}
      <img class="editorial-cover" src="${article.image}" alt="${article.imageAlt}" width="1200" height="900">
      <nav class="editorial-toc" aria-label="${article.contents}">
        <p><strong>${article.contents}</strong></p>
        <ul>${article.sections.map(({ id, heading }) => '<li><a href="#' + id + '">' + heading + '</a></li>').join('')}${guides ? `<li><a href="#construction-guides">${guides.title}</a></li>` : ''}</ul>
      </nav>
      ${article.sections.map(renderSection).join('\n      ')}
      ${guides ? renderConstructionGuides(guides) : ''}
      <section aria-labelledby="article-sources">
        <h2 id="article-sources">${article.sources}</h2>
        <ul>
          ${references.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('\n          ')}
        </ul>
        <p><a class="btn btn-secondary" href="${article.offer[1]}">${article.offer[0]}</a></p>
      </section>
    </div>
  </article>
</main>`;
}

export function blogArticleHead(article, [fr, en]) {
  const url = origin + article.path;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    inLanguage: article.locale,
    url,
    mainEntityOfPage: url,
    image: origin + article.image,
    ...(article.datePublished ? { datePublished: article.datePublished } : {}),
    author: editorialAuthors[article.lang],
    publisher: { '@type': 'Organization', name: 'Essentiel PME', url: origin + '/' },
  };
  return `<title>${article.seoTitle} | ${article.brand}</title>
  <meta name="description" content="${article.description}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="fr-CA" href="${origin + fr.path}">
  <link rel="alternate" hreflang="en-CA" href="${origin + en.path}">
  <link rel="alternate" hreflang="x-default" href="${origin + fr.path}">
  <link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${article.brand}">
  <meta property="og:locale" content="${article.locale.replace('-', '_')}">
  <meta property="og:title" content="${article.title}">
  <meta property="og:description" content="${article.description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin + article.image}">
  <meta property="og:image:alt" content="${article.imageAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

export function constructionArticleTeaser(article) {
  return `<section class="section editorial-feature">
    <div class="section-inner">
      <h2>${article.title}</h2>
      <p>${article.description}</p>
      <a href="${article.path}" class="btn btn-secondary">${article.read} <span aria-hidden="true">→</span></a>
    </div>
  </section>`;
}

export function blogCollectionSchema(articles) {
  const [featured] = articles;
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: featured.lang === 'fr' ? 'Blogue Essentiel PME' : 'SMB Essentials Blog',
    url: origin + featured.blog,
    inLanguage: featured.locale,
    blogPost: articles.map(article => ({
      '@type': 'BlogPosting',
      headline: article.title,
      url: origin + article.path,
      inLanguage: article.locale,
    })),
  };
}

export function renderBlogCollection(articles) {
  const [featured, ...more] = articles;
  const french = featured.lang === 'fr';
  const heading = french ? 'Articles à lire' : 'Articles';
  const guideHeading = french ? 'Guides pratiques' : 'Practical guides';
  const read = french ? 'Lire l’article' : 'Read the article';
  const guides = french ? [
    ['La publicité en ligne pour les PME du Québec', 'Comparez les plateformes et planifiez le budget de vos campagnes.', '/publicite-en-ligne/'],
    ['Mesurer les résultats de votre publicité', 'Suivez les demandes et comprenez ce que vos campagnes vous rapportent.', '/mesurer-ses-resultats/'],
  ] : [
    ['Online advertising for Quebec small businesses', 'Compare platforms and plan what to spend on your campaigns.', '/en/online-advertising/'],
    ['Measuring your advertising results', 'Track enquiries and learn what your campaigns deliver.', '/en/measuring-your-results/'],
  ];
  return `<section class="section editorial-feature" aria-labelledby="featured-article">
    <div class="section-inner">
      <div class="editorial-feature-card">
        <img src="${featured.image}" alt="" width="1200" height="900" loading="lazy">
        <div>
          <span class="eyebrow">${french ? 'Article vedette' : 'Featured article'}</span>
          <h2 id="featured-article">${featured.title}</h2>
          <p>${featured.description}</p>
          <a href="${featured.path}" class="btn btn-secondary">${read} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  </section>
  <section class="section editorial-listing" aria-labelledby="blog-articles">
    <div class="section-inner">
      <h2 id="blog-articles">${heading}</h2>
      <div class="editorial-card-grid">
        ${more.map(article => `<article class="editorial-card">
          <img src="${article.image}" alt="" width="1200" height="900" loading="lazy">
          <div>
            <h3><a href="${article.path}">${article.title}</a></h3>
            <p>${article.description}</p>
          </div>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="blog-guides">
    <div class="section-inner">
      <h2 id="blog-guides">${guideHeading}</h2>
      <div class="editorial-card-grid editorial-guide-grid">
        ${guides.map(([title, description, path]) => `<div class="editorial-card">
          <div>
            <h3><a href="${path}">${title}</a></h3>
            <p>${description}</p>
          </div>
        </div>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}
