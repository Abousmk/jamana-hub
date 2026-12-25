"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getLocaleFromPathname,
  stripLocalePrefix,
  withLocale,
} from "@/lib/locale";
import {
  BUSINESS_NUMBER,
  CONTACT_EMAIL,
  LEGAL_ENTITY_NAME,
  MAILING_ADDRESS,
  PRIVACY_OFFICER_NAME,
  PUBLICATION_ROLE,
} from "@/lib/legal";

const translations = {
  fr: {
    nav: {
      accueil: "Accueil",
      hub: "Hub",
      media: "Média",
      reseaux: "Réseaux",
      guide: "Guide",
      postuler: "Rejoindre",
    },
    hub: {
      sections: {
        manifeste: "Manifeste",
        ecosysteme: "Écosystème",
        realite: "Réalité",
        selection: "Invitation",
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
          title: "Ouvert à toi. Si tu bâtis, tu peux entrer.",
          subtitle: "Une invitation pour celles et ceux qui avancent avec leurs valeurs.",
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
      title: "Ouvert à toi. Si tu bâtis, tu peux entrer.",
      lead: "Si tu bâtis un projet, une carrière ou une entreprise, tu as ta place ici.",
      body: "On rassemble des jeunes musulmans qui avancent avec leurs valeurs : foi sincère, ambition concrète, engagement réel. Un espace où tu peux grandir sans trahir ce qui compte.",
      closing:
        "Si cette vision te parle, tu es au bon endroit. Rejoins-nous.",
      cta: "Rejoindre",
      declarationLine1: "Ouvert à toi.",
      declarationLine2: "Si tu bâtis, tu peux entrer.",
      explanation:
        "Jamana accueille celles et ceux qui bâtissent. Chaque message est lu. On te répond avec sérieux — parce qu'un vrai réseau se construit avec des personnes engagées, pas avec des portes fermées.",
      points: [
        "Tu bâtis quelque chose de concret",
        "Tu avances avec tes valeurs",
        "Tu t'engages avec les autres",
      ],
    },
    hero: {
      eyebrow: "Foi · Ambition · Excellence",
      title: "Bâtir sans compromettre sa foi",
      subtitle:
        "Pour les jeunes musulmans qui bâtissent un projet, une carrière ou une entreprise.",
      ctaPrimary: "Rejoindre Jamana",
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
    testimonials: {
      eyebrow: "Témoignages",
      title: "Les voix de notre communauté",
      items: [],
    },
    signatureBreath: {
      line: "Bâtir sans compromettre sa foi",
    },
    noms99: {
      eyebrow: "99 Noms",
      title: "Un Nom d'Allah, chaque jour",
      body: "Un court épisode, tous les jours à 19 h (heure de Montréal), sur Instagram. Un Nom. Une lumière. Une communauté qui avance.",
      schedule: "Tous les jours à 19:00 - Montréal",
      circularText: "BÂTIR SANS COMPROMETTRE SA FOI · ",
      ctaMedia: "Voir tous les épisodes",
      ctaInstagram: "Suivre sur Instagram",
      ctaGuide: "Les 33 premiers Noms",
      ctaLearnMore: "En savoir plus",
    },
    namesCatalog: {
      liveEyebrow: "Nom du jour",
      seeEpisode: "Voir l'épisode",
      completed:
        "La série des 99 Noms est terminée. L'archive reste ici — un Nom, un épisode, une trace.",
      tiersLabel: "Tiers de la série",
      tiers: {
        first33: "J 99–67 · Les 33 premiers",
        mid33: "J 66–34 · Le milieu",
        last33: "J 33–1 · Les derniers",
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
      resultCount: "{count} Nom(s)",
      recentTab: "Récents",
      recentHint: "récemment publiés",
      seeMore: "Voir plus",
      empty: "Aucun Nom ne correspond à cette recherche.",
    },
    guidePage: {
      eyebrow: "Guide",
      title: "Les 33 premiers Noms",
      intro:
        "Le premier tiers des 99 Noms — gratuit. Tu le reçois en commentant NAMES sous la publication épinglée sur Instagram.",
      howTitle: "Comment le recevoir",
      howSteps: [
        "Ouvre la publication épinglée sur Instagram",
        "Commente NAMES",
        "Reçois le guide en message (regarde dans Demandes si tu ne nous suis pas encore)",
      ],
      downloadEyebrow: "Le guide",
      downloadHint: "Télécharge le PDF des 33 premiers Noms.",
      download: "Télécharger le guide (PDF)",
      instagram: "Ouvrir Instagram",
      note: "Le guide arrive bientôt. En attendant, passe par Instagram.",
    },
    mediaPage: {
      eyebrow: "Jamana Media",
      title: "99 Noms",
      intro:
        "Chaque jour, un Nom d'Allah. Un court épisode, tous les jours à 19 h (heure de Montréal), sur Instagram. Foi, sens et présence - au rythme d'une journée.",
      episodesNote:
        "Suis @jamanahub sur Instagram. Les 33 premiers Noms sont offerts gratuitement : commente NAMES sous la publication épinglée.",
      seriesEyebrow: "Série en cours",
      series: {
        noms99: {
          label: "Série 99 Noms",
          blurb:
            "Un Nom par jour, un épisode Instagram, tous les jours à 19 h (Montréal). Parcours les Noms publiés, cherche, filtre, et ouvre l'épisode.",
        },
      },
      instagram: "Instagram",
      email: "Nous écrire",
      contact: {
        title: "Envie de collaborer ?",
        intro:
          "Partenariat, idée de contenu ou autre demande ? Écris-nous - on lit chaque message.",
        collaborate: "Collaborer",
        fields: {
          name: "Nom",
          email: "Email",
          type: "Type",
          message: "Message",
        },
        types: [
          { value: "partenariat", label: "Partenariat" },
          { value: "contenu", label: "Idée de contenu" },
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
      tagline: "Foi. Ambition. Excellence.",
      blurb:
        "Une communauté ouverte de jeunes professionnels et entrepreneurs musulmans du Québec. Rassembler, inspirer, élever.",
      rights: "Tous droits réservés.",
      copyright: "© 2026 Jamana Hub. Tous droits réservés.",
      nav: "Naviguer",
      follow: "Suivre",
      comingSoon: "",
      location: "Montréal, Québec",
      privateNote: "Ouvert à toi. Si tu bâtis, tu peux entrer.",
      coordMontrealLabel: "Montréal",
      coordMontreal: "45.5017° N · 73.5673° O",
      coordMeccaLabel: "La Mecque",
      coordMecca: "21.4225° N · 39.8262° E",
      links: {
        accueil: "Accueil",
        hub: "Hub",
        media: "Média",
        reseaux: "Réseaux",
        guide: "Guide",
        postuler: "Rejoindre",
      },
      legal: {
        privacy: "Politique de confidentialité",
        notice: "Mentions légales",
        navLabel: "Informations légales",
      },
    },
    privacy: {
      title: "Politique de confidentialité",
      lastUpdated: "Dernière mise à jour : 4 décembre 2026",
      back: "Retour à l'accueil",
      disclaimer:
        "Ce texte vise un petit site à Montréal (Québec). Un avis juridique reste recommandé avant publication définitive.",
      sections: [
        {
          title: "1. Responsable du traitement",
          paragraphs: [
            "Jamana Hub (\"nous\") est responsable du traitement des renseignements personnels collectés via ce site web, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé (Québec), telle que modernisée par la Loi 25.",
            `Entité responsable : ${LEGAL_ENTITY_NAME}.`,
            `Adresse : ${MAILING_ADDRESS}.`,
            `Courriel dédié à la confidentialité : ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "2. Renseignements personnels collectés",
          paragraphs: [
            "Selon les formulaires et outils que vous utilisez, nous pouvons collecter :",
          ],
          items: [
            "Formulaire média (page /media) : nom, adresse courriel, type de demande et message.",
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
            "Répondre à vos demandes (média, partenariats, adhésion).",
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
            "Tally (formulaires d'adhésion).",
            "Resend (envoi des messages du formulaire média).",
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
            "Messages et demandes (formulaire média, demandes d'adhésion) : 24 mois.",
            "Journaux d'hébergement (logs) : 12 mois, ou selon la durée fournie par l'hébergeur si elle est plus courte.",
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
            `Nom : ${PRIVACY_OFFICER_NAME}.`,
            `Courriel : ${CONTACT_EMAIL}.`,
            "Ce responsable veille à la conformité de nos pratiques en matière de protection des renseignements personnels.",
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
      lastUpdated: "Dernière mise à jour : 4 décembre 2026",
      back: "Retour à l'accueil",
      disclaimer:
        "Ce texte vise un petit site à Montréal (Québec). Un avis juridique reste recommandé avant publication définitive.",
      sections: [
        {
          title: "1. Éditeur du site",
          paragraphs: [
            `Le site Jamana Hub est édité par : ${LEGAL_ENTITY_NAME}.`,
            `Adresse : ${MAILING_ADDRESS}.`,
            `Courriel de contact : ${CONTACT_EMAIL}.`,
            `Numéro d'entreprise (NEQ) ou équivalent : ${BUSINESS_NUMBER}.`,
          ],
        },
        {
          title: "2. Directeur / responsable de la publication",
          paragraphs: [
            `Responsable de la publication : ${PRIVACY_OFFICER_NAME}.`,
            `Qualité : ${PUBLICATION_ROLE}.`,
          ],
        },
        {
          title: "3. Contact",
          paragraphs: [
            `Pour toute question relative au site : ${CONTACT_EMAIL}.`,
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
      title: "Rejoindre Jamana Hub",
      close: "Fermer le formulaire",
    },
    postuler: {
      title: "Rejoindre Jamana Hub",
      fallback: "Si le formulaire ne s'affiche pas, ouvre-le ici.",
      back: "Retour à l'accueil",
    },
  },
  en: {
    nav: {
      accueil: "Home",
      hub: "Hub",
      media: "Media",
      reseaux: "Social",
      guide: "Guide",
      postuler: "Join",
    },
    hub: {
      sections: {
        manifeste: "Manifesto",
        ecosysteme: "Ecosystem",
        realite: "Reality",
        selection: "Invitation",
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
          title: "Open to you. If you build, you can enter.",
          subtitle: "An invitation for those who move forward with their values.",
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
      title: "Open to you. If you build, you can enter.",
      lead: "If you're building a project, a career, or a business, you have a place here.",
      body: "We bring together young Muslims who move forward with their values: sincere faith, real ambition, genuine commitment. A space where you can grow without betraying what matters.",
      closing: "If this vision speaks to you, you're in the right place. Join us.",
      cta: "Join",
      declarationLine1: "Open to you.",
      declarationLine2: "If you build, you can enter.",
      explanation:
        "Jamana welcomes those who build. Every message is read. We reply with care — because a real network is built with committed people, not closed doors.",
      points: [
        "You're building something real",
        "You move forward with your values",
        "You show up for others",
      ],
    },
    hero: {
      eyebrow: "Faith · Ambition · Excellence",
      title: "Build without compromising your faith",
      subtitle:
        "For young Muslims who are building a project, a career, or a business.",
      ctaPrimary: "Join Jamana",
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
    testimonials: {
      eyebrow: "Testimonials",
      title: "Voices from our community",
      items: [],
    },
    signatureBreath: {
      line: "Build without compromising your faith",
    },
    noms99: {
      eyebrow: "99 Names",
      title: "One Name of Allah, every day",
      body: "A short episode, every day at 7:00 p.m. (Montreal time), on Instagram. One Name. One light. A community moving forward.",
      schedule: "Every day at 19:00 - Montreal",
      circularText: "BUILD WITHOUT COMPROMISING YOUR FAITH · ",
      ctaMedia: "See all episodes",
      ctaInstagram: "Follow on Instagram",
      ctaGuide: "The first 33 Names",
      ctaLearnMore: "Learn more",
    },
    namesCatalog: {
      liveEyebrow: "Name of the day",
      seeEpisode: "See the episode",
      completed:
        "The 99 Names series is complete. The archive stays here — one Name, one episode, one trace.",
      tiersLabel: "Series tiers",
      tiers: {
        first33: "J 99–67 · The first 33",
        mid33: "J 66–34 · The middle",
        last33: "J 33–1 · The last 33",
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
      resultCount: "{count} Name(s)",
      recentTab: "Recent",
      recentHint: "recently published",
      seeMore: "See more",
      empty: "No Name matches this search.",
    },
    guidePage: {
      eyebrow: "Guide",
      title: "The first 33 Names",
      intro:
        "The first third of the 99 Names — free. You receive it by commenting NAMES under the pinned Instagram post.",
      howTitle: "How to get it",
      howSteps: [
        "Open the pinned post on Instagram",
        "Comment NAMES",
        "Receive the guide in your messages (check Requests if you do not follow us yet)",
      ],
      downloadEyebrow: "The guide",
      downloadHint: "Download the PDF of the first 33 Names.",
      download: "Download the guide (PDF)",
      instagram: "Open Instagram",
      note: "The guide is coming soon. Until then, go through Instagram.",
    },
    mediaPage: {
      eyebrow: "Jamana Media",
      title: "99 Names",
      intro:
        "Every day, one Name of Allah. A short episode, every day at 7:00 p.m. (Montreal time), on Instagram. Faith, meaning, and presence - at the pace of a day.",
      episodesNote:
        "Follow @jamanahub on Instagram. The first 33 Names are free: comment NAMES under the pinned post.",
      seriesEyebrow: "Series now playing",
      series: {
        noms99: {
          label: "99 Names series",
          blurb:
            "One Name a day, one Instagram episode, every day at 7:00 p.m. (Montreal). Browse published Names, search, filter, and open the episode.",
        },
      },
      instagram: "Instagram",
      email: "Email us",
      contact: {
        title: "Want to collaborate?",
        intro:
          "Partnership, content idea, or another request? Write to us - we read every message.",
        collaborate: "Collaborate",
        fields: {
          name: "Name",
          email: "Email",
          type: "Type",
          message: "Message",
        },
        types: [
          { value: "partenariat", label: "Partnership" },
          { value: "contenu", label: "Content idea" },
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
      tagline: "Faith. Ambition. Excellence.",
      blurb:
        "An open community of young Muslim professionals and entrepreneurs in Quebec. Gather, inspire, elevate.",
      rights: "All rights reserved.",
      copyright: "© 2026 Jamana Hub. All rights reserved.",
      nav: "Navigate",
      follow: "Follow",
      comingSoon: "",
      location: "Montréal, Québec",
      privateNote: "Open to you. If you build, you can enter.",
      coordMontrealLabel: "Montréal",
      coordMontreal: "45.5017° N · 73.5673° W",
      coordMeccaLabel: "Mecca",
      coordMecca: "21.4225° N · 39.8262° E",
      links: {
        accueil: "Home",
        hub: "Hub",
        media: "Media",
        reseaux: "Social",
        guide: "Guide",
        postuler: "Join",
      },
      legal: {
        privacy: "Privacy policy",
        notice: "Legal notice",
        navLabel: "Legal information",
      },
    },
    privacy: {
      title: "Privacy policy",
      lastUpdated: "Last updated: December 4, 2026",
      back: "Back to home",
      disclaimer:
        "This text is written for a small Montreal (Quebec) site. A lawyer review is still wise before a final public release.",
      sections: [
        {
          title: "1. Data controller",
          paragraphs: [
            "Jamana Hub (\"we\") is responsible for processing personal information collected through this website, in accordance with Quebec's Act respecting the protection of personal information in the private sector, as modernized by Law 25 (Loi 25).",
            `Responsible entity: ${LEGAL_ENTITY_NAME}.`,
            `Address: ${MAILING_ADDRESS}.`,
            `Privacy email: ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "2. Personal information collected",
          paragraphs: [
            "Depending on the forms and tools you use, we may collect:",
          ],
          items: [
            "Media form (/media page): name, email address, request type, and message.",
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
            "Respond to your requests (media, partnerships, membership).",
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
            "Tally (membership forms).",
            "Resend (sending messages from the media form).",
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
            "Messages and requests (media form, membership requests): 24 months.",
            "Hosting logs: 12 months, or shorter if the host retains them for less.",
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
            `Name: ${PRIVACY_OFFICER_NAME}.`,
            `Email: ${CONTACT_EMAIL}.`,
            "This officer oversees compliance of our personal information practices.",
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
      lastUpdated: "Last updated: December 4, 2026",
      back: "Back to home",
      disclaimer:
        "This text is written for a small Montreal (Quebec) site. A lawyer review is still wise before a final public release.",
      sections: [
        {
          title: "1. Site publisher",
          paragraphs: [
            `The Jamana Hub website is published by: ${LEGAL_ENTITY_NAME}.`,
            `Address: ${MAILING_ADDRESS}.`,
            `Contact email: ${CONTACT_EMAIL}.`,
            `Business number (NEQ) or equivalent: ${BUSINESS_NUMBER}.`,
          ],
        },
        {
          title: "2. Publication director / responsible person",
          paragraphs: [
            `Publication responsible: ${PRIVACY_OFFICER_NAME}.`,
            `Role: ${PUBLICATION_ROLE}.`,
          ],
        },
        {
          title: "3. Contact",
          paragraphs: [
            `For any question about the site: ${CONTACT_EMAIL}.`,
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
      title: "Join Jamana Hub",
      close: "Close form",
    },
    postuler: {
      title: "Join Jamana Hub",
      fallback: "If the form does not appear, open it here.",
      back: "Back to home",
    },
  },
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  // Route locale is the source of truth for displayed language (SSR + indexable EN).
  const lang = getLocaleFromPathname(pathname);

  useEffect(() => {
    // Explicit /en URL implies EN preference — persist for LanguageToggle.
    // Do not write "fr" on bare FR routes: keep browser/default FR until chosen.
    if (lang === "en") {
      localStorage.setItem("jamana-lang", "en");
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback(
    (newLang) => {
      if (newLang !== "fr" && newLang !== "en") return;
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
