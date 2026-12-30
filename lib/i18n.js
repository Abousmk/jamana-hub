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
    intro: {
      label: "Mission et vision",
      missionLabel: "Mission",
      mission:
        "Connecter, former et élever les jeunes musulmans qui bâtissent leurs études, leur carrière et leurs projets.",
      visionLabel: "Vision",
      vision: "Une génération musulmane qui bâtit, partout dans le monde, sans compromettre sa foi.",
      ring: "Bâtir sans compromettre sa foi",
      whatLabel: "C'est quoi",
      what: "Un réseau de jeunes musulmans à Montréal.",
      offerLabel: "Ce qu'on offre",
      offer: ["Un réseau", "Du savoir utile", "Un entourage"],
    },
    hub: {
      manifestoList: {
        title: "Pourquoi Jamana existe",
        items: [
          {
            title: "L'isolement",
            body: "Le talent est là, le réseau manque. Trop de jeunes musulmans du Québec avancent seuls, sans personne pour leur ouvrir une porte.",
          },
          {
            title: "La conviction",
            body: "On croit qu'on peut réussir au plus haut niveau sans renier qui on est. La foi nourrit l'ambition.",
          },
          {
            title: "Le rassemblement",
            body: "Jamana rassemble celles et ceux qui refusent de choisir entre leurs valeurs et leurs rêves. Ensemble, on bâtit ce qu'aucun de nous n'aurait pu bâtir seul.",
          },
        ],
      },
    },
    stats: {
      title: "Un système qui ne nous attend pas.",
      items: [
        { number: "421\u00a0000+", label: "musulmans vivent aujourd'hui au Québec" },
        {
          number: "47,8\u00a0%",
          label:
            "des musulmans du Québec de 25 à 64\u00a0ans ont un baccalauréat ou plus, contre 29,5\u00a0% au Québec",
        },
        {
          number: "12,9\u00a0%",
          label: "de chômage chez les musulmans du Québec, contre 7,6\u00a0%",
        },
      ],
      source: "Source\u00a0: Statistique Canada, recensement de 2021.",
    },
    selection: {
      title: "Ouvert à toi. Si tu bâtis, tu peux entrer.",
      lead: "Si tu bâtis tes études, ta carrière, un projet ou une entreprise, tu as ta place ici.",
      points: [
        "Tu bâtis quelque chose de concret.",
        "Tu avances avec tes valeurs.",
        "Tu t'engages avec les autres.",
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
    noms99: {
      title: "Un Nom d'Allah, chaque jour",
      body: "Un court épisode, tous les jours à 19\u00a0h (heure de Montréal), sur Instagram.",
      ctaMedia: "Voir tous les Noms publiés",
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
      seeEpisode: "Voir sur Instagram",
      completed:
        "La série des 99 Noms est terminée. Tous les Noms restent sur cette page.",
      tiersLabel: "Tiers de la série",
      tiers: {
        first33: "J-99 à J-69 · Premier tiers",
        mid33: "J-68 à J-36 · Deuxième tiers",
        last33: "J-35 à J-4 · Dernier tiers",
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
        provision: "Subsistance",
        forgiveness: "Pardon",
        guidance: "Guidée",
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
        "Jamana Media commence par les 99 Noms d'Allah, un court épisode par jour. Viendront ensuite des récits de jeunes musulmans qui avancent sans trahir leurs valeurs.",
      seriesLabel: "La série",
      title: "99 Noms",
      intro:
        "Un court épisode sur un Nom d'Allah, tous les jours à 19\u00a0h (heure de Montréal), sur Instagram.",
      follow: "Suivre @jamanahub sur Instagram",
    },
    footer: {
      tagline: "Bâtir sans compromettre sa foi",
      location: "Montréal, Québec",
      copyright: "© 2026 Jamana Hub. Tous droits réservés.",
      nav: "Pied de page",
      follow: "Réseaux sociaux",
      blurb: "Un réseau ouvert aux jeunes musulmans du Québec qui bâtissent leurs études, leur carrière et leurs projets.",
      colNav: "Jamana Hub",
      colLegal: "Légal",
      colFollow: "Suivre",
      status: "99\u00a0Noms\u00a0: un épisode par jour à\u00a019\u00a0h",
      statusDone: "La série des 99 Noms est complète",
      clockCity: "Montréal",
      clockLabel: "Heure à Montréal",
      coordMontrealLabel: "Montréal",
      coordMontreal: `${MONTREAL_LAT} · ${MONTREAL_LNG} O`.replaceAll(".", ","),
      qiblaLabel: "Qibla",
      qibla: "58,7° nord-est",
      qiblaTitle: "Direction de La Mecque depuis Montréal, par rapport au nord géographique",
      backToTop: "Retour en haut de la page",
      legal: {
        privacy: "Politique de\u00a0confidentialité",
        notice: "Mentions légales",
      },
    },
    notFound: {
      title: "Cette page n'existe pas",
      body: "Le lien est peut-être ancien, ou l'adresse contient une erreur.",
      home: "Retour à l'accueil",
    },
    privacy: {
      title: "Politique de\u00a0confidentialité",
      lastUpdated: "Dernière mise à jour\u00a0: 29 décembre 2026",
      back: "Retour à l'accueil",
      sections: [
        {
          title: "1. Responsable du traitement",
          paragraphs: [
            "Jamana Hub (\"nous\") est responsable du traitement des renseignements personnels collectés via ce site web, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé (Québec), telle que modernisée par la Loi 25.",
            `Courriel dédié à la confidentialité\u00a0: ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "2. Renseignements personnels collectés",
          paragraphs: [
            "Selon les formulaires et outils que vous utilisez, nous pouvons collecter\u00a0:",
          ],
          items: [
            "Courriels que vous nous envoyez\u00a0: adresse courriel, nom et contenu du message.",
            "Formulaire d'adhésion de ce site\u00a0: nom complet, adresse courriel et ce que vous bâtissez (études, carrière, projet ou entreprise). Le téléphone, un compte de réseau social et un message sont facultatifs.",
            "Données techniques liées à l'hébergement\u00a0: adresse IP, type de navigateur et pages consultées, dans la mesure fournie par\u00a0l'hébergeur.",
            "Adresse IP lors de l'envoi du formulaire\u00a0: gardée quelques minutes en mémoire sur le serveur pour limiter les envois abusifs, sans être ajoutée à votre demande.",
            "Préférence de langue\u00a0: stockée localement dans votre navigateur (localStorage), sans être envoyée à un tiers.",
          ],
        },
        {
          title: "3. Finalités du traitement",
          paragraphs: [
            "Nous utilisons vos renseignements uniquement pour\u00a0:",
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
          title: "5. Consentement",
          paragraphs: [
            "Vous choisissez de nous transmettre vos renseignements en envoyant le formulaire d'adhésion ou un courriel. Lorsque la loi l'exige, nous demandons votre consentement\u00a0séparément.",
            "Vous pouvez retirer votre consentement en nous écrivant à l'adresse indiquée ci\u2011dessus, sous réserve des traitements déjà effectués ou requis par la loi.",
          ],
        },
        {
          title: "6. Sous-traitants et transferts hors Québec",
          paragraphs: [
            "Pour exploiter le site et les formulaires, nous faisons appel à des fournisseurs qui peuvent traiter des données à l'extérieur du Québec (notamment aux\u00a0États\u2011Unis)\u00a0:",
          ],
          items: [
            "Resend (transmission par courriel des demandes envoyées avec le formulaire\u00a0d'adhésion).",
            "Google (Gmail, réception des courriels et des demandes\u00a0d'adhésion).",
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
            "Messages et demandes (courriels, demandes d'adhésion)\u00a0: 24\u00a0mois.",
            "Journaux d'hébergement (logs)\u00a0: 12\u00a0mois, ou selon la durée fournie par l'hébergeur si elle est plus courte.",
          ],
        },
        {
          title: "8. Vos droits (Loi 25)",
          paragraphs: [
            "Sous réserve des exceptions prévues par la loi, vous pouvez notamment\u00a0:",
          ],
          items: [
            "Accéder aux renseignements personnels que nous détenons à votre sujet.",
            "Demander la rectification de renseignements inexacts ou\u00a0incomplets.",
            "Demander le retrait de votre consentement, s'il y a lieu.",
            "Demander des précisions sur les catégories de personnes ayant accès à vos renseignements au sein de\u00a0l'organisation.",
          ],
          closing: [
            `Pour exercer vos droits, écrivez-nous à ${CONTACT_EMAIL} en précisant votre demande et des éléments permettant de vous identifier. Nous répondrons dans les délais prévus par la loi.`,
            "Vous pouvez aussi déposer une plainte auprès de la Commission d'accès à l'information du Québec (CAI).",
          ],
        },
        {
          title: "9. Responsable de la protection des renseignements personnels",
          paragraphs: [
            `Pour joindre la personne responsable de la protection des renseignements personnels de Jamana Hub\u00a0: ${CONTACT_EMAIL}.`,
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
            "Nous pouvons mettre à jour cette politique. La date de dernière mise à jour apparaît en haut de cette page. Nous vous invitons à la consulter\u00a0périodiquement.",
          ],
        },
      ],
    },
    legalNotice: {
      title: "Mentions\u00a0légales",
      lastUpdated: "Dernière mise à jour\u00a0: 29 décembre 2026",
      back: "Retour à l'accueil",
      sections: [
        {
          title: "1. Éditeur du site",
          paragraphs: [
            "Ce site est édité par Jamana Hub, à Montréal (Québec).",
            `Courriel de contact\u00a0: ${CONTACT_EMAIL}.`,
          ],
        },
        {
          title: "2. Contact",
          paragraphs: [
            `Pour toute question relative au site\u00a0: ${CONTACT_EMAIL}.`,
            "Instagram\u00a0: @jamanahub.",
          ],
        },
        {
          title: "3. Hébergement",
          paragraphs: [
            "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États\u2011Unis.",
            "Site de l'hébergeur\u00a0: vercel.com.",
          ],
        },
        {
          title: "4. Propriété intellectuelle",
          paragraphs: [
            "L'ensemble des contenus de ce site (textes, logos, visuels, charte graphique, structure) est protégé par le droit d'auteur et, le cas échéant, d'autres droits de propriété\u00a0intellectuelle.",
            "Toute reproduction, représentation ou exploitation non autorisée est interdite, sauf accord écrit préalable de Jamana Hub ou usage expressément permis par la loi.",
            "Images de la Terre vues de la Station spatiale internationale (page d'accueil)\u00a0: NASA. La NASA ne cautionne ni ce site ni Jamana Hub.",
          ],
        },
        {
          title: "5. Limitation de responsabilité",
          paragraphs: [
            "Jamana Hub s'efforce d'assurer l'exactitude des informations diffusées, sans garantie d'exhaustivité ou d'absence d'erreur. L'utilisation du site se fait sous votre\u00a0responsabilité.",
            "Le site peut contenir des liens vers des sites tiers; nous n'avons pas de contrôle sur leur contenu.",
          ],
        },
      ],
    },
    postuler: {
      title: "Rejoindre Jamana Hub",
      back: "Retour à l'accueil",
      pill: "Rejoindre",
      description: "Si tu bâtis tes études, ta carrière, un projet ou une entreprise, tu as ta place ici.",
      contactTitle: "Restons en contact",
      contactLead: "Une question avant de nous rejoindre? Écris\u2011nous ou suis\u2011nous sur nos réseaux.",
      emailLabel: "Courriel",
      formTitle: "Ta demande",
      globeLabel: "Globe terrestre centré sur Montréal",
      globeCity: "Montréal",
      form: {
        name: "Nom complet",
        email: "Courriel",
        building: "Tu bâtis quoi?",
        choices: { etudes: "Études", carriere: "Carrière", projet: "Projet", entreprise: "Entreprise" },
        phone: "Téléphone",
        social: "Instagram ou autre réseau",
        socialPlaceholder: "@ton.compte",
        message: "Écris ce que tu veux nous dire",
        optional: "facultatif",
        submit: "Envoyer ma demande",
        sending: "Envoi en cours…",
        note: "On lit ta demande et on te répond par courriel ou par téléphone.",
        privacy: "Politique de\u00a0confidentialité",
        noScript: "Le formulaire a besoin de JavaScript. Tu peux aussi nous écrire à",
        errors: {
          nameMissing: "Écris ton nom complet.",
          emailMissing: "Écris ton adresse courriel.",
          emailInvalid: "Cette adresse courriel semble incomplète. Exemple\u00a0: nom@exemple.com.",
          buildingMissing: "Choisis ce que tu bâtis.",
          phoneInvalid: "Ce numéro semble incomplet. Tu peux aussi laisser ce champ vide.",
          tooLong: "Ce texte est trop long. Limite\u00a0: {max} caractères.",
        },
        fix: "Vérifie les champs signalés.",
        failed: "Ta demande n'est pas partie. Ce que tu as écrit est toujours là. Réessaie, ou écris-nous à",
        limited: "Trop d'envois en peu de temps. Attends quelques minutes, ou écris-nous à",
        successTitle: "C'est envoyé",
        successBody: "On lit ta demande et on te répond par courriel ou par téléphone.",
      },
    },
  },
  en: {
    nav: {
      label: "Main navigation",
      skip: "Skip to content",
      accueil: "Home",
      media: "Media",
      postuler: "Join",
      reseaux: "Social",
      open: "Open menu",
      close: "Close menu",
    },
    loader: {
      label: "Loading",
    },
    intro: {
      label: "Mission and vision",
      missionLabel: "Mission",
      mission:
        "To connect, train, and uplift young Muslims building their education, careers, and projects.",
      visionLabel: "Vision",
      vision: "A generation of Muslims building around the world without compromising their faith.",
      ring: "Building without compromising your faith",
      whatLabel: "What we are",
      what: "A network of young Muslims in Montreal.",
      offerLabel: "What we offer",
      offer: ["A network", "Useful knowledge", "A supportive circle"],
    },
    hub: {
      manifestoList: {
        title: "Why Jamana exists",
        items: [
          {
            title: "Isolation",
            body: "The talent is there. The network isn't. Too many young Muslims in Quebec move forward alone, with no one to open a door for them.",
          },
          {
            title: "Conviction",
            body: "We believe you can succeed at the highest level without denying who you are. Faith fuels ambition.",
          },
          {
            title: "Coming together",
            body: "Jamana brings together those who refuse to choose between their values and their dreams. Together, we build what none of us could have built alone.",
          },
        ],
      },
    },
    stats: {
      title: "A system that won't wait for us.",
      items: [
        { number: "421,000+", label: "Muslims live in Quebec today" },
        {
          number: "47.8%",
          label: "of Muslims in Quebec aged 25 to\u00a064 have a bachelor's degree or higher, compared with 29.5% of all Quebecers that age",
        },
        {
          number: "12.9%",
          label: "unemployment rate among Muslims in Quebec, compared with 7.6% for Quebec overall",
        },
      ],
      source: "Source: Statistics Canada, 2021 Census.",
    },
    selection: {
      title: "Open to you. If you're building, come on in.",
      lead: "Whether you're building your education, a career, a project, or a business, you have a place here.",
      points: [
        "You're building something real.",
        "You move forward with your values.",
        "You're committed to others.",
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
    noms99: {
      title: "One Name of Allah, every day",
      body: "A short episode, every day at 7:00\u00a0p.m. (Montreal time), on Instagram.",
      ctaMedia: "See all published Names",
    },
    latestWork: {
      eyebrow: "Latest work",
      cta: "Take a look",
      fallbackTitle: "The 99 Names series is complete",
      fallbackBody: "Every episode stays online. Find them on the Media page.",
      fallbackCta: "Go to the Media page",
    },
    namesCatalog: {
      title: "Published Names",
      liveEyebrow: "Name of the day",
      seeEpisode: "Watch on Instagram",
      completed:
        "The 99 Names series is complete. Every Name stays on this page.",
      tiersLabel: "Parts of the series",
      tiers: {
        first33: "J-99 to J-69 · First third",
        mid33: "J-68 to J-36 · Middle third",
        last33: "J-35 to J-4 · Final third",
      },
      searchPlaceholder: "Search for a Name or meaning…",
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
      heroTitle: "Stories that lift you up",
      heroLead: "Faith, ambition, and excellence in everyday life.",
      heroCta: "See the series",
      cameraAlt: "Back of a camera with a video playing on its screen",
      missionLabel: "Our mission",
      mission:
        "Jamana Media is starting with the 99 Names of Allah, one short episode a day. Stories of young Muslims moving forward without betraying their values will come next.",
      seriesLabel: "The series",
      title: "99 Names",
      intro:
        "A short episode on a Name of Allah, every day at 7:00\u00a0p.m. (Montreal time), on Instagram.",
      follow: "Follow @jamanahub on Instagram",
    },
    footer: {
      tagline: "Building without compromising your faith",
      location: "Montreal, Quebec",
      copyright: "© 2026 Jamana Hub. All rights reserved.",
      nav: "Footer",
      follow: "Social media",
      blurb: "An open network for young Muslims in Quebec building their education, careers, and projects.",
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
      title: "This page doesn't exist",
      body: "The link may be out of date, or the address may have a typo.",
      home: "Back to home",
    },
    privacy: {
      title: "Privacy policy",
      lastUpdated: "Last updated: December 29, 2026",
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
            "Membership form on this site: full name, email address, and what you are building (education, career, project, or business). Phone, a social media account, and a message are optional.",
            "Hosting-related technical data: IP address, browser type, and pages viewed, to the extent provided by the host.",
            "IP address when the form is sent: kept in server memory for a few minutes to limit abusive submissions, and not added to your request.",
            "Language preference: stored locally in your browser (localStorage), and not sent to a third party.",
          ],
        },
        {
          title: "3. Purposes of processing",
          paragraphs: [
            "We use your information only to:",
          ],
          items: [
            "Respond to your requests (media,\u00a0membership).",
            "Process membership requests to Jamana Hub.",
            "Operate and secure the website.",
            "Comply with our legal\u00a0obligations.",
          ],
        },
        {
          title: "4. No sale of data",
          paragraphs: [
            "We do not sell your personal information. We also do not rent it for third\u2011party marketing.",
          ],
        },
        {
          title: "5. Consent",
          paragraphs: [
            "You choose to share your information with us by sending the membership form or an email. Where the law requires it, we ask for your consent separately.",
            "You may withdraw your consent by writing to the address above, subject to processing already carried out or required by law.",
          ],
        },
        {
          title: "6. Processors and transfers outside Quebec",
          paragraphs: [
            "To run the site and forms, we use providers that may process data outside Quebec (including in the United States):",
          ],
          items: [
            "Resend (emailing the requests sent with the membership form).",
            "Google (Gmail, receiving emails and membership requests).",
            "Vercel Inc. (website hosting and\u00a0infrastructure).",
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
            "Withdraw your consent, where applicable.",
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
            "We do not use third\u2011party analytics tools.",
            "Language preference (FR/EN) is stored in your browser's localStorage, only to show the site in the language you choose.",
            "The host may generate technical logs needed for operation and security.",
          ],
        },
        {
          title: "11. Changes",
          paragraphs: [
            "We may update this policy. The last updated date appears at the top of this page. Please review it\u00a0periodically.",
          ],
        },
      ],
    },
    legalNotice: {
      title: "Legal notice",
      lastUpdated: "Last updated: December 29, 2026",
      back: "Back to home",
      sections: [
        {
          title: "1. Site publisher",
          paragraphs: [
            "This site is published by Jamana Hub, in Montreal, Quebec.",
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
            "Unauthorized reproduction, display, or use is prohibited, except with prior written consent from Jamana Hub or as expressly permitted by law.",
            "Footage of Earth from the International Space Station (homepage): NASA. NASA does not endorse this site or Jamana Hub.",
          ],
        },
        {
          title: "5. Limitation of liability",
          paragraphs: [
            "Jamana Hub strives to keep published information accurate, without guaranteeing completeness or absence of error. Use of the site is at your own risk.",
            "The site may contain links to third\u2011party sites; we have no control over their content.",
          ],
        },
      ],
    },
    postuler: {
      title: "Join Jamana Hub",
      back: "Back to home",
      pill: "Join",
      description: "Whether you're building your education, a career, a project, or a business, you have a place here.",
      contactTitle: "Let's stay in touch",
      contactLead: "Have a question before you join? Write to us or follow us on social media.",
      emailLabel: "Email",
      formTitle: "Your request",
      globeLabel: "Globe centred on Montreal",
      globeCity: "Montreal",
      form: {
        name: "Full name",
        email: "Email",
        building: "What are you building?",
        choices: { etudes: "Education", carriere: "Career", projet: "Project", entreprise: "Business" },
        phone: "Phone",
        social: "Instagram or other social account",
        socialPlaceholder: "@your.account",
        message: "Anything you'd like to tell us",
        optional: "optional",
        submit: "Send my request",
        sending: "Sending…",
        note: "We'll read your request and get back to you by email or phone.",
        privacy: "Privacy policy",
        noScript: "This form needs JavaScript. You can also write to us at",
        errors: {
          nameMissing: "Enter your full name.",
          emailMissing: "Enter your email address.",
          emailInvalid: "This email address looks incomplete. Example: name@example.com.",
          buildingMissing: "Choose what you're building.",
          phoneInvalid: "This number looks incomplete. You can also leave this field empty.",
          tooLong: "This text is too long. Limit: {max} characters.",
        },
        fix: "Check the highlighted fields.",
        failed: "Your request was not sent. What you wrote is still here. Try again, or write to us at",
        limited: "Too many requests in a short time. Wait a few minutes, or write to us at",
        successTitle: "Request sent",
        successBody: "We'll read your request and get back to you by email or phone.",
      },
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
