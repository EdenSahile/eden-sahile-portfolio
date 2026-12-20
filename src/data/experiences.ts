import type { Experience } from '@/types/career'

/** Les 15 postes, dans l'ordre de maquettes/parcours.html, du plus récent au plus ancien. */
export const EXPERIENCES: readonly Experience[] = [
  {
    period: 'Juin 2026 → aujourd’hui',
    company: 'Eden IA Studio',
    title: 'AI Product Builder',
    contractAndPlace: 'Indépendant · Paris',
    description:
      "Conception et construction de produits IA, du besoin métier à l'application fonctionnelle.\nProduct Owner de mes propres produits : cadrage du besoin, règles métier et priorisation, puis construction, recette et mise en production.\n\nPREMIER PROJET CLIENT\n• Outil de demande de devis sur mesure pour une marque de café. Parcours entreprise et particulier, tarification, génération PDF, notifications et suivi des demandes. Mission livrée et facturée.\n• Construit avec Claude Code et un pipeline de quatre agents de développement (UX, développement, revue de code, sécurité), tests automatisés et contrôles en intégration continue.\n\nEN PARALLÈLE, PROJETS PERSONNELS\n• Agent de service client n8n/Claude : recherche documentaire, appel d'outils, passage de relais à un humain\n• StoryPilot AI : générateur de user stories (API Claude, RAG), repris par un collègue chez mon précédent employeur\n• FlowDiff : démonstrateur B2B pour libraires, construit avec Claude Code et des agents de test et de revue\n\nFORMATION EN COURS\n• Développement agentique avec Claude Code (ViDev)\n\nRECHERCHE\n• Un CDI où je construis et intègre des solutions IA au sein d'une équipe",
  },
  {
    period: 'Mai 2023 → juillet 2026',
    company: 'Amalivre',
    title: 'Product Owner',
    contractAndPlace: 'CDI · Hybride · Paris et périphérie',
    description:
      "Product ownership de 4 produits (2 sites e-commerce ; 2 modules de gestion commerciale), avec 6 développeurs répartis sur 4 équipes, et intégration de l'IA à ma pratique de PO.\n\nGESTION DU BACKLOG ET PRIORISATION\n• Rédaction et priorisation des user stories pour 4 équipes\n• Mise en place de Scrum pour la gestion des abonnements\n• Découpage fonctionnel en tâches actionnables et mise à jour continue du backlog\n\nRECETTE ET QUALITÉ PRODUIT\n• Pilotage des tests fonctionnels et validation des livrables\n• Gestion complète de la recette sur la refacto e-commerce, sans QA dédié : plan de tests partagé et process qualité (tests développeurs avant recette)\n• Automatisation du suivi des anomalies (Make) : toute ligne passée en KO génère automatiquement une carte Trello normée pour les développeurs\n\nPROXIMITÉ UTILISATEUR ET BESOINS TERRAIN\n• Interface technique avec le service commercial\n• Transformation des demandes complexes en opportunités produit\n• Mise en place des flux EDI, mapping personnalisé MARC21, configuration FTP\n• Traduction des besoins techniques en user stories claires\n\nSPÉCIFICATIONS AGILES ET UX\n• Transition de documents exhaustifs vers des user stories ciblées\n• Création de wireframes et prototypes (Figma, Balsamiq)\n• Approche itérative et validation rapide des interfaces\n• Animation des cérémonies agiles et interface entre parties prenantes métier et équipes techniques\n\nIA APPLIQUÉE AU PRODUCT OWNERSHIP\n• Conception et développement de StoryPilot AI : outil qui transforme un brief métier en user stories structurées (critères d'acceptation, scénarios Gherkin) via LLM\n• Utilisé dans ma pratique quotidienne, puis repris par le développeur ayant récupéré le module abonnements pour rédiger ses specs directement dans les cartes",
  },
  {
    period: 'Sept. 2022 → mai 2023',
    company: 'Amalivre',
    title: 'Chargée de diffusion numérique / Cheffe de projet web',
    contractAndPlace: 'Paris',
    description:
      "Gestion des ebooks et du catalogue numérique.\n\nGESTION DU CATALOGUE NUMÉRIQUE\n• Réception et intégration des fichiers éditeurs (Excel) via FTP\n• Contrôle qualité des données (Excel) avant intégration\n• Vérification de la conformité et qualité des PDF ebooks avant mise en ligne\n• Coordination avec éditeurs et distributeurs pour garantir la disponibilité des contenus\n• Traitement des commandes numériques : ouverture des droits d'accès et facturation\n• Service client numérique : transmission des accès ebooks et factures PDF\n• Reporting commercial : création et transmission des fichiers de chiffre d'affaires éditeurs\n\nGESTION DE PROJETS ET DÉVELOPPEMENT WEB\n• Pilotage de la refonte complète du site ebooks avec changement de prestataire (OpenEdition)\n• Rédaction des spécifications fonctionnelles et pilotage des tests\n• Supervision des évolutions du site e-commerce principal\n• Suivi et résolution des bugs en collaboration avec les développeurs\n• Coordination projet et suivi d'avancement via Trello\n• Livraison dans les délais malgré contraintes et imprévus\n\nMARKETING DIGITAL ET COMMUNICATION\n• Mise en place et gestion de campagnes emailing via Mailjet\n• Création de contenus et segmentation des contacts\n• Campagnes à destination d'universités internationales (Harvard, Princeton, Columbia, Yale…)\n\nSUPPORT TECHNIQUE ET ADMINISTRATION\n• Analyse et traitement des erreurs utilisateurs\n• Manipulation de fichiers techniques : MARC, XML, JSON, EDI\n• Gestion des comptes clients (paramétrage des flux EDI, accès)\n• Support technique aux équipes internes",
  },
  {
    period: 'Janv. → sept. 2021',
    company: 'Nathan',
    title: 'Chargée de communication digitale et support commercial',
    contractAndPlace: 'CDD · Nathan Diffusion',
    description:
      "COMMUNICATION DIGITALE ET DÉVELOPPEMENT WEB\n• Intégration de newsletters en HTML et CSS\n\nÉQUIPE DE VENTE\n• Réalisation des outils d'aide à la vente pour les représentants (définition des objectifs, promotions, campagnes, élaboration d'outils de réassort, rédaction des lettres hebdomadaires)\n• Suivi des objectifs (élaboration et mise à jour des outils de pilotage pour transmission à la Direction Commerciale, bilan et analyse des promotions et campagnes)\n\nÉVÉNEMENTS\n• Organisation et gestion des animations T'Choupi (librairies, Cultura, Espaces Culturels Leclerc)",
  },
  {
    period: 'Nov. 2019 → déc. 2020',
    company: 'Éditions Leduc',
    title: 'Responsable coordination commerciale et marketing',
    contractAndPlace: 'CDI · Région de Paris',
    description:
      "Chef de projet pour la création et diffusion d'un catalogue éditorial de 400 pages destiné aux libraires France et international.\n\nPILOTAGE STRATÉGIQUE\n• Mise en place des opérations commerciales en collaboration avec le PDG et les Directeurs Commerciaux\n\nRESPONSABLE DU RESPECT DES ÉCHÉANCES\n• Coordination interservices : travailler en collaboration avec les différents départements pour s'assurer que toutes les informations et éléments requis sont préparés et envoyés aux distributeurs dans les délais impartis\n• Suivre le calendrier des échéances et mettre en place des rappels pour garantir le respect des délais\n\nPRÉPARATION DES RÉUNIONS DE REPRÉSENTANTS\n• Élaboration des bons de commande : créer et suivre les bons de commande pour les produits à présenter lors des réunions\n• S'assurer que les informations sont précises et à jour\n• Gestion du matériel commercial : préparer et organiser le matériel promotionnel nécessaire pour les réunions, y compris les plaquettes, les PLV et autres supports\n• Vérifier que tout le matériel est disponible et en bon état avant les réunions\n\nMANAGEMENT\n• Gestion du chargé de référencement web et de l'affiliation FNAC : superviser et encadrer le chargé de référencement web pour optimiser la visibilité en ligne des produits\n• Évaluer les performances des campagnes d'affiliation FNAC et proposer des améliorations\n\nÉCHANGES AVEC LES PRESTATAIRES\n• Collaboration avec les graphistes : entretenir des échanges réguliers pour discuter de la création de supports de communication tels que les bons de commande, la PLV et les catalogues\n• S'assurer que les créations graphiques répondent aux besoins de l'entreprise et respectent l'identité visuelle de la marque\n• Participer aux réunions de suivi pour discuter des avancements et des ajustements nécessaires",
  },
  {
    period: 'Avr. → nov. 2019',
    company: 'Pause professionnelle',
    title: 'Réalisation de projet personnel',
    contractAndPlace: 'Morsang-sur-Orge',
    description:
      "Formation à l'entrepreneuriat (Activ'Créa) et apprentissage du développement web.",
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
    contractAndPlace: 'CDD · Paris et périphérie',
    description:
      "Livre : BD et manga (Dargaud, Le Lombard, Dupuis, Urban Comics, Blake et Mortimer, Kana, etc.)\n\nGESTION D'UN PORTEFEUILLE CLIENTS HORS LIVRE\n• Musées, concessionnaires, sites internet, boutiques, escape games, châteaux, parcs d'attractions, aquariums, apiculteurs (environ 400 clients)\n• Développement du chiffre d'affaires via la mise en œuvre de plans d'actions\n• Promotion des nouveautés par mailing/emailing pour certains clients\n• Présentation des nouveautés et des enjeux de fin d'année au groupe Arteum\n• Prospection (téléphone, mail, réseaux sociaux)\n• Relations quotidiennes avec les éditeurs (dédicaces, expositions, salons)\n• Gestion des ouvertures de comptes\n• Négociation des remises\n• Établissement des devis\n• Saisie des commandes et suivi des livraisons\n• Réservation et suivi des stocks pour les expositions, salons\n\nPRODUITS DE DIVERSIFICATION (ACCESSOIRES, JOUETS)\n• Communication en anglais avec le fournisseur allemand\n• Gestion des réservations de stock\n• Planification des livraisons\n• Suivi des reliquats\n• Vérification des prix\n• Gestion des litiges de prix\n\nSHOWROOM CARREFOUR BELGIQUE ET COMMANDE FNAC BELGIQUE (EN ANGLAIS)\n• Négociation des achats pour obtenir les meilleurs prix tout en garantissant la qualité\n• Recherche de produits alternatifs pour maintenir des prix compétitifs\n• Envoi d'échantillons en Belgique (suivi des livraisons)\n• Transmission et suivi des commandes\n\nCATALOGUE SAISONNIER\n• Préparation et envoi des échantillons et catalogues aux représentants\n• Transmission des commandes aux fournisseurs\n• Préparation des éléments pour la création du catalogue de fin d'année (visuels, descriptifs)\n• Envoi du chiffre d'affaires aux représentants (TCD)\n• Suivi des livraisons et gestion des réclamations",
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
    contractAndPlace: 'Stage · CDD · Paris',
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
    contractAndPlace: 'Ivry-sur-Seine',
    description:
      "• Accueil des libraires et des coursiers au comptoir de vente\n• Transmission d'informations sur les ouvrages (reports de parution, départ d'un éditeur, prix, auteur, etc.)\n• Préparation, saisie, facturation et encaissement des commandes\n• Gestion des stocks\n• Réalisation d'inventaires",
  },
  {
    period: 'Juin 2007 → févr. 2010',
    company: 'Dilisco',
    title: 'Chargée Relations Éditeurs',
    contractAndPlace: 'Ivry-sur-Seine',
    description:
      '• Réception des matrices par éditeur et création des nouveautés (AS400)\n• Mise à jour des titres (prix, date de parution, changement de titre, etc.)\n• Saisie des commandes et suivi des livraisons',
  },
  {
    period: 'Mars 2006 → avr. 2007',
    company: 'Mobilier de France',
    title: 'Assistante Achat',
    contractAndPlace: 'CDD · Créteil',
    description:
      '• Création des produits et changement de prix dans le logiciel interne\n• Préparation des réunions (fiches de présentation des produits, statistiques, etc.)\n• Mise à jour des documentations\n• Relations avec les fournisseurs (demandes de chiffres, dimensions, prix, descriptifs, etc.)\n• Travaux divers pour mon responsable (graphique, publipostages, tableaux croisés dynamiques)',
  },
  {
    period: 'Janv. 2002 → déc. 2005',
    company: 'Laboratoire G GAM',
    title: 'Attachée Service Clients',
    contractAndPlace: 'CDI · Créteil',
    description:
      'Vente de médicaments génériques aux pharmaciens.\n\n• Maîtrise du traitement des litiges reçus par téléphone ou par fax\n• Inscription des clients sur notre intranet\n• Saisie des commandes et suivi des livraisons\n• Organisation des déplacements, réunions et séminaires (15 délégués pharmaceutiques)\n• Gestion de certains dossiers délégués par mon responsable, tels que des documents comptables et la régularisation des avoirs non payés\n• Gestion des avoirs sur commandes (relance des clients, confirmation de paiement)\n• Réservation des taxis, hôtels et salles de réunion',
  },
]
