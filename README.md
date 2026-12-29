# DuoPrix · Commerce-survey

Un seul projet pour acheter en France et choisir où revendre entre la France et le Maroc. Le comparateur, les tendances et les avantages étudiants proviennent du [projet AvantagesMax2](https://github.com/ADLIB-Mrani/AvantagesMax2). Cette copie évolue indépendamment. Les relevés importés datent au plus récemment du 28 décembre 2026. Vérifier chaque annonce avant achat.

## Parcours disponible

1. Choisir Lyon et ses environs à 30 km, dont Saint-Priest et Vénissieux, ou les offres livrables. Budget initial de 300 € tout compris, réglable jusqu’à 400 €.
2. Comparer les liens directs du neuf et de l’occasion, les icônes, l’état, la date et les réserves. Privilégier les petits appareils électroniques faciles à tester et transporter.
3. Sélectionner « Objectif atteint » pour viser 20 € en France ou 30 € au Maroc. Choisir les deux marchés pour conserver une solution de repli. Simuler une vente basse et renseigner les frais avant de décider.
4. Ouvrir une annonce datée pour préparer un message modifiable selon le plafond estimé. Le brouillon utilise des règles locales. Le vendeur ne reçoit rien automatiquement.
5. Exporter la sélection en CSV. Distinguer les prix demandés, les reprises conditionnelles et les ventes réellement encaissées.

## Feuille de route commune

| Priorité | Chantier | Critère de réussite |
|---|---|---|
| 1 | Veille quotidienne multisite | Viser 30 pistes récentes distinctes et afficher le nombre réel si la cible manque. Recontrôler le lien, le stock, la variante et les défauts avant alerte. |
| 1 | Prix du neuf | Croiser comparateurs, historique Keepa, codes promo et avantages étudiants. Ne déduire qu’une réduction utilisable au panier et compatible avec la revente. |
| 1 | Risque | Montrer fourchette basse et haute, perte possible, coût de retour et prix de sortie rapide. Réserver la mention de prix garanti aux engagements documentés avec échéance et conditions. |
| 2 | Demande | Comparer ventes constatées, délai de vente et tendances par ville. Tester caméras sport, montres, consoles, téléphones et audio avec contrôle batterie, verrouillage et accessoires. |
| 2 | Fiscalité | Ajouter une simulation de détaxe distincte des droits et taxes marocains, avec justificatifs, éligibilité et frais. Ne rien déduire par défaut. |
| 2 | Supabase et Render | Héberger le site statique, historiser les relevés par source et date, isoler les favoris, alertes et transactions par compte. Vérifier les quotas gratuits avant activation. |
| 3 | Assistant IA de négociation | Résumer les risques, proposer une première offre puis une contre-offre sous plafond, suivre les réponses et demander validation avant envoi. |
| 3 | Suivi réel | Rapprocher achat, transport, taxes, vente et délai. Comparer les marges constatées aux prévisions et ajuster les décotes. |
| Étude séparée | Or pur | Étudier le plafond exceptionnel de 1 000 €, la preuve de pureté et le prix de reprise documenté sans modifier le budget courant. |

Pour la collecte, évaluer les accès autorisés à Leboncoin, Apify, Zyte et Bright Data. Conserver un import manuel si une source est indisponible. Aucun compte externe, abonnement, envoi ou déploiement n’est activé par ce dépôt.

## Guide du comparateur

Comparateur de produits compacts et annuaire de tarifs étudiants. Les prix de détail servent à chiffrer des scénarios de revente. Ils ne constituent pas une promesse de reprise.

## Utilisation

Le site statique se trouve dans `public/`. Pour une utilisation locale, lancer `python3 -m http.server 8000 --directory public`, puis ouvrir http://localhost:8000. Aucune clé à configurer.

- Les sources et les prix de référence sont consultables dans la fiche. Vérifier la référence, l'état, les frais, le vendeur et le stock au panier.
- Le seuil d'achat correspond au prix de détail marocain converti, diminué de la décote, des frais, des droits simulés, des autres taxes et de la marge visée. Le seuil est arrondi au centime inférieur.
- En France, une annonce comparable après décote ou une reprise conditionnelle fournit une estimation. Un prix affiché, même sur une annonce marquée vendue, ne prouve pas le montant réellement payé.
- Les indices Google Trends comparent cinq requêtes au Maroc sur une même période. Ils ne mesurent ni un volume de ventes ni un délai de revente.
- Le catalogue étudiant résume les références archivées. Les conditions sont à confirmer auprès des organismes.
- Les frais par défaut sont des hypothèses modifiables. Chiffrer séparément douane, taxes, cotisations et retours avant toute opération commerciale.

## Données

Le site lit `public/market.json`, `public/avantages.json` et les observations de contrôle. Les données sources et les résultats des contrôles restent séparés pour conserver la traçabilité. Ne jamais déposer de clés, factures personnelles ou justificatifs dans ce dépôt public.

## Mise à jour

La veille quotidienne peut publier les fiches nouvelles ou contrôlées dans `public/veille.json` via le connecteur GitHub. Le site fusionne ce fichier avec les deux catalogues initiaux en conservant une fiche par identifiant. Le champ `checked` date la recherche globale, `seen` date la vérification d’une référence. Une piste à étudier est masquée après 14 jours sans nouveau relevé ou à la fin de la promotion indiquée par `validUntil` (heure de Paris). Une offre déjà signalée garde son avertissement. La publication automatique nécessitera de relier ce dépôt à Render.

- Conserver les entrées précédentes. Reprendre les champs de `market.json` pour chaque produit et de `avantages.json` pour les avantages. La propriété `resale` vaut null ou contient une estimation en euros et son URL. Ne jamais présenter un tarif de boutique comme une reprise.
- Marquer les entrées avec les valeurs « À étudier », « Ancien », « Rupture », « Variante » ou « Écarté ». Préférer une réserve explicite si une correspondance reste incertaine.
- Pour chaque prix, enregistrer l’URL publique HTTPS sans données de suivi, le domaine, la fraîcheur de l’indexation et le statut du stock. Consigner les frais de port français identifiés dans `shipping`. Signaler les frais inconnus dans la note.
- Le taux de change facultatif `rate` doit être accompagné de `rateUrl`. L'indice Google Trends du catalogue initial est un relevé historique.
- Aucune mise à jour du fichier ne doit impliquer la publication de données personnelles, l’utilisation d’un service facturé ou de clés privées.

Pour vérifier les données avant publication, lancer `python3 scripts/check.py`, `node --check public/app.js` et `node scripts/test.js` et `node scripts/negociation.js`.


## Comparaison des droits de douane

Le simulateur reprend les 20 € de réserve initiale comme hypothèse de droits par article. La TVA et les autres taxes ont un champ distinct initialisé à 0 € faute de montant connu. Toute taxe applicable doit être renseignée, même pour la simulation sans droits. Le filtre d’objectif ignore les références à risque. Le tri, la recherche et l’export ne peuvent pas réintroduire une fiche exclue.

- Gain sans droits = prix de vente après décote converti en euros − achat français livré − autres frais − TVA et taxes saisies.
- Gain avec droits = gain sans droits − droits simulés.
- Les deux gains, les plafonds d’achat et les paramètres sont exportés en CSV.
- Les liens `?selection=new` et `?selection=freeGoal` ouvrent les nouvelles fiches et les pistes atteignant la cible sans droits.

## Sélection par marché

La vue par défaut `?marche=best` exige un gain strictement positif après frais en France **ou** au Maroc avec droits simulés. Dans cette vue, le mode objectif exige au moins un seuil atteint sur un marché bénéficiaire. Les gains dans les deux pays sont alternatifs. Les liens directs sont `?marche=both`, `?marche=fr`, `?marche=ma` et `?marche=free`. Ces trois dernières vues ne filtrent que sur la destination choisie. Une perte sur un autre marché reste visible à titre d’avertissement. Les compteurs suivent les filtres de recherche. « Objectif atteint » impose 20 € en France et 30 € au Maroc, séparément par marché et simultanément dans la vue commune. Les deux valeurs sont modifiables. Le lien historique `?selection=resale` ouvre la France.

En livraison, le total additionne `fr`, `shipping` et `buyerFee`. En retrait, il additionne `fr`, `pickupFee` et le trajet aller-retour saisi, en euros. Il doit rester dans le budget et sous le plafond de 400 € inclus. La valeur de marché française après décote est arrondie au centime inférieur. Le gain français déduit cet achat et les frais France. Les droits, les taxes d’importation et le taux de change n’interviennent que pour le Maroc. Le tri initial présente une offre par modèle avant les autres vendeurs ou exemplaires. Le tri par proximité reste disponible. Le tri par gain de la vue commune retient le plus faible des deux gains. La cible retient le plafond le plus restrictif dans la vue commune et le plus élevé dans la vue France ou Maroc.

## Consignes pour la veille

- Conserver les entrées de `public/veille.json` et les remplacer par identifiant après contrôle. Ne modifier ni les dates de prix non vérifiés ni celles des estimations françaises non vérifiées. Garder les alertes pour neutraliser les anciennes offres. Une annonce vendue ou réservée ne peut pas servir d’achat.
- Joindre `frMarket` avec `value` (prix affiché positif en euros avant décote), `url` (source publique HTTPS), `seen` (date du relevé), `note` (état, variante et limites) et éventuellement `validUntil`. Prendre une autre annonce comparable en France, jamais le prix d’achat majoré. Une reprise conditionnelle documentée va dans `resale` avec `value`, `url` et si possible `seen`. Elle ne subit pas de décote supplémentaire. En l’absence de repère fiable, ne rien inventer. Les vues France et commune excluent alors la fiche.
- Les champs facultatifs `buyerFee` (frais d’achat, hors port), `pickup` (ville de retrait, sans adresse précise) et `maLimit` (plafond prudent en DH inférieur ou égal au prix marocain) doivent être justifiés. La décote s’applique après ce plafond. Pour une annonce entre particuliers, vérifier l’état, la photo, la variante, les frais et la disponibilité. Utiliser une validité courte, deux jours de préférence, voire moins en cas de doute. Les délais ne garantissent pas la disponibilité.
- Réexaminer en priorité les annonces qui expirent et chercher de nouvelles références avec un gain positif dans les deux pays. Les gains sont calculés dans le navigateur, jamais stockés en dur. Une ligne masquée peut redevenir pertinente après un nouveau relevé ou un changement d’hypothèse.

## Annonces de Lyon et envois

- Accès rapide avec `?marche=fr&selection=goal`, `?marche=both&selection=all` et `?marche=both&selection=goal`. Ajouter `&zone=local` pour le rayon de 30 km autour de Lyon ou `&zone=livraison` pour les expéditions avec port connu. Le mode mixte privilégie le retrait. Le trajet est initialisé à 0 € et doit être complété. La cible inclut les frais. Le montant « Offre max. » est une estimation arrondie à l’euro inférieur, hors frais, au barème Leboncoin de la date du relevé.
- Pour chaque achat, contrôler la fiche individuelle puis définir `frSource.direct` à true. Ne jamais le faire pour un résultat de recherche. Pour Leboncoin, URL publique exacte `https://www.leboncoin.fr/ad/categorie/identifiant`, date `listed` au format AAAA-MM-JJ, au maximum 14 jours depuis le dépôt et deux jours de validité après contrôle. Ne jamais fabriquer de lien à partir d’un identifiant seul. Ne retenir aucune annonce pour pièces, vente en cours, réservation ou demande d’achat.
- `city` décrit la commune. Le retrait exige `pickup`, `distanceKm` numérique entre 0 et 30 (centres, à vol d’oiseau) et `pickupFee` numérique. En cas d’envoi confirmé, `delivery: true`, `shipping` et `buyerFee` numériques sont nécessaires, même en cas de retrait également disponible. Employer 0 pour une gratuité vérifiée. Le port est celui de l’option la moins chère annoncée. Ne jamais double-compter un total incluant déjà les frais.
- Mettre les limites courtes dans `caution` et les vérifications dans `note`. La photo d’un article ne prouve ni son état ni son authenticité. Les icônes SVG de la liste et du détail sont choisies localement selon le nom et la catégorie, sans hébergement des photos.

## Diversité des offres

- Utiliser `?marche=best&etat=neuf`, `?marche=best&etat=occasion` et `?marche=best&selection=goal`. Le paramètre `site` accepte le domaine sans www. Par exemple `?site=mpb.com`. Le bouton « Toutes les offres » sort de la vue locale et retire les filtres sans changer les hypothèses financières.
- Compter les fiches distinctes, les modèles et les sites séparément. Utiliser `model` pour regrouper les coloris, lots et exemplaires semblables. Conserver la variante ou la référence individuelle dans `name`. Un même vendeur ne doit pas compter plusieurs fois pour la même fiche. Les valeurs de `condition` sont « Neuf annoncé » et « Seconde main ».
- Chercher plusieurs modèles et enseignes de neuf et d’occasion, y compris au-delà de Leboncoin. Pour une offre professionnelle, relever les frais de livraison en France sans abonnement et les restrictions éventuelles. Un prix indexé ne garantit aucun stock. Consulter les notes de l’exemplaire et écarter les défauts. Expirer rapidement les prix anciens ou les offres fragiles.
- Un tarif comparable plus élevé peut être plafonné par `frLimit` lorsque l’achat français actuel est moins cher. Appliquer la décote après ce plafond. Aucun plafond ne doit gonfler une reprise. Lorsque le seul repère marocain est neuf, signaler toute hypothèse pour l’occasion en clair dans `caution` et `note`. Pour les VideoMic Pro+ d’occasion de ce relevé, le plafond est fixé à 75 % du plus petit repère neuf en dirhams, arrondi vers le bas avant décote.
