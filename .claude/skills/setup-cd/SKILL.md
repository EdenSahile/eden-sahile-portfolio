---
name: setup-cd
description: Met en place le déploiement continu du portfolio sur Vercel, jusqu'à un site en ligne qui s'affiche et dont le formulaire de contact envoie réellement. Utiliser quand l'utilisateur dit "setup-cd", "branche Vercel", "mets en place le déploiement", "déploiement continu".
---

## Entrée

- Le **repo du portfolio** sur GitHub, avec sa CI déjà verte (cf. `setup-ci`).
- Le fichier **`.env.example`**, qui nomme les variables attendues.

## Sortie

- L'**URL publique du site**, déployé chez Vercel.
- Chaque merge vers `main` déclenche un nouveau déploiement automatique.
- Le **formulaire de contact fonctionne en ligne**, vérifié par un envoi réel.

---

## Accompagner l'utilisatrice jusqu'au bout

Vercel ne s'automatise pas entièrement en ligne de commande : l'import du repo et la saisie des variables se font dans le dashboard. Le skill guide, il ne fait pas semblant de faire.

1. **Au démarrage, une tâche par étape** avec `TaskCreate`. Chaque tâche passe en `in_progress` quand on l'attaque, et en `completed` seulement après vérification.
2. **Une étape à la fois** : annoncer l'étape, ce qu'elle sert à obtenir, et ce que l'utilisatrice doit faire.
3. **Chaque étape manuelle se termine par une question** (« C'est fait ? ») : ne pas passer à la suite sans réponse.
4. **Vérifier soi-même quand c'est possible.** Ne pas se contenter du « oui » : après la saisie des variables, vérifier que le déploiement repart et que le site répond.
5. **Ne rendre la main qu'à la fin**, quand l'envoi de test est arrivé.

## Comment

### 0. Faire valider les valeurs, avant d'écrire

Pour chaque valeur nécessaire, poser en une question : ce dont on a besoin et à quoi ça sert, la valeur trouvée et où, puis « Je l'utilise ? ». Ne jamais inventer une valeur en silence.

Les valeurs en jeu : le **nom du projet Vercel**, la **branche de production** (`main`), et les **variables d'environnement** nommées dans `.env.example`.

### 1. Brancher le projet Vercel

Import du repo depuis le dashboard Vercel. **Next.js est détecté automatiquement** : ne pas toucher au preset ni au dossier de sortie. Définir la **Production Branch** sur `main`. Les autres branches sortiront en preview, ce qui est le comportement voulu.

**La commande de build se pose dans un `vercel.json` à la racine, jamais dans le dashboard** :

```json
{
  "buildCommand": "pnpm check:publication && pnpm build"
}
```

Ce fichier a priorité sur la case du dashboard, qui reste vide.

**Pourquoi dans le dépôt et pas dans le formulaire.** `check:publication` est le verrou de publication : il refuse de livrer un site dont le contenu n'est pas fini. C'est une sécurité, et une sécurité ne vit pas dans un champ de formulaire. Dans le dashboard, elle se modifie sans laisser de trace, elle ne se relit pas en PR, et elle disparaît le jour où le projet Vercel est recréé. Dans `vercel.json`, elle est versionnée et reproductible.

### 2. Les variables d'environnement

C'est le seul point délicat, et il porte sur la confidentialité, pas sur la configuration.

`.env.example` fait foi. Il en nomme 3 :

- **`BREVO_API_KEY`** : la clé API de Brevo, le service d'envoi. Onglet SMTP & API du tableau de bord Brevo.
- **`CONTACT_EMAIL`** : l'adresse de destination du formulaire.
- **`CONTACT_SENDER_EMAIL`** : l'expéditeur, qui doit être un expéditeur vérifié dans Brevo. Brevo refuse l'envoi si cette adresse n'est pas validée chez lui.

**Aucune de ces 3 variables ne doit être préfixée `NEXT_PUBLIC_`.** En Next.js, ce préfixe est exactement ce qui fait entrer une variable dans le code envoyé au navigateur. Une adresse ou une clé qui porte ce préfixe est publique, lisible par n'importe qui et moissonnable par les robots.

**Contrairement à la commande de build, ces 3 variables restent dans le dashboard** : ce sont des secrets, et un secret ne se commite pas.

Les poser dans Vercel pour **Production et Preview**. Vérifier ensuite qu'elles ne sont lues que depuis `src/app/api/contact/route.ts`.

### 3. Vérifier, par un envoi réel

Ouvrir l'URL déployée et **envoyer un vrai message par le formulaire**, puis confirmer qu'il est arrivé dans la boîte. Ce n'est pas la même chose que « la page s'affiche » : une variable absente ou mal nommée donne un site parfaitement normal dont le formulaire échoue en silence. C'est l'échec le plus fréquent.

Vérifier aussi, dans le code livré au navigateur, qu'aucune adresse email n'apparaît : `grep -rhoE '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}' .next/static/ | sort -u` ne doit renvoyer que le placeholder `camille.dupont@exemple.fr` du champ email, et rien d'autre.

**Ne pas chercher « edensahile »** : le slug du profil LinkedIn est affiché volontairement sur l'accueil et entre donc dans le bundle par `src/data/home.ts`. Ce contrôle-là crierait au loup à chaque passage. C'est une **adresse email** qu'on traque, pas un nom.

### 4. Le domaine, si besoin

Un domaine personnalisé se branche dans le dashboard, onglet Domains. Hors périmètre tant que l'URL `*.vercel.app` suffit.

## Hors périmètre

- La CI elle-même, qui est le sujet de `setup-ci`.
- La protection de branche, posée en fin de `setup-ci`.
