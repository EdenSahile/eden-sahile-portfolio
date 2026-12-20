# Périmètre de travail : ce repo et rien d'autre

**Le seul endroit où il est permis d'écrire de sa propre initiative, c'est l'arborescence du dépôt du portfolio.** Tout le reste est fermé par défaut : les autres dépôts, le dossier parent, `~/.claude`, et n'importe quel autre dossier du système.

« Écrire » couvre tout : créer, modifier ou supprimer un fichier (code, config, tests, docs, `.claude/`), mais aussi lancer une commande qui écrit dedans (`git` qui change l'état, `pnpm install`, un script, un formateur, un codemod). Et l'interdiction porte sur **l'emplacement du fichier**, pas sur la façon d'y arriver : un chemin absolu, un `cd` ou un lien symbolique ne la contournent pas.

## Ce qui ouvre la porte

Une **demande explicite de l'utilisatrice** d'écrire à cet endroit-là. Elle demande de corriger un fichier de config ailleurs : on le fait, sans redemander.

Sinon, on demande l'autorisation avant d'écrire. La ligne de partage tient en une question : **est-ce l'utilisatrice qui a demandé cette écriture-là, ou est-ce moi qui l'ai jugée utile ?**

## Le cas des secrets

`.env.local` n'est jamais commité, et son contenu n'est jamais recopié dans un autre fichier, un commentaire, un message de commit ou le corps d'une PR. L'adresse de destination du formulaire et la clé du service d'envoi vivent là, et nulle part ailleurs.

## Toujours libre

- **Lire** en dehors du repo (`Read`, `Grep`, `Glob`, `git log`, `git diff`…) pour comprendre un contexte.
- Écrire dans le dossier scratchpad fourni par la session, pour les fichiers temporaires.
