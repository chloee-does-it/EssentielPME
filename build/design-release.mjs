/* Apply the approved visual design after the production generator.
 * Conversion code, consent markup and existing SEO are sourced from that build. */
import {readFileSync as read, writeFileSync as write, readdirSync, existsSync, mkdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import { constructionArticles } from './construction-article.mjs';
import { blogArticlePairs } from './blog-articles.mjs';
import {
 blogArticleHead, blogCollectionSchema, constructionArticleTeaser, renderBlogArticle, renderBlogCollection,
} from './blog-editorial.mjs';
const articlePairs = [...blogArticlePairs, constructionArticles];
const articles = articlePairs.flat();
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const out=join(root,'site'), design=join(root,'build/design');
const websitePath = '/sites-web/';
const websitePage = websitePath.slice(1) + 'index.html';
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);
const match=(s,re)=>s.match(re)?.[0]||'';
const integrationFR=read(join(out,'industries/construction/index.html'),'utf8');
const integrationEN=read(join(out,'en/industries/construction/index.html'),'utf8');
const home=read(join(out,'index.html'),'utf8');
const gtm=match(home,/<script>window.dataLayer[\s\S]*?<!-- End Google Tag Manager -->/);
const noscript=match(home,/<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->/);
const consent=s=>match(s,/<div class="consent-overlay[\s\S]*?(?=<script src="\/assets\/js\/config.js")/);
const head=s=>match(s,/<head>[\s\S]*?<\/head>/);
const main=s=>match(s,/<main\b[\s\S]*?<\/main>/);
const header=s=>match(s,/<header class="ep-header"[\s\S]*?<\/header>/);
const footer=s=>match(s,/<footer class="ep-footer"[\s\S]*?<\/footer>/).replace(' · Proposition de site complet','').replace(' · Full website preview','');
const contactStrip = s => match(s, /<section class="ep-contact-strip"[\s\S]*?<\/section>/);
const allResources = ['industries/index.html', 'ressources/index.html', 'en/industries/index.html', 'en/resources/index.html'];
const newPages = [websitePage, 'en/websites/index.html', ...allResources];
const standalone = ['index.html', 'en/index.html', websitePage, 'en/websites/index.html', 'publicite/index.html', 'en/advertising/index.html'];
const redesigned = [...standalone, ...newPages, ...['a-propos', 'en/about', 'plateformes', 'en/platforms', 'publicite-en-ligne', 'en/online-advertising', 'mesurer-ses-resultats', 'en/measuring-your-results'].map(path => path + '/index.html')];
const commonScripts='<script src="/assets/js/config.js"></script><script src="/assets/js/main.js"></script><script src="/assets/design-shell.js" defer></script>';
const styles='<link rel="stylesheet" href="/assets/preview-shell.css?v=20261203"><link rel="stylesheet" href="/assets/preview-interior.css?v=20261203">';
let added=[];
for(const f of files(design).filter(f=>f.endsWith('.html'))){
 const rel=f.slice(design.length+1),target=join(out,rel),preview=read(f,'utf8');
 const original=existsSync(target)?read(target,'utf8'):null;
 const industry=/^(en\/)?industries\/[^/]+\/index.html$/.test(rel);
 const newPage=newPages.includes(rel);
 const custom=redesigned.includes(rel)||!original||industry;
 const en=rel.startsWith('en/');
 let html;
 if(!custom){
  // Retain current contact calendar, forms, guide downloads, legal copy and landing conversions.
  let h=head(original).replace('</head>',styles+'<link rel="stylesheet" href="/assets/inside-pages.css"></head>');
  const body=match(preview,/<body[^>]*>/)||'<body>';
  html=original.slice(0,original.indexOf('<head>'))+h+body+noscript+header(preview)+'<div class="we-page">'+(main(original)||original.split(/<body[^>]*>/)[1].split('<footer')[0].replace(/<!--[\s\S]*?-->/g,'').replace(/<noscript>[\s\S]*?<\/noscript>/g,'').replace(/<header[\s\S]*?<\/header>/,''))+'</div>'+footer(preview)+consent(original)+commonScripts+'</body></html>';
  const stagedMain = match(preview, /<main[^>]*>/);
  const insideClass = stagedMain.match(/class="(inside-page [^"]+)"/)?.[1];
  if (insideClass) html=html.replace(/<main\b(?![^>]*class=)/, '<main class="'+insideClass+'"');
  if (/^(en\/)?contact\/index.html$/.test(rel)) {
   const intro = match(preview, /<section class="inside-intro">[\s\S]*?<\/section>/);
   html=html.replace(/(<main[^>]*>\s*)<section[\s\S]*?<\/section>/, (_, opening) => opening + intro)
    .replace('<section class="section"', '<section id="contact-booking" class="section"');
  }
  html=html.replace('<footer class="ep-footer"', contactStrip(preview)+'<footer class="ep-footer"');
 }else{
  html=preview.replace(/<meta name="robots"[^>]*>/g,'').replace(/<div class="ep-ribbon">[\s\S]*?<\/div>/g,'').replace(' · Proposition de site complet','').replace(' · Full website preview','');
  html=html.replace(/<script src="\/assets\/preview-shell.js"[^>]*><\/script>/g,'');
  html=html.replace('</body>',consent(original||(en?integrationEN:home))+commonScripts+'</body>');
  html=html.replace(/<link rel="(?:canonical|alternate)"[^>]*>/g,'');
  let extra=gtm;
  if(original&&!newPage){
   extra += [...head(original).matchAll(/<link rel="(?:canonical|alternate)"[^>]*>/g)].map(m=>m[0]).join('\n');
   // Preserve organization identity; refresh service schema for the visible dual offer.
   extra += [...head(original).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].filter(m=>JSON.parse(m[1])['@type']==='Organization').map(m=>m[0]).join('');
  }else{
   const path=rel==='index.html'?'/':'/'+rel.replace(/index.html$/,'');added.push(path);
   extra+='<link rel="canonical" href="https://essentielpme.com'+path+'">';
  }
  if(rel==='index.html'){
   html=html.replace(/<title>.*?<\/title>/,'<title>Sites web et publicité en ligne au Québec | Essentiel PME</title>');
  }
  html=html.replace(/<meta property="og:(?:url|type|title|description|image)"[^>]*>/g,'');
  const title=match(html,/<title>.*?<\/title>/).replace(/<\/?title>/g,'');
  const description=html.match(/<meta name="description" content="([^"]*)"/)?.[1]||'Sites web WordPress et publicité en ligne pour les PME du Québec. Des forfaits clairs et un accompagnement au Québec.';
  const url='https://essentielpme.com/'+rel.replace(/index.html$/,'');
  if(!html.includes('name="description"'))extra+='<meta name="description" content="'+description+'">';
  extra+='<meta property="og:url" content="'+url+'"><meta property="og:type" content="website"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'"><meta property="og:image" content="https://essentielpme.com/assets/img/og-cover.png">';
  extra+='<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':industry||[websitePage,'en/websites/index.html','publicite/index.html','en/advertising/index.html'].includes(rel)?'Service':'WebPage',name:title,description,url,provider:{'@type':'Organization',name:'Essentiel PME',url:'https://essentielpme.com/'}})+'</script>';
  if(industry){
   const integration=rel.startsWith('en/')?integrationEN:integrationFR;
   extra += [...head(integration).matchAll(/<(?:script|link)[^>]*(?:booking\/|industry-landing.mjs)[^>]*>(?:<\/script>)?/g)].map(m=>m[0]).join('');
   const dialog=match(integration,/<dialog class="lp-booking-dialog"[\s\S]*?<\/dialog>/);
   html=html.replace('</main>',dialog+'</main>');
   const subscribe=match(original,/<form[^>]*data-subscribe-form[\s\S]*?<\/form>/);
   if(subscribe){const msg=match(original,/<p data-subscribe-msg[\s\S]*?<\/p>/);html=html.replace('</main>','<section class="section-white section-pad"><div class="lp-container"><h2>'+(rel.startsWith('en/')?'Get updates from our blog':'Recevez les nouvelles de notre blogue')+'</h2>'+subscribe+msg+'</div></section></main>')}
   html=html.replace(/(<a class="lp-cta"[^>]*data-plan-name="[^"]*")/g,'$1 data-lp-book="forfait"');
   // Restore booking hooks for ad plans, without binding website offers to ad plan selection.
   html=html.replace(/<a class="lp-cta" href="(\/en\/contact\/|\/contact\/)">([^<]*(?:↗)?)/g,'<a class="lp-cta" href="$1" data-lp-book="page">$2');
   for(const name of ['Essentiel Performance','Essentiel Plus','Essentiel']){
    const old=match(original,new RegExp('<a class="lp-cta"[^>]*data-plan-name="'+name+'"[^>]*>[\\s\\S]*?<\\/a>'));
    const panel=name==='Essentiel'?'depart':name==='Essentiel Plus'?'croissance':'performance';
    if(old)html=html.replace(new RegExp('(<[^>]+id="panel-'+panel+'"[\\s\\S]*?)(<a class="lp-cta"[^>]*>[\\s\\S]*?<\\/a>)'),(_,before)=>before+old);
   }
  }
  // Base CSS supplies consent UI styling; approved design overrides remain later in the cascade.
  html=html.replace('<head>','<head><link rel="stylesheet" href="'+(standalone.includes(rel)?'/assets/css/design-consent.css':'/assets/css/styles.css')+'">').replace('</head>',extra+'</head>').replace(/(<body[^>]*>)/,'$1'+noscript);
 }
 // Link each language to the same page, including the new directory and website variants.
 const route = '/' + rel.replace(/index.html$/, '');
 const languageTarget = header(preview).match(/class="ep-language" href="([^"]+)"/)?.[1];
 if (languageTarget && (redesigned.includes(rel) || industry)) {
  html=html.replace(/<link rel="alternate" hreflang="[^"]+"[^>]*>/gi, '');
  const alternates = [[en ? 'en-CA' : 'fr-CA',route],[en ? 'fr-CA' : 'en-CA',languageTarget]];
  html=html.replace('</head>',alternates.map(([lang,path]) => '<link rel="alternate" hreflang="'+lang+'" href="https://essentielpme.com'+path+'">').join('')+'</head>');
 }
 const featured = constructionArticles.find(article => rel === article.blog.slice(1) + 'index.html');
 const teaser = constructionArticles.find(article => rel === article.industry.slice(1) + 'index.html')
   || (['ressources/index.html','en/resources/index.html'].includes(rel) ? constructionArticles[en?1:0] : null);
 if (featured) {
  const localized = articles.filter(article => article.lang === featured.lang);
  html = html.replace('<!-- Published blog content -->', () => renderBlogCollection(localized))
   .replace('</head>', () => `<script type="application/ld+json">${JSON.stringify(blogCollectionSchema(localized))}</script></head>`);
 }
 if (teaser) html = html.replace('</main>', () => constructionArticleTeaser(teaser) + '</main>');
 if (featured || teaser) html = html.replace('</head>', '<link rel="stylesheet" href="/assets/css/editorial.css"></head>');
 // Production shell has no preview submit handlers or demo styling.
 html=html.replaceAll('/assets/preview-shell.css"','/assets/preview-shell.css?v=20261203"');
 html=html.replace(/^[ \t]+$/gm,'');
 mkdirSync(dirname(target),{recursive:true});write(target,html);
}
for (const pair of articlePairs) {
 for (const article of pair) {
  const alternate = pair.find(page => page !== article);
  const blog = read(join(out, article.blog.slice(1), 'index.html'), 'utf8');
  const articleHeader = header(blog).replace(
   `class="ep-language" href="${alternate.blog}"`,
   `class="ep-language" href="${alternate.path}" hreflang="${alternate.locale}"`,
  );
  const target = join(out, article.path.slice(1), 'index.html');
  const html = `<!doctype html>
<html lang="${article.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${blogArticleHead(article, pair)}
  <link rel="stylesheet" href="/assets/css/styles.css">
  ${styles}
  <link rel="stylesheet" href="/assets/css/editorial.css">
  ${gtm}
</head>
<body class="ep-legacy ep-harmonized">
  ${noscript}
  ${articleHeader}
  <div class="we-page">
    ${renderBlogArticle(article)}
  </div>
  ${contactStrip(blog)}
  ${footer(blog)}
  ${consent(blog)}
  ${commonScripts}
</body>
</html>
`;
  mkdirSync(dirname(target), {recursive: true});
  write(target, html.replace(/^[ \t]+$/gm, ''));
  added.push(article.path);
 }
}
const sitemap=join(out,'sitemap.xml');let xml=read(sitemap,'utf8');
for(const path of added)if(!xml.includes('<loc>https://essentielpme.com'+path+'</loc>'))xml=xml.replace('</urlset>','  <url><loc>https://essentielpme.com'+path+'</loc></url>\n</urlset>');
write(sitemap,xml);
const articleLinks = articles.map(article =>
 `- [${article.title}](https://essentielpme.com${article.path})`
).join('\n');
write(join(out,'llms.txt'),read(join(out,'llms.txt'),'utf8')+'\n## Sites web WordPress\n- https://essentielpme.com'+websitePath+' : forfaits 3 999 $, 6 499 $ et 11 499 $ CAD, taxes en sus.\n\n## Articles du blogue\n'+articleLinks+'\n');
// Keep bookmarks and campaign links working on static previews as well.
write(join(out, 'sites-web.html'), `<!doctype html>
<html lang="fr-CA">
<head>
  <meta charset="utf-8">
  <title>Création de sites web | Essentiel PME</title>
  <link rel="canonical" href="https://essentielpme.com${websitePath}">
  <script>location.replace('${websitePath}' + location.search + location.hash)</script>
  <noscript><meta http-equiv="refresh" content="0; url=${websitePath}"></noscript>
</head>
<body>
  <p>Cette page a déménagé. <a href="${websitePath}">Voir les forfaits de création de sites web</a>.</p>
</body>
</html>
`);
console.log('Approved design applied with production integrations preserved.');
