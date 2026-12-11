# EHPAD 360 · Quatre EHPAD, une régulation

**Proposition finale** pour le [sujet EPITECH](<../04 - Sources originales/Énoncé EPITECH.md>), 11 décembre 2026. Remplace le [concept « La Maison qui s'adapte »](<Concept EHPAD du futur.md>).

Le nom *EHPAD 360* reprend celui de la plateforme du module de salle immersive. Les chiffres sourcés viennent du dossier ou de la présentation du CHMY ; les autres sont des **hypothèses de dimensionnement**, signalées comme telles.

---

## L'idée en 30 secondes

> Nos parents, nés entre 1971 et 1986, entreront en EHPAD entre 2055 et 2070. Ils commandent tout à la demande, vivent avec leur téléphone et font du sport en salle. Nous leur proposons un EHPAD **organisé comme un hôpital moderne** : des logements simples, des pôles partagés pour vivre, et **un centre de régulation commun à quatre EHPAD**, sur le modèle du SAMU, qui surveille les capteurs et envoie la bonne personne au bon moment. Résultat : plus de choix pour les résidents, moins de rondes inutiles pour les soignants, et des coûts partagés.

**Les quatre piliers :**

1. **Une régulation pour 4 EHPAD**
2. **Un circuit du médicament automatisé**
3. **Une architecture en pôles**
4. **Une vie à la demande**

---

## 1. Pour qui ?

**Personnage fictif : Nathalie**, née en 1975. Elle a 85 ans en 2060. Ancienne commerciale, divorcée, deux enfants qui vivent à Lyon et à Nantes. Elle a une montre connectée depuis ses 45 ans, regarde ses séries en streaming, suit la Ligue 1 et allait à la salle de sport trois fois par semaine. Elle a une DMLA débutante et de l'arthrose de la hanche.

Ce qu'elle attend, et ce qu'on lui répond :

| Elle veut | EHPAD 360 lui offre |
|---|---|
| Choisir, comme dans une appli | Repas, horaires, activités réservés depuis son téléphone ou l'écran de sa chambre |
| Garder ses appareils et ses comptes | Très bon réseau, connexion de sa montre, de ses comptes de streaming, de sa console |
| Bouger | Une vraie salle de sport adaptée, avec un coach |
| Vivre des moments forts | Matchs, concerts et cinéma dans la salle immersive, sans casque |
| Voir ses enfants | Visio depuis l'écran de la chambre, chambre d'invités, appli familles |
| Ne pas être surveillée en permanence | Capteurs sans caméra ; elle sait ce qui est mesuré et qui le voit |

Elle n'est pas plus riche que les résidents d'aujourd'hui : **le modèle doit coûter moins cher**, pas plus.

---

## 2. Pilier 1 · Une régulation pour 4 EHPAD

### Le principe

Un **centre de régulation** unique suit en continu les capteurs des résidents de quatre EHPAD. Il trie les alertes et envoie sur place la personne adaptée : personne, un aide-soignant, un infirmier ou le SAMU.

Le CHMY est **le siège du SAMU de l'Allier** : 689 appels décrochés et 494 dossiers de régulation par jour (présentation CHMY, 2024). La régulation est déjà un savoir-faire de la maison.

### Le périmètre

| Hypothèse | Valeur |
|---|---|
| EHPAD reliés | 4 : le nouvel EHPAD et trois autres (sites actuels du CHMY ou EHPAD partenaires du GHT) |
| Résidents suivis | Environ 400 (4 × 100 places) |
| Emplacement | Sur le site du SAMU au CHMY, avec un poste de secours dans un des EHPAD |

### Le dimensionnement

| Poste | Présence | ETP |
|---|---|---:|
| 2 opérateurs de régulation | 24 h/24 | 10,9 |
| 1 opérateur de renfort | 8 h – 20 h | 2,7 |
| 1 infirmier régulateur | 24 h/24 | 5,5 |
| **Total** | | **≈ 19 ETP** |

Base de calcul : un poste tenu 24 h/24 vaut 5,45 ETP (dossier) ; un poste de 12 h par jour en vaut environ la moitié.

**Ratios obtenus :**
- **Le jour :** 1 opérateur pour environ 130 résidents.
- **La nuit :** 1 opérateur pour 200 résidents.

Ces ratios sont des hypothèses à ajuster selon le volume réel d'alertes.

### Les niveaux de réponse

| Niveau | Exemple | Réponse |
|---|---|---|
| 0 | Lever de nuit habituel | Automatique : lumière allumée, événement noté |
| 1 | Pas de lever à 10 h | L'opérateur appelle le résident sur l'écran de sa chambre |
| 2 | Besoin d'aide pour la toilette ou les toilettes | Envoi de l'aide-soignant du secteur |
| 3 | Chute, douleur, fièvre | Envoi de l'infirmier, avec l'avis de l'infirmier régulateur |
| 4 | Urgence vitale | Bascule directe vers le centre 15 |

### Le nouvel organigramme

```
Direction commune des 4 EHPAD
├── Centre de régulation partagé (24 h/24)
│   ├── Opérateurs de régulation
│   └── Infirmier régulateur
├── Médecins coordonnateurs + téléconsultations CHMY
├── Dans chaque EHPAD
│   ├── Équipes mobiles par secteur (aides-soignants, infirmiers)
│   ├── Pôles de vie : sport adapté, événementiel, restauration, familles
│   └── Référent de site (cadre de santé)
├── Fonctions partagées : pharmacie (PUI du CHMY), logistique, maintenance
└── Numérique et sécurité : DSI, RSSI, DPO
```

**Nouveau métier : l'opérateur de régulation.** Proche de l'assistant de régulation médicale du SAMU : il trie, appelle, envoie et trace. Il ne pose pas de diagnostic ; l'infirmier régulateur donne l'avis clinique.

### Pourquoi ça réduit le coût humain

- **Une seule équipe** surveille la nuit pour quatre établissements, au lieu de quatre.
- **Moins de rondes systématiques :** les soignants se déplacent pour un besoin réel.
- **Moins de transferts aux urgences** évitables, grâce à l'avis de l'infirmier régulateur.
- **Ordre de grandeur :** les 19 ETP du centre représentent **4,8 ETP pour 100 places**, soit environ **7 %** d'un effectif moyen de 66 ETP pour 100 places (dossier). C'est la condition pour être rentable : le centre doit libérer au moins ces 4,8 ETP dans chaque EHPAD, en rondes, intérim et nuits.

### Garde-fous

- **Une équipe de nuit reste sur chaque site**, en effectif minimal à fixer avec l'ARS.
- **Si le centre tombe**, l'appel malade sonne directement chez l'équipe du site, et le poste de secours prend le relais.
- **Les fausses alertes sont suivies** chaque mois, avec des seuils ajustés par type d'alerte.
- **Pas de caméra en chambre.** La vidéo n'est utilisée que pour un appel accepté par le résident.

---

## 3. Pilier 2 · Le circuit du médicament

| Étape | Qui ou quoi |
|---|---|
| Prescription | Médecin, dans le dossier patient |
| Validation | Pharmacien de la PUI du CHMY, pour les 4 EHPAD |
| Préparation | Automate de doses nominatives (sachet par résident et par prise) |
| Livraison | Robot ou navette vers une armoire sécurisée dans chaque secteur |
| Contrôle | Scan du bracelet et du sachet ; le logiciel vérifie résident, dose, heure, interactions et dernières constantes (par exemple, tension basse : faut-il suspendre l'antihypertenseur ?) |
| Administration | L'infirmier donne ce qu'il a devant les yeux, après contrôle. L'aide à la prise par un aide-soignant reste possible dans les cas prévus par la loi (art. L313-26 du CASF, à vérifier) |
| Traçabilité et réassort | Automatiques, par RPA, en lien avec le sujet STOCMY du CHMY |

**Règle :** l'algorithme alerte, le soignant décide.
**En panne :** stock d'urgence dans chaque secteur et procédure papier.

---

## 4. Pilier 3 · L'architecture en pôles

**Deux circulations séparées**, comme à l'hôpital :
- **Côté vie :** résidents et visiteurs.
- **Côté service :** robots, linge, repas, déchets.

| Zone | Contenu |
|---|---|
| **Logements** | Studio avec salle d'eau, rail de transfert, capteurs sans image, grand écran connecté. Rien d'encombrant. Quelques studios communicants pour les couples |
| **Pôle forme** | Salle de sport adaptée (vélos, elliptiques, machines guidées), kiné, coach en activité physique adaptée |
| **Pôle événementiel** | Salle immersive sans casque (module du collègue) : matchs, concerts, cinéma, soirées jeux vidéo |
| **Restaurant et bar** | Commande à table ou par l'appli, horaires souples |
| **Espace familles** | Salon, chambre d'invités, cabine de visio |
| **Pôle soins** | Salle de soins, téléconsultation, consultations des spécialistes du CHMY |
| **Plateau technique** | Armoires à médicaments, linge, stocks, maintenance, circulation des robots |

Les pôles **forme** et **événementiel** s'ouvrent aux seniors du quartier : ils créent du lien et rapportent un peu d'argent.

---

## 5. Pilier 4 · La journée de Nathalie en 2060

| Heure | Ce qui se passe |
|---|---|
| 03 h 10 | Elle se lève. Un chemin lumineux s'allume. Niveau 0 : personne n'est dérangé |
| 08 h 30 | Elle a choisi son petit-déjeuner la veille sur son téléphone |
| 09 h 15 | L'infirmière scanne son bracelet et son sachet ; le logiciel confirme. Médicaments pris |
| 10 h 30 | Séance en salle de sport avec le coach, réservée dans l'appli |
| 14 h 00 | Sieste et série en streaming sur l'écran de sa chambre, avec son propre compte |
| 16 h 00 | Visio avec sa fille à Nantes, d'un geste sur l'écran |
| 21 h 00 | Match de Ligue 1 dans la salle immersive, avec les autres supporters |
| 23 h 40 | Elle trébuche en rentrant. Le capteur de sol alerte la régulation (niveau 3) : l'infirmière du site arrive en 4 minutes avec ses constantes sur sa tablette |

---

## 6. Réponse point par point à l'énoncé

| Demande | Réponse EHPAD 360 |
|---|---|
| **IA** | Tri des alertes à la régulation ; contrôle des médicaments ; repérage d'une perte de mobilité ; brouillons de transmissions |
| **RPA** | Réassort de la pharmacie, traçabilité, fiches de séance, admissions, facturation |
| **Domotique** | Capteurs de chambre reliés à la régulation ; lumière et volets ; pilotage des pôles |
| **Réalité virtuelle** | Immersion collective sans casque dans la salle événementielle |
| **Ergonomie des résidents** | Choix à la demande, appareils personnels, chambres légères, accès sans écran conservé |
| **Ergonomie des soignants** | Moins de rondes, fin de la préparation manuelle des médicaments, une seule tablette, envoi au bon moment |
| **Cybersécurité** | Voir ci-dessous |

### Cybersécurité

Le centre de régulation devient une infrastructure critique.

- **Le protéger comme le SAMU :** site de secours, double connexion entre les EHPAD et le centre, alimentation secourue.
- **Séparer les réseaux de chaque EHPAD :** soins, bâtiment, résidents, visiteurs, prestataires.
- **Garder un fonctionnement local :** chaque site continue de fonctionner seul en cas de cyberattaque.
- **Contrôler les accès :** accès nominatifs avec double authentification, exercices de crise deux fois par an.
- **Limiter les données :** des événements (« chute probable »), jamais de flux vidéo.

---

## 7. Le modèle financier

| Levier | Effet |
|---|---|
| Régulation partagée par 4 EHPAD | Un coût fixe divisé par quatre ; rentable s'il libère au moins 4,8 ETP pour 100 places |
| Pharmacie centralisée et automatisée | Moins d'erreurs, moins de temps infirmier, moins de stock. L'ANAP estime à 1 M€ par an l'économie possible sur les achats et stocks de tout le CHMY |
| Pôles partagés plutôt qu'équipement par chambre | Une salle immersive coûte environ 4 050 € de matériel (spécification du collègue, hors pose et contenus) |
| Pôles ouverts au quartier | Recettes d'appoint |
| Bâtiment prévu pour durer | Gaines et circulations robots dès le chantier ; équipements achetés le plus tard possible |

**Contexte :**
- L'EHPAD du CHMY a perdu 777 592 € en 2024.
- Il n'a été excédentaire en 2025 que grâce à une aide exceptionnelle de l'ARS.
- Le modèle doit donc **réduire le coût par résident**, pas ajouter des charges.

---

## 8. Pitch en 8 diapositives

1. **Nos parents en 2060** : qui est Nathalie, et ce qu'elle attend.
2. **Le problème** : moins de soignants dans l'Allier, des EHPAD publics en déficit.
3. **L'idée** : EHPAD 360, quatre EHPAD et une régulation.
4. **La régulation** : niveaux de réponse, organigramme, 19 ETP pour 400 résidents.
5. **Le médicament** : de la pharmacie au résident, sans erreur.
6. **Le bâtiment** : logements légers, pôles partagés, deux circulations.
7. **Une journée** : la nuit de Nathalie, avec la chute de 23 h 40.
8. **Pourquoi c'est tenable** : coûts partagés, cybersécurité, mode dégradé.

**Démonstration possible :** une console de régulation sur données fictives, avec quatre EHPAD sur une carte, une alerte qui arrive, son tri et l'envoi d'un soignant.

---

## 9. Hypothèses à assumer devant le jury

- Le nombre d'EHPAD reliés (4) et leur taille (100 places chacun).
- Les ratios d'opérateurs : à ajuster selon le volume réel d'alertes.
- L'effectif minimal de nuit sur chaque site : à fixer avec l'ARS.
- Le gain de 4,8 ETP pour 100 places : c'est **la condition de rentabilité**, pas un résultat prouvé.
