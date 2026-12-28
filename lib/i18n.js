"use client";

import { createContext, useContext, useEffect } from "react";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname } from "@/lib/locale";
import { CONTACT_EMAIL } from "@/lib/legal";
import { MONTREAL_LAT, MONTREAL_LNG } from "@/lib/geo";

export const LANG_STORAGE_KEY = "jamana-lang";

const translations = {
  fr: {
    nav: {
      label: "Navigation principale",
      skip: "Aller au contenu",
      accueil: "Accueil",
      media: "Média",
      postuler: "Rejoindre",
      reseaux: "Réseaux",
      open: "Ouvrir le menu",
      close: "Fermer le menu",
    },
    loader: {
      label: "Chargement",
    },
    hub: {
      manifestoList: {
        title: "Pourquoi Jamana existe",
        items: [
          {
            title: "L'isolement",
            body: "Le talent ne manque pas. C'est le réseau qui manque. Trop de jeunes professionnels musulmans du Québec avancent seuls, brillants en solo, invisibles pour le système.",
          },
          {
            title: "La conviction",
            body: "Nous croyons qu'il est possible de réussir au plus haut niveau sans renier qui l'on est. La foi n'est pas un frein à l'ambition. Elle en est le moteur.",
          },
          {
            title: "Le rassemblement",
            body: "Jamana rassemble celles et ceux qui refusent de choisir entre leurs valeurs et leurs rêves. Ensemble, nous bâtissons ce qu'aucun de nous n'aurait pu bâtir seul.",
          },
        ],
      },
    },
    stats: {
      title: "Un système qui ne nous attend pas.",
      items: [
        { number: "421 000+", label: "musulmans vivent aujourd'hui au Québec" },
        { number: "30 ans", label: "l'âge médian d'une communauté jeune et montante" },
        { number: "2×", label: "moins de rappels pour un CV à consonance musulmane" },
      ],
      source:
        "Sources : Statistique Canada ; études sur la discrimination à l'embauche.",
      rezo: "Jamana Rezo, le réseau, est en lancement.",
    },
    selection: {
      title: "Ouvert à toi. Si tu bâtis, tu peux entrer.",
      lead: "Si tu bâtis un projet, une carrière ou une entreprise, tu as ta place ici.",
      points: [
        "Tu bâtis quelque chose de concret",
        "Tu avances avec tes valeurs",
        "Tu t'engages avec les autres",
      ],
      cta: "Rejoindre Jamana",
    },
    hero: {
      titleLines: ["Bâtir sans", "compromettre", "sa foi"],
      titleLinesNarrow: ["Bâtir sans", "compromettre", "sa foi"],
      subtitle: "Un réseau de jeunes musulmans à Montréal.",
      cta: "Rejoindre Jamana",
      play: "Lire la vidéo",
      pause: "Mettre la vidéo en pause",
    },
    bridge: {
      scrollFloat: "Tout Jamana, en un coup d'œil",
    },
    intro: {
      eyebrow: "À propos",
      title: "Plus qu'un réseau. Un mouvement.",
      body: "Jamana Hub rassemble la communauté musulmane autour du réseautage, du savoir et de l'entrepreneuriat éthique. Lancé par de jeunes entrepreneurs africains canadiens, au Québec.",
      caption: "Jamana Networking Summit · Montréal",
    },
    prob: {
      eyebrow: "Le problème",
      title: "Une réalité qui parle.",
      lead: "La jeunesse musulmane du Québec a du talent et de l'ambition. Mais elle bute sur des obstacles réels.",
      stats: [
        {
          n: "17,1%",
          l: "de chômage chez les jeunes musulmans",
          s: "Presque trois fois la moyenne québécoise (7,2 %).",
        },
        {
          n: "53%",
          l: "travaillent sous leur niveau de compétence",
          s: "Plus de la moitié sont déqualifiés.",
        },
        {
          n: "2×",
          l: "moins de rappels à CV égal",
          s: "Un Québécois d'origine est rappelé deux fois plus souvent.",
        },
        {
          n: "0",
          l: "réseau professionnel musulman au Québec",
          s: "Aucune plateforme dédiée n'existe aujourd'hui.",
        },
      ],
      close: "Jamana Hub existe pour combler ce fossé.",
      cta: "Faire partie de la solution",
    },
    glance: {
      eyebrow: "Chiffres",
      title: "Un espace vierge, une génération prête.",
      lead: "Au Québec, plus de 421 000 musulmans. Jeunes, qualifiés, et sans plateforme dédiée.",
      stats: [
        { n: "421", suf: "K+", l: "Musulmans au Québec" },
        { n: "91", suf: "%", l: "dans le Grand Montréal" },
        { n: "30", suf: " ans", l: "âge médian (vs 41)" },
        {
          n: "10–20",
          suf: "K",
          l: "jeunes ciblés (5–10 % de la jeunesse du Grand Montréal)",
        },
      ],
      note: "Source : Statistique Canada, Recensement 2021",
    },
    eco: {
      eyebrow: "Écosystème",
      title: "Quatre piliers, une trajectoire.",
      cards: [
        {
          k: "Jamana Rezo",
          t: "Réseautage",
          d: "Reverse networking, speed mentoring, panels et connexions intergénérationnelles.",
        },
        {
          k: "Jamana Academy",
          t: "Formation",
          d: "Leadership halal, finances islamiques, personal branding et développement professionnel.",
        },
        {
          k: "Jamana Media",
          t: "Storytelling",
          d: "Contenu inspirant, témoignages de réussite et capsules éducatives.",
        },
        {
          k: "Jamana Global",
          t: "Mobilité",
          d: "Placement et opportunités d'affaires vers les pays musulmans.",
        },
      ],
    },
    unique: {
      eyebrow: "Positionnement unique",
      title: "Un océan bleu au Québec.",
      caption: "Brotherhood Night · networking fraternel",
      points: [
        {
          t: "Aucun concurrent direct",
          d: "Le networking professionnel musulman au Québec est un espace vierge. Jamana l'occupe.",
        },
        {
          t: "Foi et excellence, ensemble",
          d: "Chaque activité s'ancre dans nos valeurs, de la salat aux partenariats 100 % halal.",
        },
        {
          t: "Pipeline vers le monde musulman",
          d: "Jamana Global crée un corridor unique entre les talents québécois et les opportunités internationales.",
        },
      ],
    },
    bento: {
      eyebrow: "Le Hub",
      title: "Tout Jamana, en un coup d'œil",
      subtitle:
        "Manifeste, écosystème, réalité, engagement. Tout en un coup d'œil.",
      cards: [
        {
          section: "manifeste",
          cardKey: "about",
          id: "about",
          slot: "about",
          label: "À propos",
          title: "Qu'est-ce que Jamana Hub ?",
          description:
            "Jamana Hub est une communauté ouverte de jeunes professionnels et entrepreneurs musulmans du Québec. Nous rassemblons, inspirons et élevons une génération qui refuse de compromettre ses valeurs. C'est un espace d'excellence où la foi et l'ambition avancent ensemble.",
          variant: "hero",
        },
        {
          section: "manifeste",
          cardKey: "manifeste",
          id: "manifeste",
          slot: "batir",
          label: "Manifeste",
          title: "Bâtir sans se renier",
          description:
            "Aucun rêve ne se réalise seul. La réussite, ça se construit ensemble.",
          variant: "hero",
        },
      ],
    },
    signatureBreath: {
      line: "Bâtir sans compromettre sa foi",
    },
    noms99: {
      title: "Un Nom d'Allah, chaque jour",
      body: "Un court épisode, tous les jours à 19\u00a0h (heure de Montréal), sur Instagram. Un Nom. Une lumière. Une communauté qui avance.",
      ctaMedia: "Voir tous les épisodes",
    },
    latestWork: {
      eyebrow: "Dernière réalisation",
      cta: "Voir la réalisation",
      fallbackTitle: "La série des 99 Noms est complète",
      fallbackBody: "Tous les épisodes restent en ligne. Retrouve-les sur la page Média.",
      fallbackCta: "Voir la page Média",
    },
    namesCatalog: {
      title: "Les Noms publiés",
      liveEyebrow: "Nom du jour",
      seeEpisode: "Voir l'épisode",
      completed:
        "La série des 99 Noms est terminée. L'archive reste ici — un Nom, un épisode, une trace.",
      tiersLabel: "Tiers de la série",
      tiers: {
        first33: "J\u00a099–69 · Premier tiers",
        mid33: "J\u00a068–36 · Deuxième tiers",
        last33: "J\u00a035–4 · Dernier tiers",
      },
      searchPlaceholder: "Chercher un Nom ou un sens…",
      categoryLabel: "Catégorie",
      categoryAll: "Toutes les catégories",
      categories: {
        mercy: "Miséricorde",
        majesty: "Majesté",
        creation: "Création",
        knowledge: "Savoir",
        power: "Puissance",
        provision: "Provision",
        forgiveness: "Pardon",
        guidance: "Guidance",
        life: "Vie",
        protection: "Protection",
      },
      jPrefix: "J-",
      resultOne: "1 épisode",
      resultMany: "{count} épisodes",
      seeMore: "Voir plus",
      shown: "{shown} sur {count} épisodes",
      empty: "Aucun Nom ne correspond à cette recherche.",
    },
    mediaPage: {
      eyebrow: "Jamana Media",
      heroTitle: "Des récits qui élèvent",
      heroLead: "Foi, ambition et excellence au quotidien.",
      heroCta: "Voir la série",
      cameraAlt: "Dos d'un appareil photo dont l'écran diffuse des images filmées",
      missionLabel: "Notre mission",
      mission:
        "Jamana Media raconte ce que vivent les jeunes musulmans qui avancent sans trahir leurs valeurs. Du contenu inspirant, des témoignages de réussite et des capsules éducatives, pour rassembler, inspirer et élever une génération.",
      seriesLabel: "La série",
      title: "99 Noms",
      intro:
        "Chaque jour, un Nom d'Allah. Un court épisode, tous les jours à 19\u00a0h (heure de Montréal), sur Instagram. Foi, sens et présence, au rythme d'une journée.",
      follow: "Suivre @jamanahub sur Instagram",
    },
    closer: {
      line: [
        "Si tu bâtis, tu as ta place.",
        "Rejoins celles et ceux qui avancent avec leurs valeurs.",
      ],
      cta: "Rejoindre le mouvement",
    },
    foot: {
      tag: "Unis par la foi, guidés par l'excellence.",
      nav: "Naviguer",
      follow: "Suivre",
      comingSoon: "YouTube · TikTok · bientôt",
      rights: "Tous droits réservés.",
    },
    footer: {
      tagline: "Bâtir sans compromettre sa foi",
      location: "Montréal, Québec",
      copyright: "© 2026 Jamana Hub. Tous droits réservés.",
      nav: "Pied de page",
      follow: "Réseaux sociaux",
      blurb: "Une communauté ouverte de jeunes professionnels et entrepreneurs musulmans du Québec.",
      colNav: "Jamana Hub",
      colLegal: "Légal",
      colFollow: "Suivre",
      status: "99\u00a0Noms\u00a0: un épisode par jour à\u00a019\u00a0h",
      statusDone: "La série des 99 Noms est complète",
      clockCity: "Montréal",
      clockLabel: "Heure à Montréal",
      coordMontrealLabel: "Montréal",
      coordMontreal: `${MONTREAL_LAT} · ${MONTREAL_LNG} O`,
      qiblaLabel: "Qibla",
      qibla: "58,7° nord-est",
      qiblaTitle: "Direction de La Mecque depuis Montréal, par rapport au nord géographique",
      backToTop: "Retour en haut de la page",
      legal: {
        privacy: "Politique de confidentialité",
        notice: "Mentions légales",
      },
    },
    notFound: {
      title: "Cette page n'existe pas.",
      body: "Le lien est peut-être ancien, ou l'adresse contient une erreur.",
      home: "Retour à l'accueil",
    },
    privacy: {
      title: "Politique de confidentialité",
      lastUpdated: "Dernière mise à jour : 25 décembre 2026",
      back: "Retour à l'accueil",
      sections: [
        {
          title: "1. Responsable du traitement",
          paragraphs: [
            "Jamana Hub (\"nous\") est responsable du traitement des renseignements personnels collectés via ce site web, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé (Québec), telle que modernisée par la Loi 25.",
            `Courriel dédié à la confidentialité : ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "2. Renseignements personnels collectés",
          paragraphs: [
            "Selon les formulaires et outils que vous utilisez, nous pouvons collecter :",
          ],
          items: [
            "Courriels que vous nous envoyez : adresse courriel, nom et contenu du message.",
            "Formulaire d'adhésion (Tally) : les champs que vous remplissez (identité, coordonnées et autres renseignements demandés).",
            "Données techniques liées à l'hébergement : adresse IP, type de navigateur et pages consultées, dans la mesure fournie par l'hébergeur.",
            "Préférence de langue : stockée localement dans votre navigateur (localStorage), sans être envoyée à un tiers.",
          ],
        },
        {
          title: "3. Finalités du traitement",
          paragraphs: [
            "Nous utilisons vos renseignements uniquement pour :",
          ],
          items: [
            "Répondre à vos demandes (média, adhésion).",
            "Traiter les demandes d'adhésion à Jamana Hub.",
            "Assurer le fonctionnement et la sécurité du site.",
            "Respecter nos obligations légales.",
          ],
        },
        {
          title: "4. Aucune vente de données",
          paragraphs: [
            "Nous ne vendons pas vos renseignements personnels. Nous ne les louons pas non plus à des fins de marketing de tiers.",
          ],
        },
        {
          title: "5. Base du consentement",
          paragraphs: [
            "Lorsque requis, nous obtenons votre consentement avant de collecter vos renseignements (par exemple via une question de consentement dans Tally).",
            "Vous pouvez retirer votre consentement en nous écrivant à l'adresse indiquée ci-dessus, sous réserve des traitements déjà effectués ou requis par la loi.",
          ],
        },
        {
          title: "6. Sous-traitants et transferts hors Québec",
          paragraphs: [
            "Pour exploiter le site et les formulaires, nous faisons appel à des fournisseurs qui peuvent traiter des données à l'extérieur du Québec (notamment aux États-Unis) :",
          ],
          items: [
            "Tally (formulaires d'adhésion).",
            "Google (Gmail, réception des courriels).",
            "Vercel Inc. (hébergement et infrastructure du site).",
          ],
          closing: [
            "Ces fournisseurs agissent comme prestataires. Des mesures contractuelles et techniques raisonnables s'appliquent selon les pratiques de chaque fournisseur. En utilisant nos formulaires, vous acceptez que vos données puissent être transférées hors Québec dans ce cadre.",
          ],
        },
        {
          title: "7. Durée de conservation",
          paragraphs: [
            "Nous conservons vos renseignements seulement le temps nécessaire aux finalités indiquées, puis les détruisons ou anonymisons de façon sécuritaire.",
            "Messages et demandes (courriels, demandes d'adhésion) : 24\u00a0mois.",
            "Journaux d'hébergement (logs) : 12\u00a0mois, ou selon la durée fournie par l'hébergeur si elle est plus courte.",
          ],
        },
        {
          title: "8. Vos droits (Loi 25)",
          paragraphs: [
            "Sous réserve des exceptions prévues par la loi, vous pouvez notamment :",
          ],
          items: [
            "Accéder aux renseignements personnels que nous détenons à votre sujet.",
            "Demander la rectification de renseignements inexacts ou incomplets.",
            "Demander le retrait de votre consentement, lorsque applicable.",
            "Demander des précisions sur les catégories de personnes ayant accès à vos renseignements au sein de l'organisation.",
          ],
          closing: [
            `Pour exercer vos droits, écrivez-nous à ${CONTACT_EMAIL} en précisant votre demande et des éléments permettant de vous identifier. Nous répondrons dans les délais prévus par la loi.`,
            "Vous pouvez aussi déposer une plainte auprès de la Commission d'accès à l'information du Québec (CAI).",
          ],
        },
        {
          title: "9. Responsable de la protection des renseignements personnels",
          paragraphs: [
            `Pour joindre la personne responsable de la protection des renseignements personnels de Jamana Hub : ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "10. Cookies et analytique",
          paragraphs: [
            "Nous n'utilisons pas d'outils d'analytique tiers.",
            "La préférence de langue (FR/EN) est stockée dans le localStorage de votre navigateur, uniquement pour afficher le site dans la langue choisie.",
            "L'hébergeur peut générer des journaux techniques nécessaires au fonctionnement et à la sécurité du site.",
          ],
        },
        {
          title: "11. Modifications",
          paragraphs: [
            "Nous pouvons mettre à jour cette politique. La date de dernière mise à jour apparaît en haut de cette page. Nous vous invitons à la consulter périodiquement.",
          ],
        },
      ],
    },
    legalNotice: {
      title: "Mentions légales",
      lastUpdated: "Dernière mise à jour : 25 décembre 2026",
      back: "Retour à l'accueil",
      sections: [
        {
          title: "1. Éditeur du site",
          paragraphs: [
            "Ce site est édité par Jamana Hub, à Montréal (Québec).",
            `Courriel de contact : ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "2. Contact",
          paragraphs: [
            `Pour toute question relative au site : ${CONTACT_EMAIL}.`,
            "Instagram : @jamanahub.",
          ],
        },
        {
          title: "3. Hébergement",
          paragraphs: [
            "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.",
            "Site de l'hébergeur : vercel.com.",
          ],
        },
        {
          title: "4. Propriété intellectuelle",
          paragraphs: [
            "L'ensemble des contenus de ce site (textes, logos, visuels, charte graphique, structure) est protégé par le droit d'auteur et, le cas échéant, d'autres droits de propriété intellectuelle.",
            "Toute reproduction, représentation ou exploitation non autorisée est interdite, sauf accord écrit préalable de Jamana Hub ou usage expressément permis par la loi.",
          ],
        },
        {
          title: "5. Limitation de responsabilité",
          paragraphs: [
            "Jamana Hub s'efforce d'assurer l'exactitude des informations diffusées, sans garantie d'exhaustivité ou d'absence d'erreur. L'utilisation du site se fait sous votre responsabilité.",
            "Le site peut contenir des liens vers des sites tiers ; nous n'avons pas de contrôle sur leur contenu.",
          ],
        },
      ],
    },
    tally: {
      title: "Rejoindre Jamana Hub",
      close: "Fermer le formulaire",
    },
    postuler: {
      title: "Rejoindre Jamana Hub",
      fallback: "Si le formulaire ne s'affiche pas, ouvre-le ici.",
      back: "Retour à l'accueil",
      pill: "Rejoindre",
      description: "Si tu bâtis un projet, une carrière ou une entreprise, tu as ta place ici.",
      contactTitle: "Restons en contact",
      contactLead: "Une question avant de rejoindre\u00a0? Écris-nous ou suis-nous sur nos réseaux.",
      emailLabel: "Courriel",
      formTitle: "Ton formulaire",
      globeLabel: "Globe terrestre centré sur Montréal",
      globeCity: "Montréal",
    },
  },
  en: {
    nav: {
      label: "Main navigation",
      skip: "Skip to content",
      accueil: "Home",
      media: "Media",
      postuler: "Join",
      reseaux: "Networks",
      open: "Open menu",
      close: "Close menu",
    },
    loader: {
      label: "Loading",
    },
    hub: {
      manifestoList: {
        title: "Why Jamana exists",
        items: [
          {
            title: "Isolation",
            body: "Talent isn't what's missing. The network is. Too many young Muslim professionals in Quebec move forward alone, brilliant on their own, invisible to the system.",
          },
          {
            title: "Conviction",
            body: "We believe it's possible to succeed at the highest level without denying who we are. Faith isn't a brake on ambition. It's the engine.",
          },
          {
            title: "The gathering",
            body: "Jamana brings together those who refuse to choose between their values and their dreams. Together, we build what none of us could have built alone.",
          },
        ],
      },
    },
    stats: {
      title: "A system that won't wait for us.",
      items: [
        { number: "421,000+", label: "Muslims live in Quebec today" },
        { number: "30 years", label: "the median age of a young, rising community" },
        { number: "2×", label: "fewer callbacks for a resume with a name that sounds Muslim" },
      ],
      source: "Sources: Statistics Canada; studies on hiring discrimination.",
      rezo: "Jamana Rezo, the network, is launching.",
    },
    selection: {
      title: "Open to you. If you build, you can enter.",
      lead: "If you're building a project, a career, or a business, you have a place here.",
      points: [
        "You're building something real",
        "You move forward with your values",
        "You show up for others",
      ],
      cta: "Join Jamana",
    },
    hero: {
      titleLines: ["Building without", "compromising", "your faith"],
      titleLinesNarrow: ["Building", "without", "compromising", "your faith"],
      subtitle: "A network of young Muslims in Montreal.",
      cta: "Join Jamana",
      play: "Play the video",
      pause: "Pause the video",
    },
    bridge: {
      scrollFloat: "All of Jamana, at a glance",
    },
    intro: {
      eyebrow: "About",
      title: "More than a network. A movement.",
      body: "Jamana Hub brings the Muslim community together through networking, knowledge, and ethical entrepreneurship. Started by young African-Canadian entrepreneurs in Quebec.",
      caption: "Jamana Networking Summit · Montreal",
    },
    prob: {
      eyebrow: "The problem",
      title: "A reality that speaks.",
      lead: "Quebec's Muslim youth has talent and drive. But real obstacles stand in the way.",
      stats: [
        {
          n: "17.1%",
          l: "unemployment among Muslim youth",
          s: "Nearly three times Quebec's average (7.2%).",
        },
        {
          n: "53%",
          l: "work below their skill level",
          s: "More than half are underemployed.",
        },
        {
          n: "2×",
          l: "fewer callbacks for equal resumes",
          s: "A Quebec-born candidate gets called back twice as often.",
        },
        {
          n: "0",
          l: "dedicated Muslim professional network in Quebec",
          s: "No dedicated platform exists today.",
        },
      ],
      close: "Jamana Hub exists to close that gap.",
      cta: "Be part of the solution",
    },
    glance: {
      eyebrow: "Numbers",
      title: "An open space, a generation ready.",
      lead: "In Quebec, over 421,000 Muslims. Young, qualified, and without a dedicated platform.",
      stats: [
        { n: "421", suf: "K+", l: "Muslims in Quebec" },
        { n: "91", suf: "%", l: "in Greater Montreal" },
        { n: "30", suf: " yrs", l: "median age (vs 41)" },
        {
          n: "10–20",
          suf: "K",
          l: "young people targeted (5–10% of Greater Montreal youth)",
        },
      ],
      note: "Source: Statistics Canada, 2021 Census",
    },
    eco: {
      eyebrow: "Ecosystem",
      title: "Four pillars, one trajectory.",
      cards: [
        {
          k: "Jamana Rezo",
          t: "Networking",
          d: "Reverse networking, speed mentoring, panels and intergenerational connections.",
        },
        {
          k: "Jamana Academy",
          t: "Training",
          d: "Halal leadership, Islamic finance, personal branding and professional development.",
        },
        {
          k: "Jamana Media",
          t: "Storytelling",
          d: "Inspiring content, success testimonials and educational capsules.",
        },
        {
          k: "Jamana Global",
          t: "Mobility",
          d: "Placement and business opportunities toward Muslim countries.",
        },
      ],
    },
    unique: {
      eyebrow: "Unique positioning",
      title: "A blue ocean in Quebec.",
      caption: "Brotherhood Night · fraternal networking",
      points: [
        {
          t: "No direct competitor",
          d: "Muslim professional networking in Quebec is wide open. Jamana fills it.",
        },
        {
          t: "Faith and excellence, together",
          d: "Every activity is rooted in our values, from salat to 100% halal partnerships.",
        },
        {
          t: "Pipeline to the Muslim world",
          d: "Jamana Global creates a unique corridor between Quebec talent and international opportunities.",
        },
      ],
    },
    bento: {
      eyebrow: "The Hub",
      title: "All of Jamana at a glance",
      subtitle:
        "Manifesto, ecosystem, reality, commitment. All in one glance.",
      cards: [
        {
          section: "manifeste",
          cardKey: "about",
          id: "about",
          slot: "about",
          label: "About",
          title: "What is Jamana Hub?",
          description:
            "Jamana Hub is an open community of young Muslim professionals and entrepreneurs in Quebec. We gather, inspire, and elevate a generation that refuses to compromise its values. It is a space of excellence where faith and ambition move forward together.",
          variant: "hero",
        },
        {
          section: "manifeste",
          cardKey: "manifeste",
          id: "manifeste",
          slot: "batir",
          label: "Manifesto",
          title: "Build without compromise",
          description: "No dream happens alone. Success is built together.",
          variant: "hero",
        },
      ],
    },
    signatureBreath: {
      line: "Build without compromising your faith",
    },
    noms99: {
      title: "One Name of Allah, every day",
      body: "A short episode, every day at 7:00\u00a0p.m. (Montreal time), on Instagram. One Name. One light. A community moving forward.",
      ctaMedia: "See all episodes",
    },
    latestWork: {
      eyebrow: "Latest work",
      cta: "See the work",
      fallbackTitle: "The 99 Names series is complete",
      fallbackBody: "Every episode stays online. Find them on the Media page.",
      fallbackCta: "Go to the Media page",
    },
    namesCatalog: {
      title: "Published Names",
      liveEyebrow: "Name of the day",
      seeEpisode: "See the episode",
      completed:
        "The 99 Names series is complete. The archive stays here — one Name, one episode, one trace.",
      tiersLabel: "Series tiers",
      tiers: {
        first33: "J\u00a099–69 · First third",
        mid33: "J\u00a068–36 · Middle third",
        last33: "J\u00a035–4 · Final third",
      },
      searchPlaceholder: "Search a Name or meaning…",
      categoryLabel: "Category",
      categoryAll: "All categories",
      categories: {
        mercy: "Mercy",
        majesty: "Majesty",
        creation: "Creation",
        knowledge: "Knowledge",
        power: "Power",
        provision: "Provision",
        forgiveness: "Forgiveness",
        guidance: "Guidance",
        life: "Life",
        protection: "Protection",
      },
      jPrefix: "J-",
      resultOne: "1 episode",
      resultMany: "{count} episodes",
      seeMore: "See more",
      shown: "{shown} of {count} episodes",
      empty: "No Name matches this search.",
    },
    mediaPage: {
      eyebrow: "Jamana Media",
      heroTitle: "Stories that elevate",
      heroLead: "Faith, ambition, and excellence in everyday life.",
      heroCta: "See the series",
      cameraAlt: "Back of a camera whose screen plays filmed footage",
      missionLabel: "Our mission",
      mission:
        "Jamana Media tells the stories of young Muslims moving forward without betraying their values. Inspiring content, success testimonials, and educational capsules, to gather, inspire, and elevate a generation.",
      seriesLabel: "The series",
      title: "99 Names",
      intro:
        "Every day, one Name of Allah. A short episode, every day at 7:00\u00a0p.m. (Montreal time), on Instagram. Faith, meaning, and presence, at the pace of a day.",
      follow: "Follow @jamanahub on Instagram",
    },
    closer: {
      line: [
        "If you build, you have a place here.",
        "Join those who move forward with their values.",
      ],
      cta: "Join the movement",
    },
    foot: {
      tag: "United by faith, guided by excellence.",
      nav: "Navigate",
      follow: "Follow",
      comingSoon: "YouTube · TikTok · coming soon",
      rights: "All rights reserved.",
    },
    footer: {
      tagline: "Building without compromising your faith",
      location: "Montreal, Quebec",
      copyright: "© 2026 Jamana Hub. All rights reserved.",
      nav: "Footer",
      follow: "Social media",
      blurb: "An open community of young Muslim professionals and entrepreneurs in Quebec.",
      colNav: "Jamana Hub",
      colLegal: "Legal",
      colFollow: "Follow",
      status: "99\u00a0Names: one episode a day at\u00a07:00\u00a0p.m.",
      statusDone: "The 99 Names series is complete",
      clockCity: "Montreal",
      clockLabel: "Time in Montreal",
      coordMontrealLabel: "Montreal",
      coordMontreal: `${MONTREAL_LAT} · ${MONTREAL_LNG} W`,
      qiblaLabel: "Qibla",
      qibla: "58.7° northeast",
      qiblaTitle: "Direction of Mecca from Montreal, measured from true north",
      backToTop: "Back to the top of the page",
      legal: {
        privacy: "Privacy policy",
        notice: "Legal notice",
      },
    },
    notFound: {
      title: "This page does not exist.",
      body: "The link may be old, or the address may contain an error.",
      home: "Back to home",
    },
    privacy: {
      title: "Privacy policy",
      lastUpdated: "Last updated: December 25, 2026",
      back: "Back to home",
      sections: [
        {
          title: "1. Data controller",
          paragraphs: [
            "Jamana Hub (\"we\") is responsible for processing personal information collected through this website, in accordance with Quebec's Act respecting the protection of personal information in the private sector, as modernized by Law 25 (Loi 25).",
            `Privacy email: ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "2. Personal information collected",
          paragraphs: [
            "Depending on the forms and tools you use, we may collect:",
          ],
          items: [
            "Emails you send us: email address, name, and message content.",
            "Membership form (Tally): the fields you complete (identity, contact details, and other requested information).",
            "Hosting-related technical data: IP address, browser type, and pages viewed, to the extent provided by the host.",
            "Language preference: stored locally in your browser (localStorage), and not sent to a third party.",
          ],
        },
        {
          title: "3. Purposes of processing",
          paragraphs: [
            "We use your information only to:",
          ],
          items: [
            "Respond to your requests (media, membership).",
            "Process membership requests to Jamana Hub.",
            "Operate and secure the website.",
            "Comply with our legal obligations.",
          ],
        },
        {
          title: "4. No sale of data",
          paragraphs: [
            "We do not sell your personal information. We also do not rent it for third-party marketing.",
          ],
        },
        {
          title: "5. Consent",
          paragraphs: [
            "Where required, we obtain your consent before collecting your information (for example via a consent question in Tally).",
            "You may withdraw your consent by writing to the address above, subject to processing already carried out or required by law.",
          ],
        },
        {
          title: "6. Processors and transfers outside Quebec",
          paragraphs: [
            "To run the site and forms, we use providers that may process data outside Quebec (including in the United States):",
          ],
          items: [
            "Tally (membership forms).",
            "Google (Gmail, receiving emails).",
            "Vercel Inc. (website hosting and infrastructure).",
          ],
          closing: [
            "These providers act as service providers. Reasonable contractual and technical measures apply according to each provider's practices. By using our forms, you accept that your data may be transferred outside Quebec in this context.",
          ],
        },
        {
          title: "7. Retention period",
          paragraphs: [
            "We keep your information only as long as needed for the purposes above, then securely destroy or anonymize it.",
            "Messages and requests (emails, membership requests): 24\u00a0months.",
            "Hosting logs: 12\u00a0months, or shorter if the host retains them for less.",
          ],
        },
        {
          title: "8. Your rights (Law 25)",
          paragraphs: [
            "Subject to exceptions provided by law, you may in particular:",
          ],
          items: [
            "Access personal information we hold about you.",
            "Request correction of inaccurate or incomplete information.",
            "Request withdrawal of your consent, where applicable.",
            "Request information about categories of persons who have access to your information within the organization.",
          ],
          closing: [
            `To exercise your rights, write to ${CONTACT_EMAIL} with your request and enough detail to identify you. We will respond within the timelines required by law.`,
            "You may also file a complaint with the Commission d'accès à l'information du Québec (CAI).",
          ],
        },
        {
          title: "9. Privacy officer",
          paragraphs: [
            `To reach the person responsible for the protection of personal information at Jamana Hub: ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "10. Cookies and analytics",
          paragraphs: [
            "We do not use third-party analytics tools.",
            "Language preference (FR/EN) is stored in your browser's localStorage, only to show the site in the language you choose.",
            "The host may generate technical logs needed for operation and security.",
          ],
        },
        {
          title: "11. Changes",
          paragraphs: [
            "We may update this policy. The last updated date appears at the top of this page. Please review it periodically.",
          ],
        },
      ],
    },
    legalNotice: {
      title: "Legal notice",
      lastUpdated: "Last updated: December 25, 2026",
      back: "Back to home",
      sections: [
        {
          title: "1. Site publisher",
          paragraphs: [
            "This site is published by Jamana Hub, in Montreal (Quebec).",
            `Contact email: ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "2. Contact",
          paragraphs: [
            `For any question about the site: ${CONTACT_EMAIL}.`,
            "Instagram: @jamanahub.",
          ],
        },
        {
          title: "3. Hosting",
          paragraphs: [
            "The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States.",
            "Host website: vercel.com.",
          ],
        },
        {
          title: "4. Intellectual property",
          paragraphs: [
            "All content on this site (text, logos, visuals, graphic identity, structure) is protected by copyright and, where applicable, other intellectual property rights.",
            "Unauthorized reproduction, representation, or exploitation is prohibited, except with prior written consent from Jamana Hub or as expressly permitted by law.",
          ],
        },
        {
          title: "5. Limitation of liability",
          paragraphs: [
            "Jamana Hub strives to keep published information accurate, without guaranteeing completeness or absence of error. Use of the site is at your own risk.",
            "The site may contain links to third-party sites; we have no control over their content.",
          ],
        },
      ],
    },
    tally: {
      title: "Join Jamana Hub",
      close: "Close form",
    },
    postuler: {
      title: "Join Jamana Hub",
      fallback: "If the form does not appear, open it here.",
      back: "Back to home",
      pill: "Join",
      description: "If you're building a project, a career, or a business, you have a place here.",
      contactTitle: "Let's stay in touch",
      contactLead: "A question before you join? Write to us or follow us on our networks.",
      emailLabel: "Email",
      formTitle: "Your form",
      globeLabel: "Globe centred on Montreal",
      globeCity: "Montreal",
    },
  },
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const pathname = usePathname() || "/";
  // Route locale is the source of truth for displayed language (SSR + indexable EN).
  const lang = getLocaleFromPathname(pathname);

  useEffect(() => {
    // An explicit /en URL implies an English preference. Bare French routes are
    // the default, so they are not stored as a choice.
    if (lang === "en") {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, "en");
      } catch {
        /* storage can be blocked */
      }
    }
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LangContext);
  if (!context) {
    throw new Error("useLang must be used within LangProvider");
  }
  return context;
}
