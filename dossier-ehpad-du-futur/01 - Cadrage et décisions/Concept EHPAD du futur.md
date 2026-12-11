# La Maison qui s'adapte · Concept pour l'EHPAD du futur du CHMY

> **Remplacé le 11 décembre 2026** par [L'EHPAD de nos parents](<Proposition EHPAD de nos parents.md>). Ce document est conservé pour l'historique.

Réponse au [sujet EPITECH](<../04 - Sources originales/Énoncé EPITECH.md>) : « un EHPAD du futur avec IA, RPA, domotique et réalité virtuelle », avec l'ergonomie des résidents et des professionnels et la cybersécurité. Décembre 2026, proposition à discuter. Le nom, les scénarios et les cibles chiffrées sont des **hypothèses de travail**.

## 1. L'idée

**Un lieu où l'on habite, qui s'adapte à la personne, et où la technologie rend du temps aux humains.**

Cinq règles tiennent tout le reste :

1. **Le résident décide.** Chaque service numérique peut être refusé, sans perdre l'accès au service rendu.
2. **Tout continue en panne.** Appel malade, lumière, volets et portes fonctionnent sans Internet, sans IA et sans application.
3. **L'IA propose, un humain valide.** Aucun diagnostic, aucune prescription, aucune décision automatique sur une personne.
4. **Le bâtiment dure, le matériel se remplace.** Équipements standards, données exportables, pas de fournisseur unique.
5. **On essaie avant d'acheter.** Chaque brique passe par une chambre témoin et un essai mesuré.

**Pour qui ?** À l'ouverture, les résidents d'alors. À partir de 2061, la génération qui a 40 à 50 ans aujourd'hui.

## 2. Une journée dans la Maison

Personnages fictifs : Martine, résidente, malvoyante ; Karim, aide-soignant ; Sophie, cadre de santé ; Léa, fille de Martine.

| Heure | Ce qui se passe | Brique |
|---|---|---|
| 02 h 40 | Martine se lève. Un chemin lumineux doux s'allume jusqu'à la salle d'eau. Personne n'est réveillé pour rien. | Domotique |
| 06 h 45 | Karim prend son poste. Il lit une synthèse de la nuit, avec un lien vers chaque note d'origine. | IA |
| 07 h 30 | Les volets de Martine s'ouvrent à l'heure qu'elle a choisie, pas à celle du service. | Domotique |
| 09 h 00 | Karim dicte sa transmission en sortant de la chambre, la relit et la valide. | IA |
| 10 h 00 | Une absence tombe. Le logiciel propose à Sophie des remplaçants possibles ; Sophie choisit. | RPA, IA |
| 11 h 00 | La commande de linge et de protections part à partir des stocks réels. | RPA |
| 14 h 30 | Atelier volontaire : balade filmée au bord de l'Allier, au casque ou sur grand écran. | Réalité virtuelle |
| 16 h 30 | Léa appelle. Martine voit un signal, entend le nom, accepte ou rappelle plus tard. | Interface |
| 22 h 00 | Mode nuit. La caméra de visio est fermée par son volet ; les capteurs actifs sont ceux auxquels Martine a consenti. | Domotique, droits |

## 3. L'ergonomie

### Pour les résidents

- **Trois façons d'agir pour chaque geste :** commande physique, voix déclenchée par un bouton, écran.
- **Quatre choix à l'accueil :** « Appeler », « Aujourd'hui », « Photos », « Regarder ».
- **Réglages par personne :** taille des textes, contraste, sous-titres, aide auditive, débit de la voix.
- **Repères sans écran :** couleurs et objets à la porte, programme imprimé, téléphone ordinaire.
- **Profil qui suit la personne** d'une chambre à l'autre, qu'elle peut effacer.

### Pour les professionnels

- **Une seule application mobile**, reliée au dossier de l'usager, avec une seule connexion par badge.
- **Aucune double saisie.** Un outil qui en ajoute une est refusé.
- **Une alerte, un responsable.** Pas de notification envoyée à tous, et une escalade si personne ne répond.
- **Chambre pensée pour le corps :** rail de transfert, place pour deux soignants, matériel rangé près.
- **Essais avec les équipes de nuit**, pas seulement de jour.

## 4. La domotique

| Fonction | Comportement | En cas de panne |
|---|---|---|
| Éclairage | Rythme jour/nuit, chemin nocturne | Interrupteurs câblés |
| Volets | Horaires choisis par le résident | Commande murale |
| Température et air | Consigne individuelle, alerte canicule et CO₂ | Réglage local |
| Portes et circulation | Repères, accès par badge ; aucune restriction de sortie automatisée | Ouverture manuelle, règles de sécurité incendie |
| Maintenance | Panne détectée, ticket créé | Signalement par téléphone |
| Énergie | Réglage selon l'occupation | Programme local |

**Architecture :** un automatisme local au bâtiment, puis une supervision par-dessus. Standards ouverts à évaluer : KNX, DALI, BACnet, Matter. La supervision peut tomber sans éteindre une seule lampe.

**Incidents et chutes :** capteurs sans image (acoustique, ondes, lit ou sol), choisis après essai comparatif. Pas de vidéosurveillance des chambres. Consentement, finalité et analyse d'impact (AIPD) avant tout essai.

## 5. L'intelligence artificielle

| Usage | Ce qu'elle fait | Qui valide | Mesure |
|---|---|---|---|
| Dictée des transmissions | Produit un brouillon | Le professionnel | Temps net, erreurs, omissions |
| Synthèse de nuit | Résume, avec les sources | L'infirmière | Éléments critiques oubliés |
| Assistant en chambre | Allume, appelle, lit le programme | Le résident | Commandes réussies |
| Alertes | Signale un événement probable | L'équipe, sur place | Fausses alertes, délai |
| Plannings | Propose des remplacements équitables | La cadre | Couverture, équité des nuits |
| Questions des proches | Répond sur la vie pratique | Renvoi vers un humain au besoin | Demandes résolues |

**Où tourne l'IA ?** Deux voies à comparer sur les mêmes tâches : une solution sous maîtrise du CHMY ou hébergée en France, et un tenant Microsoft 365 Copilot. Dans les deux cas, vérifier au contrat l'hébergement de données de santé (HDS).

**Interdits :** diagnostiquer, prescrire, trier les urgences seule, noter un agent, imiter la voix d'un proche.

## 6. La RPA : automatiser les tâches répétitives

La RPA enchaîne des étapes à règles fixes entre logiciels. Elle ne décide rien. **La liste ci-dessous reste à confirmer par une observation au CHMY.**

| Processus candidat | Automatisation | Contrôle humain |
|---|---|---|
| Dossier d'admission | Vérifier les pièces, relancer, préparer l'entrée | Commission d'admission |
| Arrivée d'un résident | Créer chambre, repas, droits et profil en une fois | Agent d'accueil |
| Hospitalisation ou absence | Prévenir repas, linge, pharmacie ; tracer pour la facture | Infirmière, facturation |
| Départ | Fermer les accès, effacer les appareils prêtés | Référent |
| Linge et consommables | Préparer la commande selon le stock | Responsable logistique |
| Pannes | Créer le ticket, suivre, relancer | Technicien |
| Absence d'un agent | Contacter les volontaires, mettre à jour le planning | Cadre |
| Facturation mensuelle | Rapprocher journées, absences et factures | DAF |
| Indicateurs | Alimenter le tableau de bord | Direction |

**Méthode de gain :** minutes évitées × nombre de cas par an, moins le temps de contrôle et de maintenance. Exemple fictif : 10 minutes sur 600 cas par an font 100 heures, avant déduction. Un gain de temps n'est pas une économie tant qu'aucune dépense ne baisse.

**Ordre conseillé :** simplifier le processus, utiliser l'interface native des logiciels, et ne garder la RPA que là où il n'y en a pas.

## 7. La réalité virtuelle

| Public | Usage | Intérêt attendu |
|---|---|---|
| Avant le chantier | Visiter la future chambre et y rejouer un transfert avec les soignants | Corriger les plans avant de construire |
| Futur résident et proches | Découvrir les lieux avant l'entrée | Préparer l'arrivée |
| Résident volontaire | Voyages, lieux de sa vie, concerts, nature | Plaisir, conversation |
| Activité physique | Parcours à vélo adapté sur grand écran ou casque | Envie de bouger |
| Professionnels | S'entraîner aux gestes et aux situations difficiles ; vivre une basse vision simulée | Formation |

**Règles :** volontaire, séances courtes accompagnées, arrêt à tout moment, avis médical sur les contre-indications, casque désinfecté, et toujours une version sur grand écran.

**Limite des preuves :** un essai sur 56 personnes n'a pas montré que la VR faisait mieux qu'une stimulation de groupe sans numérique ([Giroux et al., 2026](https://formative.jmir.org/2026/1/e95542)). Elle se propose comme un loisir et un outil de conception, pas comme un soin.

## 8. La cybersécurité

### Ce qu'on protège

Les données de santé, l'appel malade, les commandes du bâtiment, les accès, la vie privée en chambre et la continuité des soins.

### Menaces et réponses

| Menace | Protection | Repli |
|---|---|---|
| Rançongiciel | Sauvegardes isolées et restaurées en test, mises à jour, droits limités | Dossier de liaison d'urgence consultable hors ligne, procédure papier |
| Hameçonnage d'un agent | Double facteur par badge ou clé, formation courte et régulière | Compte coupé en quelques minutes |
| Capteur ou objet piraté | Réseau séparé, inventaire, mots de passe d'usine changés | Isoler l'appareil, ronde renforcée |
| Accès d'un prestataire détourné | Accès nominatif, temporaire, journalisé | Coupure de l'accès distant |
| Écoute en chambre | Micro sur bouton, voyant, pas d'enregistrement par défaut | Coupure physique |
| Tablette perdue | Chiffrement, effacement à distance, session individuelle | Appareil de remplacement |
| Compte d'un proche usurpé | Double facteur, droits limités, retrait par le résident | Contact par téléphone |
| Fuite par une IA | Pas de données de santé dans un service non validé, journaux | Désactivation de la fonction |
| Panne de réseau ou de courant | Alimentation de secours, automatismes locaux | Modes manuels testés |

### Cinq zones réseau

Soins · bâtiment · résidents et proches · prestataires · invités. Seuls les échanges nécessaires passent d'une zone à l'autre.

### Gouvernance

- Responsables : RSSI, DPO, DSI, direction des soins.
- Analyse d'impact avant tout traitement de données sensibles.
- Exercice de crise deux fois par an, de jour puis de nuit.
- Cibles de reprise fixées par service : d'abord l'appel et le dossier de soins, ensuite le confort, enfin les loisirs.
- Cadres à vérifier à la date du projet : RGPD, HDS, PGSSI-S, NIS 2, règlement européen sur l'IA.

## 9. Les autres facettes

| Facette | Proposition |
|---|---|
| Habitat | Petites maisonnées à essayer, comme aux Magnolias ; chambres adaptables |
| Vie sociale | Tiers-lieu ouvert sur la ville, rencontres entre générations, activités sans écran |
| Repas | Choix du menu, textures et allergies suivies, moins de gaspillage |
| Proches et domicile | Rendez-vous, accès choisi par le résident, lien avec le CRT Nord Allier |
| Travail | Plannings stables, tutorat, temps de relève protégé |
| Environnement | Confort d'été, énergie pilotée, matériel réparable |

Plusieurs [autres sujets CHMY](<../04 - Sources originales/Énoncé EPITECH.md>) peuvent servir de briques : STOCMY pour les stocks, OPTIMY pour les plannings, le compagnon du cadre de santé et Hospitallia pour se repérer.

## 10. Feuille de route

| Période | Livrable |
|---|---|
| Projet EPITECH | Maquette avec données fictives (ci-dessous) |
| 2027–2028 | Observation du travail réel, essais sur deux unités |
| Avant le programme architectural | Chambre témoin, visite en VR, trois organisations simulées |
| Avant les achats | Devis comparables, tests de panne et de changement de fournisseur |
| Ouverture | Exercices en conditions réelles |
| Tous les 3 à 5 ans | Revoir les usages et renouveler le matériel |

**Maquette proposée :**

1. Une interface de chambre : appeler, régler la lumière, consulter la journée.
2. Un tableau de bord soignant : alertes avec responsable, synthèse de nuit.
3. Un flux RPA : l'arrivée d'un résident.
4. Une courte visite en VR d'une chambre type.
5. Une démonstration de panne : couper le réseau et montrer ce qui continue.

## 11. Budget et réussite

**Budget :** pour 100 places, la simulation du [dossier de conception](<EHPAD génération 40 à 50 ans.md>) donne **555 k€ à 1,57 M€** actualisés sur 10 ans, selon le niveau d'équipement. Ce sont des hypothèses sans devis, hors construction. Elles ne chiffrent pas ce concept ligne à ligne : la VR, la RPA et la cybersécurité restent à chiffrer précisément.

**Cibles à valider avec le CHMY :**

- 80 % des gestes prioritaires réussis, seul ou avec l'aide choisie.
- Temps net gagné par les équipes, correction comprise.
- Aucune alerte critique perdue pendant les essais.
- Aucun accès non autorisé aux données.
- Satisfaction sur l'accès Internet nettement au-dessus des 13 % relevés en 2024.

## 12. Ce qui reste inconnu

Capacité, site et calendrier du futur EHPAD ; logiciels et réseau en place ; temps réel passé sur chaque tâche ; budget. Les décisions ouvertes sont dans le [registre des arbitrages](<Registre des arbitrages EHPAD 2040.md>).
