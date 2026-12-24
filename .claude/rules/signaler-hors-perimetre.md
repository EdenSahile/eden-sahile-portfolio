# Signaler ce qu'on remarque hors du périmètre

Un défaut remarqué en travaillant sur autre chose se signale **dans la réponse en cours**, sans être corrigé.

- **Le signaler** : dire où il est (page, largeur d'écran, fichier et ligne si on les connaît), ce qu'on voit, et s'il existe déjà en production ou si le travail en cours l'introduit. Si on ne le sait pas, le dire.
- **Ne pas le corriger** : l'utilisatrice décide s'il entre dans la PR en cours, dans une autre, ou en dette.

La règle vaut pour tout ce qui passe sous les yeux : une capture d'écran, un relevé, un fichier ouvert pour une autre raison. **Relire une capture entière**, pas seulement la zone qu'on venait vérifier.

## Pourquoi

Le 24/12/2026, pendant l'animation du hero, une capture à 1024 px montrait un vide sous les vignettes de l'accueil. Elle avait été prise pour contrôler la barre de navigation, et le vide n'a pas été signalé. C'est l'utilisatrice qui a trouvé le défaut, en ouvrant le site sur mobile, où il laissait 207 px vides sous chaque image. Corrigé le même jour.
