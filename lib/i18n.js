"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getLocaleFromPathname,
  stripLocalePrefix,
  withLocale,
} from "@/lib/locale";

const translations = {
  fr: {
    nav: {
      accueil: "Accueil",
      hub: "Hub",
      media: "Média",
      postuler: "Postuler",
    },
    hub: {
      sections: {
        manifeste: "Manifeste",
        ecosysteme: "Écosystème",
        realite: "Réalité",
        selection: "Sélection",
      },
      sectionHeadings: {
        manifeste: {
          title: "Nos convictions",
          subtitle: "La foi, l'ambition et l'excellence guident tout ce qu'on construit.",
        },
        realite: {
          title: "Un système qui ne nous attend pas.",
          subtitle: "",
        },
        selection: {
          title: "Pas pour tout le monde",
          subtitle: "Pour ceux qui partagent la même vision.",
        },
      },
      manifestoList: {
        eyebrow: "Le manifeste",
        title: "Pourquoi Jamana existe",
        items: [
          {
            number: "01",
            title: "L'isolement",
            body: "Le talent ne manque pas. C'est le réseau qui manque. Trop de jeunes professionnels musulmans du Québec avancent seuls — brillants en solo, invisibles pour le système.",
          },
          {
            number: "02",
            title: "La conviction",
            body: "Nous croyons qu'il est possible de réussir au plus haut niveau sans renier qui l'on est. La foi n'est pas un frein à l'ambition — elle en est le moteur.",
          },
          {
            number: "03",
            title: "Le rassemblement",
            body: "Jamana rassemble celles et ceux qui refusent de choisir entre leurs valeurs et leurs rêves. Ensemble, nous bâtissons ce qu'aucun de nous n'aurait pu bâtir seul.",
          },
        ],
      },
      ecosystem: {
        eyebrow: "L'écosystème",
        title: "Ce que nous bâtissons",
        subtitle:
          "Un écosystème en construction — présenté tel quel, sans surenchère.",
        discover: "Découvrir",
        pillars: [
          {
            id: "rezo",
            number: "01",
            title: "Jamana Rezo",
            label: "Le réseau",
            badge: "En lancement",
            description:
              "Réseautage en construction : reverse networking, mentoring et connexions intergénérationnelles.",
          },
          {
            id: "academy",
            number: "02",
            title: "Jamana Academy",
            label: "La formation",
            badge: "En construction",
            description:
              "Formation à venir : leadership halal, finances islamiques et développement professionnel.",
          },
          {
            id: "media",
            number: "03",
            title: "Jamana Media",
            label: "Le récit",
            badge: "Bientôt",
            description:
              "Série documentaire en préparation. Des portraits de parcours, bientôt.",
            href: "/media",
          },
          {
            id: "global",
            number: "04",
            title: "Jamana Global",
            label: "La mobilité",
            badge: "À venir",
            description:
              "Mobilité à développer : placement et opportunités vers les pays musulmans.",
          },
        ],
      },
    },
    stats: {
      eyebrow: "La réalité en chiffres",
      title: "Un système qui ne nous attend pas.",
      subtitle: "Sources : Statistique Canada ; études sur la discrimination à l'embauche.",
      source:
        "Sources : Statistique Canada ; études sur la discrimination à l'embauche.",
      closing: "Derrière chaque chiffre, un talent qui attend son réseau.",
      items: [
        {
          number: "17,1 %",
          label: "de chômage dans les communautés musulmanes du Grand Montréal",
        },
        {
          number: "53 %",
          label:
            "de sous-emploi — des diplômés bien en deçà de leur qualification",
        },
        {
          number: "2×",
          label: "moins de rappels pour un CV à consonance musulmane",
        },
        {
          number: "421 000+",
          label: "musulmans vivent aujourd'hui au Québec",
        },
        {
          number: "91 %",
          label: "concentrés dans le Grand Montréal",
        },
        {
          number: "30 ans",
          label: "l'âge médian d'une communauté jeune et montante",
        },
      ],
    },
    selection: {
      title: "Pas pour tout le monde",
      lead: "Jamana Hub n'est pas ouvert à tous.",
      body: "On rassemble des gens qui partagent nos valeurs : foi sincère, ambition concrète, engagement réel. Ce n'est pas de l'arrogance. C'est protéger un espace où chacun peut grandir sans trahir ce qui compte.",
      closing:
        "Si cette vision vous parle, vous êtes peut-être au bon endroit.",
      cta: "Candidater",
      declarationLine1: "Nous ne cherchons pas des membres.",
      declarationLine2: "Nous cherchons des bâtisseurs.",
      explanation:
        "Jamana est volontairement sélectif. Chaque candidature est lue, chaque profil étudié. Ce n'est pas de l'exclusion — c'est de la protection. Celle d'une qualité de réseau capable de changer une trajectoire.",
      points: [
        "Candidature individuelle",
        "Sélection sur dossier",
        "Engagement réciproque",
      ],
    },
    hero: {
      eyebrow: "Foi · Ambition · Excellence",
      title: "Le réseau de ceux qui bâtissent sans se\u00a0renier.",
      subtitle:
        "Des jeunes professionnels et entrepreneurs musulmans qui avancent sans renier leurs valeurs.",
      ctaPrimary: "Déposer sa candidature",
      scrollLabel: "Défiler",
      coordMontrealLabel: "Montréal",
      coordMontreal: "45.5017° N — 73.5673° O",
      coordMeccaLabel: "La Mecque",
      coordMecca: "21.4225° N — 39.8262° E",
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
            "Jamana Hub est un réseau privé de jeunes professionnels et entrepreneurs musulmans du Québec. Nous rassemblons, inspirons et élevons une génération qui refuse de compromettre ses valeurs. C'est un espace d'excellence où la foi et l'ambition avancent ensemble.",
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
    testimonials: {
      eyebrow: "Témoignages",
      title: "Les voix de notre communauté, bientôt",
      message:
        "Des témoignages de membres Jamana Hub arriveront ici. On ne publie que des mots vrais.",
      hint: "Vous pourriez être parmi les premières voix.",
      cta: "Postuler",
    },
    mediaPage: {
      eyebrow: "Jamana Media",
      title: "Bientôt disponible.",
      intro:
        "Jamana Media, c'est une série documentaire sur des jeunes musulmans qui réussissent sans trahir leurs valeurs. Chaque épisode parle de foi, d'ambition et d'excellence au quotidien.",
      episodesNote:
        "Les premiers épisodes seront annoncés sur nos réseaux.",
      instagram: "Instagram",
      email: "Nous écrire",
      contact: {
        title: "Envie de collaborer ?",
        intro:
          "Vous souhaitez partager votre histoire, contribuer en tant que vidéaste ou explorer un partenariat ? Écrivez-nous.",
        fields: {
          name: "Nom",
          email: "Email",
          type: "Type",
          message: "Message",
        },
        types: [
          { value: "filme", label: "Être filmé" },
          { value: "videaste", label: "Vidéaste" },
          { value: "partenariat", label: "Partenariat" },
          { value: "autre", label: "Autre" },
        ],
        submit: "Envoyer",
        sending: "Envoi en cours…",
        success: "Message envoyé. Merci, on vous répond bientôt.",
        consent: {
          before: "J'accepte que mes renseignements personnels soient traités conformément à la ",
          link: "politique de confidentialité",
          after: ".",
        },
        errors: {
          name: "Veuillez entrer votre nom.",
          email: "Veuillez entrer une adresse courriel valide.",
          message: "Veuillez écrire un message.",
          consent: "Veuillez accepter la politique de confidentialité pour envoyer le formulaire.",
          generic: "Une erreur est survenue. Réessayez ou contactez-nous par courriel.",
        },
      },
    },
    closer: {
      line: [
        "Jamana n'est pas pour tout le monde.",
        "Mais pour le bon profil, ça change tout.",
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
      tagline: "Foi. Ambition. Excellence.",
      blurb:
        "Un réseau privé de jeunes professionnels et entrepreneurs musulmans du Québec. Rassembler, inspirer, élever.",
      rights: "Tous droits réservés.",
      copyright: "© 2026 Jamana Hub. Tous droits réservés.",
      nav: "Naviguer",
      follow: "Suivre",
      comingSoon: "YouTube · TikTok — bientôt",
      location: "Montréal, Québec",
      privateNote: "Réseau privé — sur candidature uniquement",
      coordMontrealLabel: "Montréal",
      coordMontreal: "45.5017° N · 73.5673° O",
      coordMeccaLabel: "La Mecque",
      coordMecca: "21.4225° N · 39.8262° E",
      links: {
        accueil: "Accueil",
        hub: "Hub",
        media: "Média",
        postuler: "Postuler",
      },
      legal: {
        privacy: "Politique de confidentialité",
        notice: "Mentions légales",
        navLabel: "Informations légales",
      },
    },
    privacy: {
      title: "Politique de confidentialité",
      lastUpdated: "Dernière mise à jour : 6 août 2026",
      back: "Retour à l'accueil",
      sections: [
        {
          title: "1. Responsable du traitement",
          paragraphs: [
            "Jamana Hub (« nous ») est responsable du traitement des renseignements personnels collectés via ce site web, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé (Québec), telle que modernisée par la Loi 25.",
            "Entité responsable : [À COMPLÉTER — raison sociale / forme juridique].",
            "Adresse : [À COMPLÉTER — adresse postale complète].",
            "Courriel dédié à la confidentialité : [À COMPLÉTER — courriel privacy, ex. privacy@…].",
          ],
        },
        {
          title: "2. Renseignements personnels collectés",
          paragraphs: [
            "Selon les formulaires et outils que vous utilisez, nous pouvons collecter :",
          ],
          items: [
            "Formulaire média (page /media) : nom, adresse courriel, type de demande et message.",
            "Formulaire d'adhésion / candidature (Tally) : les champs que vous remplissez dans le formulaire Tally (identité, coordonnées et autres renseignements demandés).",
            "Données techniques : adresse IP, type de navigateur, pages consultées et, le cas échéant, cookies ou outils d'analyse (voir section Cookies).",
          ],
        },
        {
          title: "3. Finalités du traitement",
          paragraphs: [
            "Nous utilisons vos renseignements uniquement pour :",
          ],
          items: [
            "Répondre à vos demandes (média, partenariats, candidatures).",
            "Évaluer les candidatures d'adhésion à Jamana Hub.",
            "Assurer le fonctionnement, la sécurité et l'amélioration du site.",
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
            "Lorsque requis, nous obtenons votre consentement avant de collecter vos renseignements (par exemple via la case à cocher du formulaire média, ou une question de consentement dans Tally).",
            "Vous pouvez retirer votre consentement en nous écrivant à l'adresse indiquée ci-dessus, sous réserve des traitements déjà effectués ou requis par la loi.",
          ],
        },
        {
          title: "6. Sous-traitants et transferts hors Québec",
          paragraphs: [
            "Pour exploiter le site et les formulaires, nous faisons appel à des fournisseurs qui peuvent traiter des données à l'extérieur du Québec (notamment aux États-Unis) :",
          ],
          items: [
            "Tally (formulaires d'adhésion / candidature).",
            "Resend (envoi des messages du formulaire média).",
            "Vercel Inc. (hébergement et infrastructure du site).",
          ],
          closing: [
            "Ces fournisseurs agissent comme prestataires. Des mesures contractuelles et techniques raisonnables sont mises en place selon les pratiques de chaque fournisseur. En utilisant nos formulaires, vous acceptez que vos données puissent être transférées hors Québec dans ce cadre.",
            "Détails complémentaires sur les mesures / ententes : [À COMPLÉTER — si applicable].",
          ],
        },
        {
          title: "7. Durée de conservation",
          paragraphs: [
            "Nous conservons vos renseignements seulement le temps nécessaire aux finalités indiquées, puis les détruisons ou anonymisons de façon sécuritaire.",
            "Durée de conservation prévue : [À COMPLÉTER — ex. messages média : 12 mois ; candidatures : 24 mois ; ou selon politique interne].",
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
            "Pour exercer vos droits, écrivez-nous à [À COMPLÉTER — courriel privacy] en précisant votre demande et des éléments permettant de vous identifier. Nous répondrons dans les délais prévus par la loi.",
            "Vous pouvez aussi déposer une plainte auprès de la Commission d'accès à l'information du Québec (CAI).",
          ],
        },
        {
          title: "9. Responsable de la protection des renseignements personnels",
          paragraphs: [
            "Nom : [À COMPLÉTER — nom du responsable].",
            "Courriel : [À COMPLÉTER — courriel du responsable].",
            "Ce responsable veille à la conformité de nos pratiques en matière de protection des renseignements personnels.",
          ],
        },
        {
          title: "10. Cookies et analytique",
          paragraphs: [
            "Le site peut utiliser des cookies essentiels au fonctionnement (par exemple préférences de langue stockées localement) et, le cas échéant, des outils de mesure d'audience.",
            "Cookies / outils d'analytique actuellement utilisés : [À COMPLÉTER — ex. aucun outil tiers ; ou Google Analytics / Plausible / autre, avec finalité].",
            "Vous pouvez gérer les cookies via les paramètres de votre navigateur. Le refus de certains cookies peut limiter certaines fonctionnalités.",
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
      lastUpdated: "Dernière mise à jour : 6 août 2026",
      back: "Retour à l'accueil",
      sections: [
        {
          title: "1. Éditeur du site",
          paragraphs: [
            "Le site Jamana Hub est édité par : [À COMPLÉTER — raison sociale / forme juridique].",
            "Adresse : [À COMPLÉTER — adresse postale].",
            "Courriel de contact : [À COMPLÉTER — courriel général].",
            "Numéro d'entreprise (NEQ) ou équivalent : [À COMPLÉTER — si applicable].",
          ],
        },
        {
          title: "2. Directeur / responsable de la publication",
          paragraphs: [
            "Responsable de la publication : [À COMPLÉTER — nom].",
            "Qualité : [À COMPLÉTER — ex. fondateur, président].",
          ],
        },
        {
          title: "3. Contact",
          paragraphs: [
            "Pour toute question relative au site : [À COMPLÉTER — courriel ou formulaire].",
            "Instagram : @jamanahub.",
          ],
        },
        {
          title: "4. Hébergement",
          paragraphs: [
            "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.",
            "Site de l'hébergeur : vercel.com.",
          ],
        },
        {
          title: "5. Propriété intellectuelle",
          paragraphs: [
            "L'ensemble des contenus de ce site (textes, logos, visuels, charte graphique, structure) est protégé par le droit d'auteur et, le cas échéant, d'autres droits de propriété intellectuelle.",
            "Toute reproduction, représentation ou exploitation non autorisée est interdite, sauf accord écrit préalable de Jamana Hub ou usage expressément permis par la loi.",
            "Marques / éléments protégés spécifiques : [À COMPLÉTER — si applicable].",
          ],
        },
        {
          title: "6. Limitation de responsabilité",
          paragraphs: [
            "Jamana Hub s'efforce d'assurer l'exactitude des informations diffusées, sans garantie d'exhaustivité ou d'absence d'erreur. L'utilisation du site se fait sous votre responsabilité.",
            "Le site peut contenir des liens vers des sites tiers ; nous n'avons pas de contrôle sur leur contenu.",
          ],
        },
      ],
    },
    tally: {
      title: "Candidature Jamana Hub",
      close: "Fermer le formulaire",
    },
    postuler: {
      title: "Postuler à Jamana Hub",
      back: "Retour à l'accueil",
    },
  },
  en: {
    nav: {
      accueil: "Home",
      hub: "Hub",
      media: "Media",
      postuler: "Apply",
    },
    hub: {
      sections: {
        manifeste: "Manifesto",
        ecosysteme: "Ecosystem",
        realite: "Reality",
        selection: "Selection",
      },
      sectionHeadings: {
        manifeste: {
          title: "Our convictions",
          subtitle: "Faith, ambition, and excellence guide everything we build.",
        },
        realite: {
          title: "A system that won't wait for us.",
          subtitle: "",
        },
        selection: {
          title: "Not for everyone",
          subtitle: "For those who share the same vision.",
        },
      },
      manifestoList: {
        eyebrow: "The manifesto",
        title: "Why Jamana exists",
        items: [
          {
            number: "01",
            title: "Isolation",
            body: "Talent isn't what's missing. The network is. Too many young Muslim professionals in Quebec move forward alone — brilliant on their own, invisible to the system.",
          },
          {
            number: "02",
            title: "Conviction",
            body: "We believe it's possible to succeed at the highest level without denying who we are. Faith isn't a brake on ambition — it's the engine.",
          },
          {
            number: "03",
            title: "The gathering",
            body: "Jamana brings together those who refuse to choose between their values and their dreams. Together, we build what none of us could have built alone.",
          },
        ],
      },
      ecosystem: {
        eyebrow: "The ecosystem",
        title: "What we are building",
        subtitle:
          "An ecosystem under construction — presented as it is, without overstatement.",
        discover: "Discover",
        pillars: [
          {
            id: "rezo",
            number: "01",
            title: "Jamana Rezo",
            label: "The network",
            badge: "Launching",
            description:
              "Networking in development: reverse networking, mentoring, and intergenerational connections.",
          },
          {
            id: "academy",
            number: "02",
            title: "Jamana Academy",
            label: "Training",
            badge: "In development",
            description:
              "Training coming soon: halal leadership, Islamic finance, and professional development.",
          },
          {
            id: "media",
            number: "03",
            title: "Jamana Media",
            label: "The story",
            badge: "Coming soon",
            description:
              "Documentary series in the works. Journey portraits, coming soon.",
            href: "/media",
          },
          {
            id: "global",
            number: "04",
            title: "Jamana Global",
            label: "Mobility",
            badge: "Upcoming",
            description:
              "Mobility in development: placement and opportunities toward Muslim countries.",
          },
        ],
      },
    },
    stats: {
      eyebrow: "Reality in numbers",
      title: "A system that won't wait for us.",
      subtitle:
        "Sources: Statistics Canada; studies on hiring discrimination.",
      source: "Sources: Statistics Canada; studies on hiring discrimination.",
      closing: "Behind every number, a talent waiting for their network.",
      items: [
        {
          number: "17.1%",
          label: "unemployment in Muslim communities in Greater Montreal",
        },
        {
          number: "53%",
          label: "underemployment — graduates working well below their qualifications",
        },
        {
          number: "2×",
          label: "fewer callbacks for a resume with a Muslim-sounding name",
        },
        {
          number: "421,000+",
          label: "Muslims live in Quebec today",
        },
        {
          number: "91%",
          label: "concentrated in Greater Montreal",
        },
        {
          number: "30 years",
          label: "the median age of a young, rising community",
        },
      ],
    },
    selection: {
      title: "Not for everyone",
      lead: "Jamana Hub is not open to everyone.",
      body: "We bring together people who share our values: sincere faith, real ambition, genuine commitment. This isn't arrogance. It's protecting a space where everyone can grow without betraying what matters.",
      closing: "If this vision speaks to you, you might be in the right place.",
      cta: "Apply now",
      declarationLine1: "We're not looking for members.",
      declarationLine2: "We're looking for builders.",
      explanation:
        "Jamana is deliberately selective. Every application is read, every profile studied. This isn't exclusion — it's protection. Protecting the quality of a network that can change a trajectory.",
      points: [
        "Individual application",
        "Selection on file",
        "Mutual commitment",
      ],
    },
    hero: {
      eyebrow: "Faith · Ambition · Excellence",
      title: "The network for those who build without compromise.",
      subtitle:
        "Young Muslim professionals and entrepreneurs moving forward without giving up their values.",
      ctaPrimary: "Submit your application",
      scrollLabel: "Scroll",
      coordMontrealLabel: "Montreal",
      coordMontreal: "45.5017° N — 73.5673° W",
      coordMeccaLabel: "Mecca",
      coordMecca: "21.4225° N — 39.8262° E",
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
            "Jamana Hub is a private network of young Muslim professionals and entrepreneurs in Quebec. We gather, inspire, and elevate a generation that refuses to compromise its values. It is a space of excellence where faith and ambition move forward together.",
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
    testimonials: {
      eyebrow: "Testimonials",
      title: "Voices from our community, coming soon",
      message:
        "Testimonials from Jamana Hub members will land here. We only publish words that are true.",
      hint: "You could be among the first voices.",
      cta: "Apply",
    },
    mediaPage: {
      eyebrow: "Jamana Media",
      title: "Coming soon.",
      intro:
        "Jamana Media is a documentary series about young Muslims succeeding without betraying their values. Each episode covers faith, ambition, and excellence in everyday life.",
      episodesNote:
        "First episodes will be announced on our social channels.",
      instagram: "Instagram",
      email: "Email us",
      contact: {
        title: "Want to collaborate?",
        intro:
          "Want to share your story, contribute as a videographer, or explore a partnership? Get in touch.",
        fields: {
          name: "Name",
          email: "Email",
          type: "Type",
          message: "Message",
        },
        types: [
          { value: "filme", label: "Be filmed" },
          { value: "videaste", label: "Videographer" },
          { value: "partenariat", label: "Partnership" },
          { value: "autre", label: "Other" },
        ],
        submit: "Send",
        sending: "Sending…",
        success: "Message sent. Thanks, we'll be in touch soon.",
        consent: {
          before: "I agree that my personal information may be processed in accordance with the ",
          link: "privacy policy",
          after: ".",
        },
        errors: {
          name: "Please enter your name.",
          email: "Please enter a valid email address.",
          message: "Please write a message.",
          consent: "Please accept the privacy policy to submit the form.",
          generic: "Something went wrong. Try again or email us directly.",
        },
      },
    },
    closer: {
      line: [
        "Jamana is not for everyone.",
        "But for the right profile, it changes everything.",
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
      tagline: "Faith. Ambition. Excellence.",
      blurb:
        "A private network of young Muslim professionals and entrepreneurs in Quebec. Gather, inspire, elevate.",
      rights: "All rights reserved.",
      copyright: "© 2026 Jamana Hub. All rights reserved.",
      nav: "Navigate",
      follow: "Follow",
      comingSoon: "YouTube · TikTok — coming soon",
      location: "Montréal, Québec",
      privateNote: "A private network — by application only",
      coordMontrealLabel: "Montréal",
      coordMontreal: "45.5017° N · 73.5673° W",
      coordMeccaLabel: "Mecca",
      coordMecca: "21.4225° N · 39.8262° E",
      links: {
        accueil: "Home",
        hub: "Hub",
        media: "Media",
        postuler: "Apply",
      },
      legal: {
        privacy: "Privacy policy",
        notice: "Legal notice",
        navLabel: "Legal information",
      },
    },
    privacy: {
      title: "Privacy policy",
      lastUpdated: "Last updated: August 6, 2026",
      back: "Back to home",
      sections: [
        {
          title: "1. Data controller",
          paragraphs: [
            "Jamana Hub (“we”) is responsible for processing personal information collected through this website, in accordance with Quebec’s Act respecting the protection of personal information in the private sector, as modernized by Law 25 (Loi 25).",
            "Responsible entity: [TO COMPLETE — legal name / legal form].",
            "Address: [TO COMPLETE — full mailing address].",
            "Privacy email: [TO COMPLETE — privacy email, e.g. privacy@…].",
          ],
        },
        {
          title: "2. Personal information collected",
          paragraphs: [
            "Depending on the forms and tools you use, we may collect:",
          ],
          items: [
            "Media form (/media page): name, email address, request type, and message.",
            "Membership / application form (Tally): the fields you complete in the Tally form (identity, contact details, and other requested information).",
            "Technical data: IP address, browser type, pages viewed, and, where applicable, cookies or analytics tools (see Cookies section).",
          ],
        },
        {
          title: "3. Purposes of processing",
          paragraphs: [
            "We use your information only to:",
          ],
          items: [
            "Respond to your requests (media, partnerships, applications).",
            "Assess membership applications to Jamana Hub.",
            "Operate, secure, and improve the website.",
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
            "Where required, we obtain your consent before collecting your information (for example via the media form checkbox, or a consent question in Tally).",
            "You may withdraw your consent by writing to the address above, subject to processing already carried out or required by law.",
          ],
        },
        {
          title: "6. Processors and transfers outside Quebec",
          paragraphs: [
            "To run the site and forms, we use providers that may process data outside Quebec (including in the United States):",
          ],
          items: [
            "Tally (membership / application forms).",
            "Resend (sending messages from the media form).",
            "Vercel Inc. (website hosting and infrastructure).",
          ],
          closing: [
            "These providers act as service providers. Reasonable contractual and technical measures apply according to each provider’s practices. By using our forms, you accept that your data may be transferred outside Quebec in this context.",
            "Additional details on safeguards / agreements: [TO COMPLETE — if applicable].",
          ],
        },
        {
          title: "7. Retention period",
          paragraphs: [
            "We keep your information only as long as needed for the purposes above, then securely destroy or anonymize it.",
            "Planned retention period: [TO COMPLETE — e.g. media messages: 12 months; applications: 24 months; or per internal policy].",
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
            "To exercise your rights, write to [TO COMPLETE — privacy email] with your request and enough detail to identify you. We will respond within the timelines required by law.",
            "You may also file a complaint with the Commission d’accès à l’information du Québec (CAI).",
          ],
        },
        {
          title: "9. Privacy officer",
          paragraphs: [
            "Name: [TO COMPLETE — officer name].",
            "Email: [TO COMPLETE — officer email].",
            "This officer oversees compliance of our personal information practices.",
          ],
        },
        {
          title: "10. Cookies and analytics",
          paragraphs: [
            "The site may use cookies essential to operation (for example language preference stored locally) and, where applicable, audience measurement tools.",
            "Cookies / analytics tools currently used: [TO COMPLETE — e.g. no third-party tool; or Google Analytics / Plausible / other, with purpose].",
            "You can manage cookies in your browser settings. Refusing certain cookies may limit some features.",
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
      lastUpdated: "Last updated: August 6, 2026",
      back: "Back to home",
      sections: [
        {
          title: "1. Site publisher",
          paragraphs: [
            "The Jamana Hub website is published by: [TO COMPLETE — legal name / legal form].",
            "Address: [TO COMPLETE — mailing address].",
            "Contact email: [TO COMPLETE — general email].",
            "Business number (NEQ) or equivalent: [TO COMPLETE — if applicable].",
          ],
        },
        {
          title: "2. Publication director / responsible person",
          paragraphs: [
            "Publication responsible: [TO COMPLETE — name].",
            "Role: [TO COMPLETE — e.g. founder, president].",
          ],
        },
        {
          title: "3. Contact",
          paragraphs: [
            "For any question about the site: [TO COMPLETE — email or form].",
            "Instagram: @jamanahub.",
          ],
        },
        {
          title: "4. Hosting",
          paragraphs: [
            "The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States.",
            "Host website: vercel.com.",
          ],
        },
        {
          title: "5. Intellectual property",
          paragraphs: [
            "All content on this site (text, logos, visuals, graphic identity, structure) is protected by copyright and, where applicable, other intellectual property rights.",
            "Unauthorized reproduction, representation, or exploitation is prohibited, except with prior written consent from Jamana Hub or as expressly permitted by law.",
            "Specific trademarks / protected elements: [TO COMPLETE — if applicable].",
          ],
        },
        {
          title: "6. Limitation of liability",
          paragraphs: [
            "Jamana Hub strives to keep published information accurate, without guaranteeing completeness or absence of error. Use of the site is at your own risk.",
            "The site may contain links to third-party sites; we have no control over their content.",
          ],
        },
      ],
    },
    tally: {
      title: "Jamana Hub Application",
      close: "Close form",
    },
    postuler: {
      title: "Apply to Jamana Hub",
      back: "Back to home",
    },
  },
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const routeLang = getLocaleFromPathname(pathname);
  const [lang, setLangState] = useState(routeLang);
  const [mounted, setMounted] = useState(false);

  // Route locale is the source of truth for displayed language (SSR + indexable EN).
  useEffect(() => {
    setLangState(routeLang);
  }, [routeLang]);

  useEffect(() => {
    setMounted(true);
    // Explicit /en URL implies EN preference — persist so IntroGate stays skipped.
    // Do not write "fr" on bare FR routes: that would skip IntroGate forever.
    if (routeLang === "en") {
      localStorage.setItem("jamana-lang", "en");
    }
  }, [routeLang]);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.lang = lang;
  }, [lang, mounted]);

  const setLang = useCallback(
    (newLang) => {
      if (newLang !== "fr" && newLang !== "en") return;
      setLangState(newLang);
      document.documentElement.lang = newLang;
      localStorage.setItem("jamana-lang", newLang);

      const hash =
        typeof window !== "undefined" ? window.location.hash : "";
      const bare = stripLocalePrefix(pathname);
      const nextPath = withLocale(`${bare}${hash}`, newLang);
      const current = `${pathname}${hash}`;
      if (nextPath !== current) {
        router.push(nextPath);
      }
    },
    [pathname, router],
  );

  const t = translations[lang];

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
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
