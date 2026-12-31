import type { Experience } from '@/types/career'

/** Les 15 postes, dans l'ordre de maquettes/parcours.html, du plus récent au plus ancien. */
export const EXPERIENCES: readonly Experience[] = [
  {
    period: 'Juin 2026 → aujourd’hui',
    company: 'Eden IA Studio',
    title: 'AI Product Builder',
    contractAndPlace: 'Indépendant · Paris',
    description:
      "Conception et construction de produits IA, du besoin métier à l'application fonctionnelle.\nProduct Owner de mes propres produits : cadrage du besoin, règles métier et priorisation, puis construction, recette et mise en production.\n\nPREMIER PROJET CLIENT\n• Outil de demande de devis sur mesure pour une marque de café. Parcours entreprise et particulier, tarification, génération PDF, notifications et suivi des demandes. Mission livrée et facturée.\n• Construit avec Claude Code et un pipeline de quatre agents de développement (UX, développement, revue de code, sécurité), tests automatisés et contrôles en intégration continue.\n\nEN PARALLÈLE, PROJETS PERSONNELS\n• Agent de service client n8n/Claude : recherche documentaire, appel d'outils, passage de relais à un humain\n• StoryPilot AI : générateur de user stories (API Claude, RAG)\n• FlowDiff : démo B2B pour libraires, construite avec Claude Code et des agents de test et de revue\n\nFORMATION EN COURS\n• Développement agentique avec Claude Code (ViDev)\n\nRECHERCHE\n• Un CDI où je construis et intègre des solutions IA au sein d'une équipe",
  },
  {
    period: 'Mai 2023 → juillet 2026',
    company: 'Amalivre',
    title: 'Product Owner',
    contractAndPlace: 'CDI · Paris',
    description:
      "Product ownership de 4 produits (2 sites e-commerce ; 2 modules de gestion commerciale), avec 6 développeurs répartis sur 4 équipes, et intégration de l'IA à ma pratique de PO.\n\nGESTION DU BACKLOG ET PRIORISATION\n• Rédaction et priorisation des user stories pour 4 équipes\n• Mise en place de Scrum sur le module abonnements à l'issue de ma formation Scrum : sprint planning et rétrospective, avec le développeur alternant\n• Découpage fonctionnel en tâches actionnables et mise à jour continue du backlog\n\nRECETTE ET QUALITÉ PRODUIT\n• Pilotage des tests fonctionnels et validation des livrables\n• Gestion complète de la recette sur la refacto e-commerce, sans QA dédié : plan de tests partagé et process qualité (tests développeurs avant recette)\n• Automatisation du suivi des anomalies (Make) : toute ligne passée en KO génère automatiquement une carte Trello normée pour les développeurs\n• Lecture des factures JSON : page codée à la main pour afficher le détail d'une facture ligne par ligne dans le navigateur, et localiser l'origine des anomalies sans dépouiller le fichier brut\n\nPROXIMITÉ UTILISATEUR ET BESOINS TERRAIN\n• Point d'entrée des demandes de cinq services métier, sélection, catalogage, commercial, équipement et numérique, soit une quinzaine d'interlocuteurs en comptant la direction\n• Les demandes des clients remontaient par les commerciaux et passaient par moi avant les équipes de développement : évolutions du site, comptes clients personnalisés, anomalies en production.\n• Observation des utilisateurs à leur poste plutôt que recueil déclaratif. Sur la facturation des services comme sur les abonnements, les personnes tenaient le même poste depuis trente ans : ce qu'elles décrivaient de bonne foi différait de ce qu'elles faisaient réellement, le geste étant devenu machinal. Mes spécifications sont parties de ce que j'observais.\n• Formation des équipes aux outils à chaque livraison de module et à chaque évolution.\n\nFLUX EDI\n• Personne ne reprenait l'EDI au départ de la personne qui le portait : je m'en suis chargée, étant la seule à en connaître le fonctionnement technique. Le traitement passait par un prestataire de traduction dont j'étais l'interlocutrice, et j'expliquais aux clients le fonctionnement de leurs flux.\n• Mapping des données sur les segments EDIFACT pour les demandes d'enrichissement des clients, mappings MARC21 personnalisés, et diagnostic des anomalies de facturation EDI remontées par le service commercial.\n• Mise en place des flux de commandes (ORDERS) et de factures (INVOIC) à la demande des clients, de bout en bout : mémo au service commercial listant les informations à recueillir, paramétrage des accès FTP, demande au prestataire, puis fichiers de test transmis au client avant validation définitive du flux.\n• Documentation du flux complet, chemin nominal et cas d'erreur : doublons, EAN non reconnus, commandes commentées, demandes de modification (ORDCHG) et réclamations (OSTENQ).\n• Automatisation du dépôt des commandes EDI reçues par courriel pour trois clients, jusque-là déposées à la main sur trois espaces FTP distincts : une commande rangée dans le mauvais dossier n'était jamais traitée, et personne ne s'en apercevait avant la réclamation du client. Power Automate ne pouvant pas agir sur la boîte partagée où ces courriels arrivaient, une règle de transfert filtrée par expéditeur, objet et code client a servi de relais, le flux récupérant ensuite la pièce jointe pour la déposer sur le bon espace.\n\nSPÉCIFICATIONS AGILES ET UX\n• Transition de documents exhaustifs vers des user stories ciblées\n• Création de wireframes et prototypes (Figma, Balsamiq)\n• Points quotidiens avec les équipes de développement, présentation des maquettes et de l'avancement à la direction, interface entre parties prenantes métier et équipes techniques\n\nIA APPLIQUÉE AU PRODUCT OWNERSHIP\n• Conception et développement de StoryPilot AI : outil qui transforme un brief métier en user stories structurées (critères d'acceptation, scénarios Gherkin) via LLM, utilisé dans ma pratique quotidienne.",
  },
  {
    period: 'Sept. 2022 → mai 2023',
    company: 'Amalivre',
    title: 'Chargée de diffusion numérique / Cheffe de projet web',
    contractAndPlace: 'CDI · Paris',
    description:
      "Pilotage de la refonte du site ebooks et gestion du catalogue numérique.\n\nGESTION DE PROJETS\n• Pilotage de la refonte complète du site ebooks avec changement de prestataire (OpenEdition)\n• Rédaction des spécifications fonctionnelles et pilotage des tests\n• Supervision des évolutions du site e-commerce principal\n• Suivi et résolution des bugs en collaboration avec les développeurs\n• Coordination projet et suivi d'avancement via Trello\n\nGESTION DU CATALOGUE NUMÉRIQUE\n• Réception et intégration des fichiers éditeurs (Excel) via FTP\n• Contrôle qualité des données (Excel) avant intégration\n• Vérification de la conformité et qualité des PDF ebooks avant mise en ligne\n• Coordination avec éditeurs et distributeurs pour garantir la disponibilité des contenus\n• Traitement des commandes numériques : ouverture des droits d'accès, transmission des accès et facturation\n• Reporting commercial : création et transmission des fichiers de chiffre d'affaires éditeurs\n\nMARKETING DIGITAL ET COMMUNICATION\n• Mise en place et gestion de campagnes emailing via Mailjet\n• Création de contenus et segmentation des contacts\n• Campagnes à destination d'universités internationales (Harvard, Princeton, Columbia, Yale…)\n\nFORMATS ET FLUX DE DONNÉES\n• Manipulation de fichiers techniques : MARC, XML, JSON, EDI\n• Gestion des comptes clients (paramétrage des flux EDI, accès)",
  },
  {
    period: 'Janv. → sept. 2021',
    company: 'Nathan',
    title: 'Chargée de communication digitale et support commercial',
    contractAndPlace: 'CDD · Paris',
    description:
      "COMMUNICATION DIGITALE ET DÉVELOPPEMENT WEB\n• Intégration de newsletters en HTML et CSS\n\nÉQUIPE DE VENTE\n• Réalisation des outils d'aide à la vente pour les représentants (définition des objectifs, promotions, campagnes, élaboration d'outils de réassort, rédaction des lettres hebdomadaires)\n• Suivi des objectifs (élaboration et mise à jour des outils de pilotage pour transmission à la Direction Commerciale, bilan et analyse des promotions et campagnes)\n\nÉVÉNEMENTS\n• Organisation et gestion des animations T'Choupi (librairies, Cultura, Espaces Culturels Leclerc)",
  },
  {
    period: 'Nov. 2019 → déc. 2020',
    company: 'Éditions Leduc',
    title: 'Responsable coordination commerciale et marketing',
    contractAndPlace: 'CDI · Paris',
    description:
      "Chef de projet pour la création et la diffusion d'un catalogue éditorial de 400 pages destiné aux libraires français et internationaux. Recueil des besoins auprès des équipes et arbitrage entre des attentes divergentes, puis transmission au prestataire extérieur des éléments de chaque titre : couverture, prix, descriptif, découpage des pages par catégorie. Corrections apportées par itérations successives jusqu'à la version finale.\n\nPILOTAGE ET COORDINATION\n• Responsable du calendrier des échéances pour l'ensemble des services. Les éléments partaient systématiquement en retard chez le distributeur avant mon arrivée : plutôt que de relancer chaque équipe, j'ai mis en place des alertes dans les agendas de tous les départements, avec des dates cibles placées en amont des échéances réelles pour absorber les imprévus. Les retards ont cessé.\n• Mise en place des opérations commerciales en collaboration avec le PDG et les Directeurs Commerciaux\n\nPRÉPARATION DES RÉUNIONS DE REPRÉSENTANTS\n• Production du matériel commercial, plaquettes, PLV et bons de commande : rédaction des spécifications pour la graphiste externe, contrôle des rendus et demandes de correction jusqu'à validation avec l'équipe marketing, puis envoi au fabricant.\n\nMANAGEMENT\n• Encadrement du chargé de référencement web, sur la visibilité en ligne des produits et les campagnes d'affiliation FNAC, dont j'analysais les performances.",
  },
  {
    period: 'Mars 2018 → mars 2019',
    company: 'Média-Participations',
    title: 'Chargée de Marketing Digital & UX Design',
    contractAndPlace: "CDD · Alternance, 2ᵉ reprise d'études · Paris",
    description:
      "REFONTE DU SITE INTERNET\n• Amélioration de l'expérience utilisateur (UX)\n• Création de bannières (Photoshop, Illustrator)\n• Intégration des produits\n• Analyse d'audience (Piwik)\n• Benchmark\n\nNEWSLETTERS ET CRM\n• Recueil des besoins et création de la base de données\n• Choix de l'outil d'emailing, création des modèles\n• Pilotage des campagnes\n• Suivi des performances\n\nRÉSEAUX SOCIAUX\n• Création des pages : Facebook, Instagram, YouTube\n• Rédaction de contenus\n• Élaboration du planning éditorial (Trello)\n\nUX/UI DESIGN, CRÉATION D'UNE APPLICATION POUR LES LIBRAIRES\n• Analyse des problématiques, attentes et besoins des utilisateurs\n• Analyse de la concurrence et des bonnes pratiques du secteur\n• Entretiens réguliers avec les parties prenantes\n• Présentation de l'avancement du projet à chaque étape\n• Création de wireframes et prototypes\n• Réalisation de tests utilisateurs itératifs\n• Récolte et analyse des feedbacks des utilisateurs\n\nVIDÉO\n• Création et montage vidéo avec After Effects",
  },
  {
    period: 'Mai → oct. 2017',
    company: 'Média-Participations',
    title: 'Responsable clientèle',
    contractAndPlace: 'CDD · Paris',
    description:
      "Livre : BD et manga (Dargaud, Le Lombard, Dupuis, Urban Comics, Blake et Mortimer, Kana, etc.)\n\n• Portefeuille de 400 clients hors librairie : musées, châteaux, parcs d'attractions, aquariums, escape games, boutiques et sites internet.\n• Prospection, ouverture de comptes, négociation des remises et établissement des devis.\n• Achats et négociation en anglais avec le fournisseur allemand et les comptes belges Carrefour et FNAC.\n• Présentation des nouveautés et des enjeux de fin d'année au groupe Arteum.",
  },
  {
    period: 'Juin 2016 → mai 2017',
    company: 'Dilisco',
    title: 'Responsable Commerciale Grands Comptes et Communication Web',
    contractAndPlace: 'CDI · Ivry-sur-Seine',
    description:
      "Après mon BTS Assistant de Manager (première reprise d'études), j'ai repris mon poste d'Assistante de Direction Commerciale Grands Comptes chez Dilisco, avec de nouvelles responsabilités.\n\n• Gestion du site internet et de la base de visuels (via FTP)\n• Voir l'expérience précédente chez Dilisco pour le détail de l'ensemble des tâches",
  },
  {
    period: 'Juil. 2015 → mai 2016',
    company: 'CGI Immobilier',
    title: 'Chargée de Communication Web et Print',
    contractAndPlace: "CDD · Stage, 1ʳᵉ reprise d'études · Paris",
    description:
      "BTS Assistant de Manager, reprise d'études (Fongecif).\n\n• Création de supports de communication (brochures, plaquettes, etc.)\n• Création et animation de la page Facebook de l'agence\n• Mise à jour du site web\n• Traduction de documents en anglais\n• Mise en conformité de l'entreprise avec les affichages obligatoires\n• Veille informationnelle\n• Accueil physique et téléphonique des locataires, acheteurs et vendeurs (français et étrangers)\n• Prospection sur le web (PAP, Le Bon Coin, etc.)",
  },
  {
    period: 'Déc. 2011 → juil. 2015',
    company: 'Dilisco',
    title: 'Responsable Support Commercial Grands Comptes',
    contractAndPlace: 'CDI · Ivry-sur-Seine',
    description:
      "• Référencement des nouveautés auprès des enseignes et sites web\n• Création de bons de commande à destination des représentants (27 représentants)\n• Envoi des listes d'offices aux clients\n• Transmission des commandes au service clients et gestion des stocks\n• Gestion des chiffres d'affaires (envoi mensuel aux clients)\n• Transmission des mises à jour aux clients : reports de parution, changements de prix, etc.\n• Traitement des appels d'offres du GALEC (envoi des matrices, échantillons, visuels) et validation des BAT\n• Interface entre les éditeurs, les sites web et les bases de données (Amazon, Fnac, Decitre, Dilicom, Electre, Titelive, etc.)\n\nFOCUS AMAZON\n• Extraction et analyse hebdomadaire des titres en rupture\n• Gestion du réapprovisionnement et optimisation des stocks\n• Vérification de la disponibilité de chaque nouveauté\n• Suivi des mises à jour des visuels\n• Gestion des demandes de feuilletage en ligne et du Club des testeurs\n• Création et mise à jour des comptes éditeurs sur Vendor Central\n• Résolution des litiges via Vendor Central (absence des boutons d'achat, dysfonctionnement des comptes, mise à jour des ouvrages, etc.)",
  },
  {
    period: 'Mars 2010 → nov. 2011',
    company: 'Dilisco',
    title: 'Chargée Relations Libraires',
    contractAndPlace: 'CDI · Ivry-sur-Seine',
    description:
      "• Accueil des libraires et des coursiers au comptoir de vente\n• Transmission d'informations sur les ouvrages (reports de parution, départ d'un éditeur, prix, auteur, etc.)\n• Préparation, saisie, facturation et encaissement des commandes\n• Gestion des stocks\n• Réalisation d'inventaires",
  },
  {
    period: 'Juin 2007 → févr. 2010',
    company: 'Dilisco',
    title: 'Chargée Relations Éditeurs',
    contractAndPlace: 'CDI · Ivry-sur-Seine',
    description:
      '• Réception des matrices par éditeur et création des nouveautés (AS400)\n• Mise à jour des titres (prix, date de parution, changement de titre, etc.)\n• Saisie des commandes et suivi des livraisons',
  },
]
