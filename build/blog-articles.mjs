const datePublished = '2026-12-02';

const locales = {
  fr: { lang: 'fr', locale: 'fr-CA', brand: 'Essentiel PME', blog: '/blogue/', blogLabel: 'Blogue', position: 'Stratège principal et fondateur', contents: 'Dans cet article', sources: 'À consulter', dateLabel: '2 décembre 2026' },
  en: { lang: 'en', locale: 'en-CA', brand: 'SMB Essentials', blog: '/en/blog/', blogLabel: 'Blog', position: 'Lead strategist and founder', contents: 'In this article', sources: 'Further reading', dateLabel: 'December 2, 2026' },
};

const pricingImage = '/assets/img/lp-services-pro-detail.webp';
const adsImage = '/assets/img/lp-services-pro-hero.webp';
const leadsImage = '/assets/img/lp-construction-detail.webp';
const googleSource = 'https://support.google.com/google-ads/answer/9510373';
const metaSource = 'https://www.facebook.com/business/ads/ad-objectives/lead-generation/lead-ads-with-forms';
const analyticsSource = 'https://support.google.com/analytics/answer/12923437';

const pairs = [
  [
    {
      slug: 'prix-site-web-pme-quebec',
      title: 'Combien coûte un site web professionnel pour une PME au Québec?',
      seoTitle: 'Prix d’un site web pour PME au Québec',
      description: 'Comparez les forfaits de création de sites web, les coûts récurrents et les éléments à vérifier avant de signer une soumission au Québec.',
      image: pricingImage,
      imageAlt: 'Maquette de site web ouverte sur un ordinateur portable',
      intro: [
        'Une soumission prévoit la rédaction, l’hébergement et un formulaire testé. L’autre indique simplement « site de cinq pages ». Pour comparer les prix, il faut d’abord savoir ce qui sera livré et combien le site coûtera après sa mise en ligne.',
        '<strong>Chez Essentiel PME, un site WordPress professionnel coûte de 3&nbsp;999&nbsp;$ à 11&nbsp;499&nbsp;$ CA avant taxes, selon le forfait.</strong> Une boutique en ligne ou une intégration sur mesure fait l’objet d’un devis distinct. Voici ce qui change d’un forfait à l’autre et les questions à poser à votre fournisseur.',
      ],
      sections: [
        {
          id: 'prix-et-inclusions', heading: 'Quel budget prévoir et qu’est-ce qui est inclus?',
          opening: 'Voici les forfaits affichés par Essentiel PME en décembre 2026. Les prix sont par projet, en dollars canadiens, avant taxes. Un même ensemble de pages est décliné en français et en anglais.',
          columns: ['Forfait et prix', 'Ce que le site ajoute'],
          rows: [
            ['Essentiel · 3&nbsp;999&nbsp;$', 'Jusqu’à cinq pages pour présenter l’entreprise et ses services. Rédaction, maquettes, référencement de base et formulaire de contact testé.'],
            ['Essentiel Plus · 6&nbsp;499&nbsp;$', 'Jusqu’à huit pages. Recherche de mots-clés, référencement avancé et une page d’atterrissage avec suivi de son formulaire testé.'],
            ['Essentiel Performance · 11&nbsp;499&nbsp;$', 'Jusqu’à douze pages. Deux pages d’atterrissage, connexion au CRM, tableau de bord et suivi de cinq actions au maximum.'],
          ],
          closing: 'Les pages d’atterrissage comptent dans le total. Le domaine standard et l’hébergement sont inclus la première année. Consultez les <a href="/sites-web/">forfaits de création de sites web</a> pour les prix et les inclusions à jour.',
        },
        {
          id: 'ce-qui-fait-varier-le-prix', heading: 'Qu’est-ce qui fait varier le prix d’un site?',
          paragraphs: [
            'Le nombre de pages donne un premier repère. La quantité de contenu qu’il faut préparer compte aussi. Si vous avez déjà des textes, des photos et une identité visuelle, le travail diffère d’un projet où tout est à créer. Pour un site bilingue, demandez qui rédige et révise chaque version.',
            'La complexité augmente aussi quand le site doit se connecter à un système de réservation, à un CRM ou à une boutique. Une refonte peut demander de récupérer des contenus, de rediriger les anciennes adresses et de tester les formulaires après la migration. Ajoutez ces éléments au devis dès le départ.',
          ],
          example: '<strong>Exemple.</strong> Une entreprise d’entretien paysager qui veut présenter trois services, montrer ses réalisations et recevoir des demandes peut commencer avec un site vitrine. Si elle veut une page distincte pour ses annonces de déneigement et savoir combien de demandes cette page génère, elle doit prévoir la page et son suivi.',
        },
        {
          id: 'couts-recurrents', heading: 'Quels coûts prévoir après le lancement?',
          opening: 'Demandez le coût annuel du domaine, de l’hébergement, des licences et de l’entretien. Vérifiez aussi qui fait les mises à jour, qui restaure une sauvegarde si nécessaire et combien coûte une modification ponctuelle.',
          example: '<strong>Pour comparer deux devis sur trois ans</strong>, additionnez le prix de création et les frais des trois premières années. Si l’hébergement est inclus la première année, ajoutez seulement les renouvellements des années deux et trois. La gestion publicitaire et le budget versé aux plateformes se calculent à part.',
        },
        {
          id: 'comparer-les-soumissions', heading: 'Quoi vérifier avant de signer?',
          steps: [
            ['Pages et contenu.', 'Demandez la liste des pages, des langues et des contenus à fournir.'],
            ['Formulaires et intégrations.', 'Précisez qui reçoit les demandes et comment vous vérifierez qu’elles arrivent.'],
            ['Accès et entretien.', 'Confirmez qui contrôle le domaine, le site et les comptes, puis demandez les frais de renouvellement par écrit.'],
          ],
          closing: 'Si votre site reçoit déjà du trafic, commencez par établir où les visiteurs décrochent. Un problème circonscrit à une page peut se régler avec une modification ciblée. <a href="/blogue/site-web-visites-peu-demandes/">Voyez comment diagnostiquer un site qui attire des visites, mais peu de demandes.</a>',
        },
      ],
      references: [['Les forfaits WordPress d’Essentiel PME', '/sites-web/'], ['Site web et publicité pour les entrepreneurs en construction', '/blogue/site-web-publicite-construction/']],
      offer: ['Comparer les forfaits de création de sites web', '/sites-web/'],
    },
    {
      slug: 'small-business-website-cost-quebec',
      title: 'How much does a professional small business website cost in Quebec?',
      seoTitle: 'Small business website costs in Quebec',
      description: 'Compare professional website packages, ongoing expenses and what to ask about before accepting a website quote in Quebec.',
      image: pricingImage,
      imageAlt: 'Website mockup open on a laptop',
      intro: [
        'One quote includes copywriting, hosting and a tested contact form. Another simply says “five-page website.” To compare prices, start with what each supplier will deliver and how much the site will cost after launch.',
        '<strong>A professional WordPress website from SMB Essentials costs CAD $3,999 to $11,499 before tax, depending on the package.</strong> Online stores and custom integrations are quoted separately. Here is what changes between packages and what to ask a supplier before signing.',
      ],
      sections: [
        {
          id: 'pricing-and-inclusions', heading: 'What should you budget and what is included?',
          opening: 'These are SMB Essentials prices as of December 2026, per project in Canadian dollars before tax. The same set of pages is written in French and English.',
          columns: ['Package and price', 'What it adds'],
          rows: [
            ['Essentiel · $3,999', 'Up to five pages for your business and its services, including copywriting, mockups, basic on-page SEO and a tested contact form.'],
            ['Essentiel Plus · $6,499', 'Up to eight pages, with keyword research, advanced SEO and one landing page with tested form tracking.'],
            ['Essentiel Performance · $11,499', 'Up to twelve pages, two landing pages, a CRM connection, a reporting dashboard and tracking for up to five actions.'],
          ],
          closing: 'Landing pages count toward the package limit. A standard domain and hosting are included for the first year. See the <a href="/sites-web/" hreflang="fr-CA">current website packages (French)</a> for full details.',
        },
        {
          id: 'what-affects-cost', heading: 'What affects the cost of a website?',
          paragraphs: [
            'Page count is a starting point. The content matters too. If you already have copy, photos and a visual identity, the work is different from a project that starts from scratch. For a bilingual website, ask who writes and reviews each version.',
            'Booking software, a CRM and an online store add complexity. A redesign can involve salvaging content, redirecting old addresses and checking forms after the migration. Include those items in the quote early.',
          ],
          example: '<strong>Example.</strong> A landscaping company that wants to explain three services, show its work and receive enquiries can start with a simple business site. If it needs a dedicated page for its snow removal ads and wants to track which enquiries come through that page, budget for the page and the tracking.',
        },
        {
          id: 'ongoing-costs', heading: 'What will you pay after launch?',
          opening: 'Ask about annual domain, hosting, licence and maintenance fees. Find out who runs updates, who can restore a backup and what occasional changes cost.',
          example: '<strong>To compare quotes over three years</strong>, add the build price and the fees due in the first three years. If hosting is included for the first year, count the renewals in years two and three. Track campaign management and ad spend separately.',
        },
        {
          id: 'compare-quotes', heading: 'What should you check before signing?',
          steps: [
            ['Pages and content.', 'Ask for the list of pages, languages and material you need to supply.'],
            ['Forms and integrations.', 'Confirm who receives enquiries and how you will check that they arrive.'],
            ['Access and maintenance.', 'Confirm who controls the domain, site and accounts, and get renewal costs in writing.'],
          ],
          closing: 'If your site already gets traffic, first look for the point where visitors stop. A problem on one page may call for a focused update. <a href="/en/blog/website-traffic-few-leads/">See how to diagnose a site that gets traffic but few enquiries.</a>',
        },
      ],
      references: [['Current WordPress packages (French)', '/sites-web/'], ['Websites and advertising for construction contractors', '/en/blog/websites-online-advertising-construction/']],
      offer: ['Discuss your website project', '/en/contact/'],
    },
  ],
  [
    {
      slug: 'google-ads-ou-meta-ads-pme-locale',
      title: 'Google Ads ou Meta Ads pour une PME locale?',
      seoTitle: 'Google Ads ou Meta Ads pour une PME locale?',
      description: 'Choisissez votre premier canal publicitaire selon le service que vous vendez, les habitudes de vos clients, votre territoire et votre budget.',
      image: adsImage,
      imageAlt: 'Dirigeant de PME préparant un plan à son bureau',
      intro: [
        'Un propriétaire dont le chauffe-eau vient de lâcher cherche un plombier tout de suite. Une personne qui songe à aménager sa terrasse peut commencer à y réfléchir après avoir vu une réalisation sur Instagram.',
        '<strong>Commencez par Google Ads sur le réseau de recherche quand vos clients cherchent déjà votre service. Testez Meta Ads quand une image, une vidéo ou une offre peut leur donner envie de s’y intéresser.</strong> Votre choix dépend ensuite du territoire desservi et du coût que vous pouvez payer pour obtenir un client.',
      ],
      sections: [
        {
          id: 'choisir-selon-le-service', heading: 'Quel canal tester selon ce que vous vendez?',
          columns: ['Votre situation', 'Le premier test à faire'],
          rows: [
            ['Les clients cherchent un service précis dans leur ville.', 'Google Ads sur le réseau de recherche. Faites correspondre la requête, le service annoncé et la page de destination.'],
            ['Vos réalisations ou votre offre se comprennent mieux en images.', 'Meta Ads sur Facebook ou Instagram. Montrez un projet, un produit ou une transformation, puis donnez une prochaine étape claire.'],
            ['Vous desservez un petit territoire et les recherches sont rares.', 'Vérifiez d’abord le volume des recherches locales. Un test Meta peut valoir la peine si votre offre a un angle visuel et rejoint une clientèle assez large dans votre territoire.'],
          ],
          closing: 'Une même entreprise peut utiliser les deux. Pour une entreprise de rénovation, Google peut servir à répondre aux recherches pour une cuisine, tandis que Meta peut diffuser des avant-après qui donnent envie d’explorer des projets similaires.',
        },
        {
          id: 'destination-et-formulaire', heading: 'Où envoyer les personnes qui cliquent?',
          paragraphs: [
            'Sur Google, envoyez les visiteurs vers la page du service recherché. Une annonce pour un entretien de thermopompe à Sherbrooke devrait mener à une page qui explique ce service, indique le territoire et permet de faire une demande.',
            'Sur Meta, vous pouvez utiliser un formulaire instantané ou un formulaire sur votre site. Si les clients ont besoin de voir des réalisations, de connaître votre prix de départ ou de comprendre ce qu’inclut le service, une bonne page de destination peut les aider. Avec un formulaire instantané, posez les questions nécessaires pour que votre équipe puisse qualifier la demande et rappeler.',
          ],
        },
        {
          id: 'budget-de-test', heading: 'Comment établir un budget de test?',
          paragraphs: [
            'Choisissez un service, une zone et un objectif mesurable. Si votre budget est serré, commencez avec un seul canal. Prévoyez le budget versé à la plateforme et, s’il y a lieu, les frais de gestion, de création et de suivi.',
            'Partez de votre marge et de la proportion de demandes pertinentes que vous transformez en clients. Si vous pouvez consacrer 300&nbsp;$ à l’acquisition d’un client et que vous en signez un pour quatre demandes pertinentes, votre repère est de 75&nbsp;$ par demande pertinente. Déduisez les frais de gestion de votre budget total avant de fixer votre cible média. Ce calcul est illustratif, et le coût réel dépend de votre campagne.',
          ],
        },
        {
          id: 'evaluer-le-premier-test', heading: 'Comment déterminer si le premier test fonctionne?',
          steps: [
            ['Notez le résultat après le clic.', 'Vérifiez si la personne a soumis le formulaire ou appelé, selon l’action que vous cherchez.'],
            ['Qualifiez les demandes.', 'Marquez celles qui correspondent au service et au territoire. Si possible, notez aussi les ventes.'],
            ['Corrigez le point faible.', 'Si les demandes viennent de la mauvaise région, vérifiez le ciblage. Si vous obtenez des clics sans demande, testez le formulaire et la page sur mobile.'],
          ],
          closing: 'Pour aller plus loin, consultez la <a href="/blogue/site-web-visites-peu-demandes/">méthode pour diagnostiquer un site qui reçoit peu de demandes</a>.',
        },
      ],
      references: [['Google Ads · Campagnes sur le réseau de recherche', googleSource + '?hl=fr'], ['Meta · Publicités avec formulaire', metaSource + '?locale=fr_CA'], ['Guide de la publicité en ligne pour les PME du Québec', '/publicite-en-ligne/']],
      offer: ['Voir les forfaits de gestion publicitaire', '/publicite/'],
    },
    {
      slug: 'google-ads-vs-meta-ads-local-business',
      title: 'Google Ads or Meta Ads for a local small business?',
      seoTitle: 'Google Ads vs. Meta Ads for local businesses',
      description: 'Choose where to run your first local ad campaign based on your service, customer behaviour, service area and budget.',
      image: adsImage,
      imageAlt: 'Small business owner planning their next steps at a desk',
      intro: [
        'A homeowner whose water heater just broke needs a plumber right away. Someone thinking about a new patio might start planning after seeing a completed project on Instagram.',
        '<strong>Start with Google Search ads when customers already search for your service. Test Meta Ads when a photo, video or offer can get people interested.</strong> Then consider the area you can serve and how much you can spend to win a customer.',
      ],
      sections: [
        {
          id: 'choose-by-service', heading: 'Which channel should you test for your service?',
          columns: ['Your situation', 'What to test first'],
          rows: [
            ['Customers search for a specific service in their city.', 'Google Search ads. Match the search, the advertised service and the landing page.'],
            ['Photos or video explain your work or offer more clearly.', 'Meta Ads on Facebook or Instagram. Show a product, project or transformation, then give people a clear next step.'],
            ['You serve a small area and few people search for your service.', 'Check local search demand first. Meta may be worth testing if you can show the offer visually and reach enough potential customers in your service area.'],
          ],
          closing: 'The same business can use both. A renovation contractor can run Google Ads for kitchen renovation searches and show before-and-after projects on Meta to reach people who are starting to explore their options.',
        },
        {
          id: 'landing-page-or-form', heading: 'Where should people go after they click?',
          paragraphs: [
            'On Google, send visitors to the page for the service they searched for. An ad for heat pump maintenance in Sherbrooke should lead to a page that explains the service, shows where you operate and lets the visitor get in touch.',
            'On Meta, you can use an instant form or a form on your website. If customers need to see your work, check a starting price or understand what is included, a landing page can answer those questions. If you use an instant form, ask the questions your team needs to assess the enquiry and call the customer back.',
          ],
        },
        {
          id: 'plan-test-budget', heading: 'How should you set a test budget?',
          paragraphs: [
            'Pick one service, one service area and one measurable outcome. If the budget is tight, start with one channel. Account for what you pay the platform and any management, creative or tracking costs.',
            'Start with your margin and the share of relevant enquiries that become customers. If you can spend $300 to win a customer and sign one out of every four relevant enquiries, your starting figure is $75 per relevant enquiry. Subtract management costs from your total budget before setting an ad spend target. This is an example, and actual costs depend on the campaign.',
          ],
        },
        {
          id: 'judge-first-test', heading: 'How do you tell whether your first test is working?',
          steps: [
            ['Track what happens after the click.', 'Check whether the visitor submitted the form or called, depending on the outcome you want.'],
            ['Qualify the enquiries.', 'Flag requests that fit your service and area. Track sales as well if you can.'],
            ['Fix the weak spot.', 'If leads come from outside your area, check targeting. If clicks produce few enquiries, test the form and landing page on a phone.'],
          ],
          closing: 'See <a href="/en/blog/website-traffic-few-leads/">how to diagnose a site that gets traffic but few enquiries</a> for a closer look at what happens after the ad click.',
        },
      ],
      references: [['Google Ads · Search campaigns', googleSource], ['Meta · Lead ads with forms', metaSource], ['Online advertising guide for Quebec small businesses', '/en/online-advertising/']],
      offer: ['See our managed advertising packages', '/en/advertising/'],
    },
  ],
  [
    {
      slug: 'site-web-visites-peu-demandes',
      title: 'Pourquoi mon site reçoit-il des visites, mais peu de demandes?',
      seoTitle: 'Site web avec du trafic et peu de demandes',
      description: 'Diagnostiquez un site web qui reçoit des visites, mais peu de demandes en vérifiant le formulaire, la page d’entrée et la provenance du trafic.',
      image: leadsImage,
      imageAlt: 'Entrepreneur consultant une page web de projet sur un portable',
      intro: [
        'Votre rapport affiche des centaines de visites. Dans votre boîte de réception, presque rien. Avant de reprendre le site ou d’augmenter le budget pub, faites une demande vous-même depuis un téléphone.',
        '<strong>Vérifiez dans cet ordre que la demande arrive, que la page aide le visiteur à décider et que le trafic correspond au service vendu.</strong> Une fois ces trois points éclaircis, les chiffres vous aident à décider où intervenir.',
      ],
      sections: [
        {
          id: 'tester-la-reception', heading: 'Le formulaire fonctionne-t-il du début à la fin?',
          paragraphs: [
            'Envoyez une demande d’essai depuis un téléphone. Vérifiez que la confirmation s’affiche et que la demande arrive dans la boîte courriel ou le CRM où votre équipe la traite. Regardez aussi si la demande est visible pour la bonne personne et si le numéro de téléphone affiché sur le site compose le bon numéro.',
            'Comparez ensuite ce qui arrive réellement avec ce que votre outil d’analytique mesure. Si le formulaire reçoit dix demandes et que votre rapport indique zéro, vérifiez la configuration de l’événement, le consentement et la période du rapport. Si l’événement part au clic sur « Envoyer », déclenchez-le après la confirmation de l’envoi pour éviter de compter les erreurs comme des demandes.',
          ],
        },
        {
          id: 'verifier-la-page', heading: 'La page donne-t-elle une raison de faire une demande?',
          paragraphs: [
            'Ouvrez la page où les visiteurs arrivent le plus souvent. En quelques secondes, doit-on pouvoir comprendre le service, la zone desservie et le résultat attendu? Vérifiez aussi où se trouve le bouton de contact et ce qui se passe après avoir fait une demande.',
            'Un service spécialisé gagne à montrer une réalisation comparable. Une clinique qui prend des rendez-vous peut afficher les disponibilités ou indiquer comment les obtenir. Pour un premier contact, gardez les champs dont votre équipe a besoin pour répondre ou qualifier la demande. Testez le tout sur un petit écran.',
          ],
        },
        {
          id: 'comprendre-le-trafic', heading: 'Les bonnes personnes arrivent-elles sur la page?',
          opening: 'Dans GA4, le rapport d’acquisition du trafic permet de comparer les sessions selon leur source. Croisez ensuite l’information avec les pages d’entrée et les demandes reçues. Analysez séparément les requêtes des campagnes de recherche et les messages des annonces sociales.',
          columns: ['Ce que vous observez', 'Ce que vous vérifiez'],
          rows: [
            ['Les demandes arrivent, mais l’analytique en compte peu.', 'Le bon événement, sa confirmation, les règles de consentement et la période du rapport.'],
            ['Les recherches et les annonces correspondent au service, mais la page reçoit peu de demandes.', 'Les preuves, l’appel à l’action sur mobile et les étapes du formulaire.'],
            ['Les demandes proviennent souvent de la mauvaise région ou concernent un autre service.', 'Le territoire, les termes de recherche et la promesse de l’annonce.'],
            ['Les demandes sont pertinentes, mais les ventes restent faibles.', 'Le délai de réponse, la qualification et les étapes qui mènent à une soumission.'],
          ],
          example: '<strong>Exemple illustratif.</strong> Une page reçoit 400 sessions. Le formulaire enregistre huit demandes et l’équipe en valide deux. Cela représente 2&nbsp;% de demandes par session et 0,5&nbsp;% de demandes pertinentes par session. Avant de refaire la page, vérifiez ce que les six autres personnes cherchaient.',
        },
        {
          id: 'choisir-la-premiere-correction', heading: 'Quelle correction apporter en premier?',
          opening: 'Corrigez d’abord ce qui empêche une demande d’arriver. Si le parcours fonctionne, choisissez une hypothèse précise, par exemple déplacer le bouton de soumission ou clarifier le territoire. Comparez ensuite les demandes pertinentes sur des périodes et des sources comparables. Si le volume est faible, évitez de tirer une conclusion d’une seule semaine.',
          closing: 'Si le problème tient surtout à l’origine du trafic, consultez aussi <a href="/blogue/google-ads-ou-meta-ads-pme-locale/">notre comparatif Google Ads et Meta Ads pour les PME locales</a>.',
        },
      ],
      references: [['Google Analytics · Rapport d’acquisition du trafic', analyticsSource + '?hl=fr'], ['Guide pratique pour mesurer vos résultats', '/mesurer-ses-resultats/'], ['Exemple pour les entrepreneurs en construction', '/blogue/site-web-publicite-construction/']],
      offer: ['Parler de votre site ou de vos campagnes', '/contact/'],
    },
    {
      slug: 'website-traffic-few-leads',
      title: 'Why does my website get traffic but few enquiries?',
      seoTitle: 'Website getting traffic but few enquiries?',
      description: 'Find out why your website gets traffic but few enquiries by checking the form, the landing page and where visitors come from.',
      image: leadsImage,
      imageAlt: 'Contractor reviewing a project web page on a laptop',
      intro: [
        'Your report shows hundreds of visits. Your inbox is almost empty. Before rebuilding the site or spending more on ads, try submitting an enquiry from your phone.',
        '<strong>Check whether the enquiry arrives, whether the page helps the visitor decide, and whether the traffic fits the service you sell.</strong> Once you know those three things, the numbers can help you choose what to fix.',
      ],
      sections: [
        {
          id: 'test-enquiry-delivery', heading: 'Does the form work from start to finish?',
          paragraphs: [
            'Send a test enquiry from a phone. Make sure you see the confirmation and that the enquiry reaches the inbox or CRM your team uses. Confirm that the right person can see it and that the number on your site connects to the correct phone line.',
            'Next, compare what actually arrives with what analytics records. If the form receives ten enquiries and the report shows zero, check the event configuration, consent and the date range. If the event fires when someone clicks “Submit,” move it to successful submission so errors do not count as enquiries.',
          ],
        },
        {
          id: 'check-the-page', heading: 'Does the page give people a reason to get in touch?',
          paragraphs: [
            'Open the page where visitors most often arrive. Can you quickly tell what the service is, where it is available and what you can expect? Check where the contact button appears and what happens after an enquiry.',
            'A specialist service can show a comparable project. A clinic can show availability or explain how to book. For the first contact, keep the fields your team needs to reply or qualify the enquiry. Test the page on a small screen.',
          ],
        },
        {
          id: 'understand-traffic', heading: 'Are the right people landing on the page?',
          opening: 'In GA4, the Traffic acquisition report lets you compare sessions by source. Look at that alongside landing pages and the enquiries you actually received. Review search campaign terms and social ad messages separately.',
          columns: ['What you see', 'What to check'],
          rows: [
            ['Enquiries arrive, but analytics counts few of them.', 'The event, how it is confirmed, consent rules and the report date range.'],
            ['Searches and ads match the service, but the page gets few enquiries.', 'Examples of your work, the call to action on mobile and the steps in the form.'],
            ['Enquiries often come from the wrong area or ask about another service.', 'The service area, search terms and the promise in the ad.'],
            ['Enquiries fit your business, but few become sales.', 'Response time, how you qualify leads and what happens before you send a quote.'],
          ],
          example: '<strong>Illustrative example.</strong> A page receives 400 sessions. The form records eight enquiries and the team confirms two are a good fit. That is a 2% enquiry rate and a 0.5% relevant enquiry rate. Before redesigning the page, ask what the other six people were looking for.',
        },
        {
          id: 'choose-first-fix', heading: 'What should you fix first?',
          opening: 'Fix anything that stops enquiries from arriving. If the process works, test one idea, such as moving the quote button or making the service area clearer. Compare relevant enquiries across similar periods and sources. If the volume is low, a single week may tell you very little.',
          closing: 'If the main issue is where visitors come from, read our <a href="/en/blog/google-ads-vs-meta-ads-local-business/">comparison of Google Ads and Meta Ads for local businesses</a>.',
        },
      ],
      references: [['Google Analytics · Traffic acquisition report', analyticsSource], ['Practical guide to measuring your results', '/en/measuring-your-results/'], ['Example for construction contractors', '/en/blog/websites-online-advertising-construction/']],
      offer: ['Discuss your website or campaigns', '/en/contact/'],
    },
  ],
];

export const blogArticlePairs = pairs.map(pair => pair.map((article, index) => {
  const locale = locales[index === 0 ? 'fr' : 'en'];
  return { ...locale, ...article, datePublished, path: locale.blog + article.slug + '/' };
}));
