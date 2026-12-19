import type { Messages } from './index'

const fr: Messages = {
  meta: {
    pages: {
      home: {
        title: 'SignerScope : détecteur d’implant espion pour hardware wallet',
        description:
          'SignerScope, détecteur RF open hardware, repère les implants espions cellulaires des hardware wallets (portefeuilles matériels) à leur antenne 4G/LTE cachée.',
      },
      support: {
        title: 'Soutenir le projet',
        description:
          'Aidez SignerScope, détecteur d’implants espions pour hardware wallets, à passer de la preuve de concept à l’appareil certifié : GitHub, crypto ou en direct.',
      },
      about: {
        title: 'À propos',
        description:
          'SignerScope est conçu par Mark Karpeles et Karpeles Lab Inc. à Tokyo : un détecteur d’implants espions indépendant, pour tous les hardware wallets.',
      },
      'sponsor-intro': {
        title: 'Présentation aux sponsors',
        description:
          'Sponsoriser SignerScope, le détecteur d’implants espions pour tous les hardware wallets : ce que cela finance, comment cela se passe, comment nous contacter.',
      },
      'not-found': { title: 'Page introuvable', description: '' },
    },
    tagline: 'Trouvez l’antenne qui ne devrait pas être là',
    videoDescription:
      'Comment un hardware wallet piégé, équipé d’un modem 4G/LTE caché, peut livrer sa phrase de récupération, son code PIN et ses écrans à un attaquant.',
  },

  common: {
    city: 'Tokyo',
    independence:
      'Les sponsors financent le travail ; ils n’ont aucun droit de regard sur le fonctionnement de SignerScope ni sur ce qu’il signale.',
    contact: 'Contact',
    currentSponsors: 'Sponsors actuels',
    talkToMark: 'Parlez directement à Mark.',
  },

  header: {
    home: 'Accueil SignerScope',
    main: 'Navigation principale',
    how: 'Fonctionnement',
    results: 'Résultats',
    status: 'Avancement',
    sponsors: 'Sponsors',
    support: 'Nous soutenir',
    language: 'Langue',
  },

  footer: {
    note: 'Preuve de concept terminée ; l’appareil SignerScope est en cours de développement.',
    about: 'À propos',
    support: 'Soutenir le projet →',
  },

  contacts: { x: 'Message privé', telegram: 'Message', email: 'Écrire' },

  sponsorNotes: { first: 'Premier sponsor' },

  video: {
    narration: 'Langue de la narration',
    credit: 'Animation par <link>Tibane Labs</link>',
  },

  chart: {
    title: 'Transmission résiduelle à travers la cellule TEM',
    desc: 'Deux balayages de 800 à 1600 MHz. Le wallet authentique reste plat, à environ 0,2 dB près. Le wallet piégé présente un creux d’environ 1 dB à 1171 MHz, dans la fenêtre de recherche de 1,0 à 1,45 GHz et sous le seuil de 0,45 dB.',
    window: 'fenêtre de recherche',
    genuine: 'authentique',
    tampered: 'piégé',
    unit: '|S21| résiduel, dB · MHz',
  },

  fundingNeeds: [
    {
      title: 'Séries de prototypes',
      body: 'Fabrication et assemblage des cartes à chaque révision, ainsi que les pièces de la cellule, jusqu’à ce que la conception soit définitive.',
    },
    {
      title: 'Équipement de test',
      body: 'Des instruments RF pour caractériser le balayage embarqué et vérifier chaque exemplaire par rapport à une référence connue.',
    },
    {
      title: 'Chaque wallet, chaque révision',
      body: 'Confirmer qu’un wallet est authentique exige son profil mesuré : la bibliothèque doit donc réunir tous les wallets et signers du marché, dans chaque révision matérielle, ainsi que des exemplaires piégés.',
    },
    {
      title: 'Certification',
      body: 'Essais de conformité CEM et radio pour le marquage CE dans l’UE et l’autorisation FCC aux États-Unis, afin que l’appareil puisse être vendu.',
    },
  ],

  home: {
    hero: {
      status: 'Preuve de concept validée · appareil en développement',
      title: 'Trouvez l’antenne qui ne devrait pas être là.',
      lede: 'SignerScope est un outil d’établi open hardware qui vérifie qu’un hardware wallet (portefeuille matériel) ne cache pas d’implant cellulaire. Glissez le wallet dans l’appareil, appuyez sur un bouton et lisez la réponse : un voyant vert ou rouge, avec le détail à l’écran. En coulisses, il balaie les bandes LTE (4G) à la recherche de l’étroit creux d’absorption que laisse l’antenne accordée d’un implant.',
      how: 'Fonctionnement',
      results: 'Voir les résultats',
    },
    threat: {
      eyebrow: 'La menace',
      title: 'Un modem caché dans le boîtier.',
      p1: 'Un implant introduit lors d’une attaque de la chaîne d’approvisionnement (supply chain) peut ajouter un modem LTE à un hardware wallet et offrir à un attaquant un canal caché pour sortir du seul appareil censé rester hors ligne. Pour joindre une antenne-relais, ce modem a besoin d’une antenne, et une antenne est une structure résonante qu’un appareil authentique ne possède pas.',
      p2: 'Le cuivre propre au wallet (batterie, plan de masse, antenne Bluetooth, bobine NFC) modifie la façon dont la RF le traverse, mais de manière large et progressive. Une antenne accordée absorbe nettement à sa résonance. C’est cette différence que SignerScope recherche.',
    },
    how: {
      eyebrow: 'Fonctionnement',
      title: 'Ni VNA, ni câbles, ni positionnement délicat.',
      steps: [
        {
          title: 'Insérez-le',
          body: 'Le wallet se place dans une cellule TEM ouverte : un septum métallique maintenu à 20 mm au-dessus d’un plan de masse, avec une rampe en biseau à chaque extrémité. Elle établit un champ quasi uniforme sur une zone de test de 80 × 80 mm : le résultat dépend donc à peine de l’endroit où l’appareil est posé.',
        },
        {
          title: 'Balayez',
          body: 'Un bouton lance un balayage scalaire de 800 à 1600 MHz par pas de 5 MHz. Un synthétiseur alimente la cellule, un détecteur logarithmique mesure ce qui ressort de l’autre côté. Ni VNA, ni câbles, ni sonde à positionner.',
        },
        {
          title: 'Lisez le verdict',
          body: 'L’antenne accordée d’un implant absorbe de l’énergie à sa résonance et laisse un creux étroit. Les batteries, les blindages et l’électronique du wallet ne font que décaler la courbe sur une large bande. Vert ou rouge sur la LED, le détail à l’écran.',
        },
      ],
      ruleEyebrow: 'La règle de détection',
      ruleNote:
        'Aucun wallet de référence nécessaire. Les profils de wallets connus ajoutent une seconde vérification.',
      rule: [
        ['Ligne de base', 'balayage du wallet − balayage de la cellule vide'],
        ['Aplanir', 'soustraire une médiane glissante de 200 MHz'],
        ['Rechercher', '1,00 – 1,45 GHz'],
        ['Signaler', 'creux ≥ 0,45 dB de profondeur, 10 – 60 MHz de large'],
        ['Confirmer', 'repositionner et balayer à nouveau ; deux creux à moins de 15 MHz d’écart → rouge'],
      ],
    },
    results: {
      eyebrow: 'Premiers résultats',
      title: 'Un appareil piégé, signalé à chaque fois.',
      lede: 'Mesures au NanoVNA à travers le montage à cellule TEM, le 26 octobre 2026 : un Ledger Nano X authentique et un piégé. Le S11 de l’antenne de l’implant confirme la signature : elle résonne entre 1156 et 1245 MHz selon ce qui l’entoure.',
      items: [
        {
          label: 'Piégé, toutes positions et les deux orientations',
          value: '12 / 12 signalés',
          note: '0,79 – 1,02 dB à ~1171 MHz',
        },
        {
          label: 'Authentique',
          value: '13 / 14 sans alerte',
          note: '0,24 dB au maximum ; une valeur aberrante ne s’est pas reproduite',
        },
        {
          label: 'Repositionner et recommencer',
          value: '8 / 8 · 0 / 10',
          note: 'paires piégées confirmées · paires authentiques signalées',
        },
      ],
      caveat:
        'Ces mesures fixent l’objectif pour l’appareil : un balayage de 800 à 1600 MHz avec au plus 0,05 dB de bruit par point. L’appareil sera caractérisé sur beaucoup plus d’exemplaires avant sa sortie.',
    },
    goal: {
      eyebrow: 'L’objectif',
      title: 'Débusquer chaque implant. Confirmer chaque wallet authentique.',
      lede: 'Détecter tous les implants connus, et confirmer qu’un wallet authentique est exactement ce qu’il prétend être. Pour passer inaperçu, un implant devrait cacher son antenne et laisser intact tout le profil RF du wallet.',
      layers: [
        {
          n: 'Couche 1',
          title: 'Détecter toute antenne',
          body: 'Rechercher des signatures d’antenne dans n’importe quel appareil, sans aucune référence. L’objectif : couvrir tous les types d’antenne, sur toutes les bandes qu’un implant pourrait utiliser.',
        },
        {
          n: 'Couche 2',
          title: 'Comparer au profil connu',
          body: 'Comparer le balayage complet à une bibliothèque de wallets authentiques mesurés. Une correspondance exacte confirme que l’appareil est bien ce qu’il prétend être ; tout ce qui ne correspond pas est signalé comme inconnu.',
        },
        {
          n: 'Toujours',
          title: 'Rester à jour',
          body: 'Le firmware accepte des mises à jour signées : la détection suit donc l’apparition de nouveaux implants, et le matériel de balayage couvre déjà de 35 MHz à 4,4 GHz.',
        },
      ],
    },
    hardware: {
      eyebrow: 'L’appareil',
      title: 'Un boîtier simple, utilisable par tous.',
      lede: 'Un bouton pour démarrer. Une LED verte ou rouge lisible de l’autre bout de la pièce. Un petit écran pour le détail. À l’intérieur, une seule carte sert à la fois de plancher à la cellule TEM et de support à toute l’électronique.',
      topAlt:
        'Dessus de la carte rev 0.3 : le plan de masse de la cellule TEM avec une zone de test de 80 × 80 mm, le bouton de démarrage, les LED verte et rouge et l’empreinte de l’écran LCD',
      topCaption: 'Dessus : zone de test, bouton, LED et écran (carte rev 0.3)',
      bottomAlt:
        'Dessous de la carte rev 0.3 avec le synthétiseur RF, le détecteur logarithmique, l’ADC et le module Raspberry Pi Pico 2',
      bottomCaption: 'Dessous : tous les composants sont ici',
      specs: [
        ['Carte', '200 × 216 mm, 4 couches. La RF traverse la carte par des vias entourés d’une barrière de vias de masse : aucun câble.'],
        [
          'Chaîne du signal',
          'Synthétiseur ADF4351 → atténuateur 10 dB → cellule → atténuateur 6 dB → détecteur logarithmique AD8318 → ADC 16 bits ADS1115',
        ],
        [
          'Contrôle',
          'Raspberry Pi Pico 2 (RP2350), LCD 2″, LED verte et rouge, un bouton, alimentation et mises à jour par USB',
        ],
        ['Cellule', 'Le septum et les rampes sont des PCB distincts, montés sur des entretoises en nylon de 20 mm'],
        [
          'Bidouillable',
          'Ports SMA optionnels pour utiliser la cellule avec un NanoVNA, une seconde sortie du synthétiseur, des lignes GPIO et ADC libres, des points de test sur chaque bloc RF',
        ],
      ],
    },
    status: {
      eyebrow: 'Avancement',
      title: 'Où en est le projet.',
      states: {
        explored: 'exploré',
        done: 'terminé',
        poc: 'preuve de concept',
        built: 'fabriqué',
        next: 'à venir',
      },
      timeline: [
        {
          tag: 'rev 0.1',
          title: 'Réseau capacitif + boucle RF',
          body: 'Un appareil portatif avec huit électrodes capacitives et une boucle en champ proche pour NanoVNA. Abandonné au profit de la RF.',
        },
        {
          tag: 'simu',
          title: 'Simulations électrostatiques et FDTD',
          body: 'Du cuivre flottant derrière la batterie est invisible en capacitif, mais la RF révèle une absorption étroite dans la bande que du simple cuivre ne produit pas.',
        },
        {
          tag: '2026-10-18',
          title: 'Première session au NanoVNA',
          body: 'Résonance visible sur un appareil piégé, mais seulement avec la sonde juste au-dessus du point d’alimentation de l’antenne.',
        },
        {
          tag: '2026-10-26',
          title: 'Kit de montages RF',
          body: 'Ligne à fente et cellule TEM ouverte. La cellule TEM voit le creux de l’appareil piégé dans toutes les positions et dans les deux orientations.',
        },
        {
          tag: 'rev 0.2',
          title: 'Cellule TEM intégrée',
          body: 'Le NanoVNA remplacé par un balayage embarqué : cinq cartes fabriquées, avec synthétiseur, détecteur, ADC, écran et USB tous fonctionnels.',
        },
        {
          tag: 'rev 0.3',
          title: 'Améliorations du routage RF',
          body: 'Un routage RF plus propre pour un balayage plat sur toute la bande, afin que la règle de détection s’exécute sur l’appareil lui-même.',
        },
        {
          tag: 'firmware',
          title: 'Firmware du détecteur',
          body: 'Autotest, règle de détection, verdict vert/rouge, mises à jour signées et interface HID pour la collecte de données.',
        },
        {
          tag: 'objectif',
          title: 'Chaque antenne, chaque profil',
          body: 'La détection de tous les types d’antenne, et une bibliothèque de profils mesurés de wallets authentiques, pour confirmer qu’un appareil correspond exactement ou le signaler comme inconnu.',
        },
      ],
    },
    backers: {
      eyebrow: 'Sponsors',
      title: 'Les implants sont le problème de tout l’écosystème.',
      lede: 'Un implant introduit dans la chaîne d’approvisionnement menace tous les fabricants de hardware wallets et tous les utilisateurs, quelle que soit la marque. Transformer la preuve de concept en un appareil que chacun peut acheter coûte cher : séries de prototypes, équipement de test RF, certification pour les marchés européen et américain, et une bibliothèque de référence réunissant tous les wallets et signers du marché, dans chaque révision matérielle. Nos sponsors rendent cela possible, et nous en recherchons d’autres. Les fabricants de wallets sont invités à <link>nous envoyer leurs appareils</link>.',
      become: 'Devenir sponsor',
    },
    open: {
      title: 'Open hardware, une fois la conception finalisée.',
      lede: 'Les schémas, le firmware, les mesures et les notes de test seront publiés une fois les tests terminés et la conception de la carte figée.',
    },
  },

  support: {
    eyebrow: 'Soutenir SignerScope',
    title: 'Aidez chaque propriétaire de wallet à vérifier ce qu’il contient.',
    lede: 'Les implants introduits dans la chaîne d’approvisionnement concernent tout l’écosystème des hardware wallets, quelle que soit la marque. La preuve de concept fonctionne. En faire un appareil certifié que chacun peut acheter demande des financements, et nous accueillons volontiers de nouveaux sponsors.',
    contactUs: 'Nous contacter',
    costsEyebrow: 'Où va l’argent',
    costsTitle: 'De la preuve de concept à un appareil en rayon.',
    waysEyebrow: 'Comment contribuer',
    waysTitle: 'Choisissez ce qui vous convient.',
    ways: [
      {
        title: 'GitHub Sponsors',
        body: 'Mensuel ou ponctuel, par carte. Le plus simple pour les particuliers et les petites équipes.',
        action: 'Sponsoriser sur GitHub',
      },
      {
        title: 'Crypto',
        body: 'Bitcoin, Ethereum et d’autres actifs sont les bienvenus. Contactez-nous et nous vous enverrons une adresse à utiliser.',
        action: 'Demander une adresse',
      },
      {
        title: 'Sponsoring d’entreprise',
        body: 'Fabricants de wallets, plateformes d’échange, dépositaires : contributions sur facture ou ponctuelles, de tout montant. Voyons ensemble ce qui vous convient.',
        action: 'Prendre contact',
      },
      {
        title: 'Appareils',
        body: 'Prêtez ou donnez des exemplaires authentiques de n’importe quel wallet ou signer, ou tout appareil que vous soupçonnez d’avoir été piégé. Chaque appareil ajouté à la bibliothèque améliore le détecteur.',
        action: 'Proposer un appareil',
      },
    ],
    makersEyebrow: 'Pour les fabricants de wallets',
    makersTitle: 'Envoyez-nous vos wallets.',
    makersBody:
      'SignerScope ne peut confirmer qu’un appareil est authentique que s’il sait à quoi ressemble un exemplaire authentique. Envoyez-nous chaque modèle et chaque révision matérielle que vous commercialisez, et vos clients pourront vérifier que l’appareil qu’ils ont entre les mains correspond exactement à votre conception.',
    makersAction: 'Organiser un envoi',
    contactLede:
      'Questions, adresses crypto, sponsoring d’entreprise ou appareils à envoyer : écrivez-nous par le canal de votre choix.',
    named: 'Les sponsors qui souhaitent être cités figurent sur ce site.',
  },

  about: {
    eyebrow: 'À propos',
    title: 'Qui conçoit SignerScope.',
    lede: 'SignerScope est un projet de Karpeles Lab Inc., société basée à Tokyo, au Japon. Il existe parce que les implants introduits dans la chaîne d’approvisionnement menacent tous les propriétaires de hardware wallets, et que ceux-ci ont besoin d’un moyen simple de vérifier leur propre appareil.',
    founderEyebrow: 'Fondateur',
    founderP1:
      'Installé à Tokyo, Mark est une figure connue de longue date dans le monde des cryptomonnaies. Il dirige SignerScope, des mesures RF et de la conception matérielle jusqu’au firmware.',
    founderP2: 'Suivez le projet et contactez Mark sur <link>X (@MagicalTux)</link>.',
    companyEyebrow: 'Société',
    location: 'Lieu',
    locationValue: 'Tokyo, Japon',
    project: 'Projet',
    projectValue: 'SignerScope, un détecteur d’implants espions pour hardware wallets',
    principlesEyebrow: 'Principes',
    principlesTitle: 'Notre façon de travailler.',
    principles: [
      {
        title: 'Indépendant',
        body: 'Les sponsors financent le travail ; ils n’ont aucun droit de regard sur le fonctionnement de SignerScope ni sur ce qu’il signale.',
      },
      {
        title: 'Tous appareils, toutes marques',
        body: 'SignerScope recherche les antennes qui ne devraient pas être là, dans n’importe quel wallet ou signer, quel qu’en soit le fabricant.',
      },
      {
        title: 'Ouvert une fois finalisé',
        body: 'Les schémas, le firmware et les données de test seront publiés en open hardware (matériel libre) une fois la conception figée.',
      },
    ],
    credits:
      'Animation explicative par <credit>Tibane Labs</credit>. Financé avec l’aide de nos <sponsors>sponsors</sponsors>.',
    contactTitle: 'Contactez-nous.',
  },

  sponsorIntro: {
    eyebrow: 'Présentation aux sponsors',
    title: 'Sponsoriser SignerScope',
    lede: 'SignerScope est un appareil d’établi tout simple qui détecte les antennes cachées, signe révélateur d’un implant espion cellulaire, dans n’importe quel hardware wallet ou signer. Insérez l’appareil, appuyez sur un bouton, lisez un voyant vert ou rouge. La preuve de concept est faite ; nous construisons maintenant l’appareil et avons besoin de sponsors pour le mettre sur le marché.',
    talk: 'Parlons-en',
    watch: 'Voir la vidéo explicative',
    whyEyebrow: 'Pourquoi c’est important',
    whyTitle: 'Les implants sont le problème de tout l’écosystème.',
    whyP1:
      'Un implant introduit dans la chaîne d’approvisionnement ajoute un modem cellulaire à un hardware wallet et transmet discrètement ses secrets par le réseau mobile. Il menace tous les fabricants et tous les utilisateurs, quelle que soit la marque.',
    whyP2:
      'SignerScope fonctionne en deux couches : il recherche des signatures d’antenne dans n’importe quel appareil, et il compare l’appareil entier aux profils mesurés de wallets authentiques. Une correspondance confirme que l’appareil est bien ce qu’il prétend être ; tout le reste est signalé.',
    fundsEyebrow: 'Ce que finance votre sponsoring',
    fundsTitle: 'De la preuve de concept à un appareil certifié.',
    benefitsEyebrow: 'Ce que les sponsors obtiennent',
    benefitsTitle: 'De la visibilité, et un détecteur qui protège tout le monde.',
    benefits: [
      {
        title: 'Votre nom associé au projet',
        body: 'Logo et lien dans les sections sponsors de signerscope.com, si vous souhaitez être cité.',
      },
      {
        title: 'Vos appareils dans la bibliothèque',
        body: 'Les fabricants de wallets peuvent envoyer chaque modèle et chaque révision matérielle qu’ils commercialisent, afin que leurs clients puissent confirmer qu’un exemplaire authentique correspond exactement à la conception.',
      },
      {
        title: 'Un écosystème plus sûr',
        body: 'Un implant découvert dans l’appareil d’une marque entame la confiance envers toutes les autres. Un détecteur utilisable par tous protège chaque fabricant et chaque utilisateur.',
      },
    ],
    stepsEyebrow: 'Comment ça se passe',
    stepsTitle: 'Cinq étapes.',
    steps: [
      {
        title: 'Prenez contact',
        body: 'Écrivez à Mark sur X, Telegram ou par e-mail. Dites-nous qui vous êtes et quel type de soutien vous envisagez.',
      },
      {
        title: 'Convenez de la forme',
        body: 'Ponctuel ou récurrent, de tout montant. Nous déterminons ensemble ce qui convient à votre organisation.',
      },
      {
        title: 'Contribuez',
        body: 'Via GitHub Sponsors, en crypto (nous vous envoyons une adresse sur demande) ou sur facture.',
      },
      {
        title: 'Envoyez votre logo',
        body: 'De préférence en SVG, avec une version claire et une version sombre (ou monochrome), ainsi que le lien vers lequel il doit pointer.',
      },
      {
        title: 'Apparaissez sur le site',
        body: 'Votre logo apparaît avec ceux des autres sponsors sur signerscope.com, sauf si vous préférez rester anonyme.',
      },
    ],
    alt: 'Vous préférez donner à titre individuel ? <github>GitHub Sponsors</github> accepte les contributions mensuelles ou ponctuelles par carte, et toutes les options figurent sur la <support>page de soutien</support>.',
    contactLede: 'Écrivez-nous par le canal de votre choix.',
  },

  notFound: {
    eyebrow: '404 · aucun signal',
    title: 'Rien ne résonne à cette adresse.',
    back: 'Retour à l’accueil',
  },
}

export default fr
