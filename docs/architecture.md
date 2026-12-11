# Architecture et décisions

## État initial et périmètre

Le dépôt GitHub était vide : pas de code, de dépendances, de consignes de dépôt ni de convention à préserver. Le prototype suit la stack proposée et se limite à l’interface résident. Aucun nom de marque n’est introduit.

## Application statique et locale

Next.js exporte l’application dans `out/`. L’interface ne dépend d’aucune API externe pour les commandes, les menus ou les activités. Les ressources graphiques sont locales et la police provient du système. Un service worker versionné par le contenu précharge les ressources de production et fournit l’accueil en cas d’échec réseau. Il ne traite que les requêtes GET de même origine ; les caches qu’il supprime portent exclusivement le préfixe de cette application.

Le premier chargement doit réussir avec une connexion. Un stockage refusé, effacé ou évincé par le navigateur rendra un prochain chargement hors ligne indisponible. L’interface déjà chargée et ses commandes simulées continuent à fonctionner en mémoire. Le mode développement n’installe pas le service worker. La reconnaissance vocale peut nécessiter Internet ; ses alternatives tactiles restent disponibles.

## Commandes et simulateur

`room.ts` définit l’état, les commandes discriminées, la validation des entrées et les bornes. `applyCommand` est une fonction pure. Les valeurs non finies, types inconnus et positions non autorisées sont refusés. Les consignes de température et les angles du lit sont bornés. Une carte d’indisponibilité permet de rejeter les commandes d’un équipement en panne et d’afficher son état.

`EquipmentAdapter` est le point d’extension matériel. Le simulateur retourne explicitement une commande acceptée en simulation ; l’interface indique ce mode en permanence. `useRoom` applique les commandes acceptées à la dernière version de l’état et affiche les erreurs. Les volets évoluent par pas de 5 % et peuvent s’arrêter ou changer de direction.

Pour du matériel réel, le contrat devra évoluer vers un état observé et des accusés de réception horodatés. Il faudra empêcher les commandes concurrentes incohérentes, vérifier les droits et gérer timeouts, pertes de connexion et états périmés. Ne pas réutiliser la confirmation locale du simulateur comme confirmation matérielle. Les limites actuelles sont des paramètres de démonstration, à valider avec l’établissement.

## Ergonomie

L’accueil expose les quatre équipements et les cinq services secondaires, sans menu de navigation caché. Les formats paysage de référence sont 1280 × 800 et 1024 × 768, à taille de texte standard. Sur petit écran, en mode texte agrandi ou avec le zoom du navigateur, le défilement est autorisé pour conserver des cibles et textes lisibles.

Les boutons ont des libellés, les états sont textuels et les commandes principales se manipulent sans curseur ni geste complexe. Les fenêtres utilisent l’élément HTML `dialog`, avec focus contenu, touche Échap et retour au déclencheur. Le pied de chaque dialogue conserve un appel soignant simulé accessible. L’agrandissement du navigateur reste autorisé. Le mode de mouvement réduit respecte aussi la préférence du système.

Les mesures automatisées d’accessibilité couvrent des critères vérifiables par axe. Le prototype ne revendique pas de conformité globale RGAA/WCAG. Des essais sur les tablettes et avec les personnes visées restent nécessaires.

## Données et sécurité

Toutes les identités et informations sont fictives. `localStorage` contient uniquement les préférences validées : taille, contraste, son, mouvement et services visibles. Un stockage malformé ramène à des valeurs sûres ; une sauvegarde refusée n’empêche pas l’usage de la session.

Les appels familiaux n’activent ni caméra ni microphone. Le microphone ne s’active que via le bouton explicite de reconnaissance vocale ; le navigateur peut transmettre l’audio à son fournisseur. L’application n’enregistre pas de flux audio. Le message familial utilise la synthèse vocale du navigateur, avec texte de substitution.

Aucun formulaire libre n’est interprété comme du HTML. Les phrases vocales sont mises en correspondance exacte avec une liste autorisée : une négation ou une phrase inconnue ne déclenche pas d’action. Aucun secret, compte ou donnée médicale n’est nécessaire.

Le serveur local et la configuration Vercel émettent `nosniff`, une interdiction d’intégration en iframe, une politique de référent et une politique de permissions caméra/microphone/géolocalisation. Il n’y a pas de CSP stricte dans ce prototype : une future intégration devra prendre en compte les scripts d’hydratation Next.js, définir la politique et la tester avant activation.

Un futur déploiement réel exige une analyse dédiée : authentification de la tablette et des utilisateurs, autorisations, séparation des réseaux et des services médicaux/domotiques, chiffrement, journalisation appropriée, validation des données et équipements, mises à jour et continuité de service. Les exigences de protection des données et d’hébergement devront être évaluées dans ce contexte avec les responsables compétents.

## Évolutions

Les futures interfaces peuvent partager les types métier et l’adaptateur sans partager les droits ni toutes les données du résident. Aucune structure vide pour ces interfaces n’est ajoutée au MVP. Leur introduction doit suivre les besoins confirmés, et non une généralisation préalable.
