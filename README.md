# Interface résident

Prototype de hackathon pour une tablette de chambre en EHPAD. Le nom du projet reste à définir ; **« Ma chambre » est uniquement l’intitulé de l’écran**.

Le dépôt était vide au démarrage. Cette première version se concentre sur le résident : Next.js App Router, TypeScript strict, Tailwind CSS et icônes Lucide. Elle utilise des données fictives et des équipements entièrement simulés.

## Démarrer

Prérequis : Node.js 22 ou 24 LTS et npm.

```bash
npm ci
npm run dev
```

Ouvrir <http://127.0.0.1:3000>. Le mode développement ne pose pas de service worker pour éviter un cache périmé pendant les modifications.

Pour essayer la version de production et son fonctionnement hors ligne :

```bash
npm run build
npm start
```

Charger l’application une première fois en ligne. Une fois le cache installé, elle reste utilisable après déconnexion, y compris au rechargement. « Mon confort » indique lorsque le mode hors ligne est prêt. L’installation PWA est proposée par les navigateurs compatibles ; elle nécessite HTTPS, sauf sur localhost. Sur tablette distante, privilégier un hébergement HTTPS plutôt que l’adresse locale d’un ordinateur.

Webpack est utilisé pour le développement et la compilation : il évite les connexions locales entre processus de Turbopack, bloquées dans l’environnement de création. Le résultat reste une application Next.js standard, exportée dans `out/`.

## Ce qui fonctionne

- Lumière : allumage, extinction et luminosité par pas de 20 %.
- Télévision : alimentation, six chaînes, volume, mode muet.
- Volets : déplacement progressif, arrêt et position affichée.
- Température : température ambiante fictive, consigne entre 18 et 26 °C.
- Appel soignant : demande et annulation simulées, accessibles depuis l’accueil et les fenêtres de service.
- Proches : contacts fictifs, appels audio/vidéo simulés, album illustré et message lu par la synthèse vocale du navigateur.
- Repas : trois journées de menus, sélection d’un plat.
- Activités : programme sur trois jours, inscriptions et rappel sur l’accueil.
- Lit : dossier, jambes et positions prédéfinies, exclusivement simulés.
- Voix : phrases explicites autorisées, reconnaissance facultative selon le navigateur et alternative tactile pour chaque commande.
- Accessibilité : textes agrandis, contraste renforcé, signal sonore, réduction des animations, masquage de services secondaires et sauvegarde des préférences.

Le profil « Jeanne, chambre 204 », les contacts, les menus et le programme sont fictifs. L’album emploie des illustrations locales, sans véritables photos de famille. La température ambiante est une mesure de démonstration fixe : seule la consigne est réglable.

## Organisation

```text
src/app/                  Pages, styles et manifeste PWA
src/components/           Commandes, services, dialogues et accessibilité
src/lib/room.ts           État, commandes validées et limites des équipements
src/lib/equipment.ts      Contrat de l’adaptateur et simulateur local
src/lib/preferences.ts    Préférences locales validées et versionnées
src/lib/use-room.ts       Orchestration de l’état, erreurs et retours visuels
src/lib/voice.ts          Liste blanche des phrases vocales
src/lib/demo-data.ts      Données fictives
public/                   Icônes et illustrations locales
scripts/build-offline.mjs Génération du cache de production
tests/                    Tests métier et parcours navigateur
docs/                     Architecture, limites et scénario de démonstration
```

Les composants émettent des commandes typées. L’adaptateur les valide ; la logique métier applique les limites sans modifier l’état précédent. Une API ou une passerelle MQTT pourra remplacer le simulateur. La connexion réelle devra attendre l’accusé de réception du matériel, gérer les erreurs et séparer les droits des différentes interfaces.

## Vérifier

```bash
npm test
npm run typecheck
npm run build
npm run test:e2e
```

Les tests navigateur utilisent Microsoft Edge installé sur Windows. Pour utiliser Chromium sur Linux/macOS, lancer `npx playwright install chromium` puis `CI=1 npm run test:e2e`. La variable `PLAYWRIGHT_CHANNEL` permet de choisir un navigateur déjà installé. La CI utilise Chrome fourni par l’image GitHub Ubuntu 24.04 pour éviter un téléchargement supplémentaire. Le serveur de production est démarré automatiquement par Playwright, après compilation.

Les parcours vérifient les commandes, les dialogues, l’appel simulé, la persistance, le mode hors ligne, l’affichage tablette/téléphone et des règles WCAG avec axe. Ces vérifications automatiques ne remplacent pas des essais avec des résidents et des professionnels.

## Déploiement éventuel sur Vercel

Importer ce dépôt comme projet Next.js, conserver `npm run build` comme commande de compilation et utiliser `out` comme répertoire de sortie. Aucun secret ni aucune variable d’environnement n’est nécessaire pour le prototype. `vercel.json` fournit des en-têtes de sécurité et empêche le cache HTTP durable du service worker. Aucun déploiement Vercel n’est déclenché par le code ou les workflows de ce dépôt.

## Périmètre et limites

Ce prototype ne contacte aucun soignant, proche ou service réel et ne pilote aucun matériel. Il ne constitue pas un dispositif médical opérationnel. L’appel et le lit doivent disposer de moyens physiques indépendants avant toute utilisation réelle. Les autres interfaces, l’IA, la RPA, la VR et la budgétisation ne font pas partie de cette version.

Seules les préférences non sensibles sont sauvegardées dans `localStorage`. Les commandes, inscriptions et choix de repas restent en mémoire et sont réinitialisés au rechargement. Les ressources statiques sont conservées dans le cache PWA. Aucun serveur de données, compte utilisateur, outil d’analyse ni secret n’est intégré. La reconnaissance vocale est facultative ; son traitement peut dépendre d’un service externe du navigateur. Voir [les choix de sécurité](docs/architecture.md).
