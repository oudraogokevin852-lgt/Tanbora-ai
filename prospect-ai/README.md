# MiamGo Prospect AI

Assistant de prospection léger pour MiamGo Africa, installé dans ce sous-dossier afin de préserver le projet PostPilot AI déjà présent dans ce dépôt.

## Ce que fait cette première version
- Lit une liste de restaurants fournie dans `prospects.csv`.
- Écarte les contacts sans adresse e-mail et ceux ayant demandé à ne plus être contactés.
- Prépare des e-mails personnalisés en français ou en anglais, sans les envoyer.
- Produit un rapport quotidien : prospects à contacter, brouillons préparés et suivis à faire.
- Peut s'exécuter chaque jour avec GitHub Actions.

## Ce qu'elle ne fait pas
- Elle ne scrape pas des sites et ne prétend pas découvrir automatiquement des adresses.
- Elle n'envoie aucun e-mail automatiquement.
- Elle ne lit pas la boîte Gmail connectée à ChatGPT. Cette connexion n'est pas partagée automatiquement avec GitHub Actions.

## Démarrage
1. Copiez `prospects.example.csv` vers `prospects.csv`.
2. Ajoutez uniquement des coordonnées professionnelles publiques obtenues légalement.
3. Renseignez les colonnes. Valeurs de statut possibles : `new`, `contacted`, `replied`, `interested`, `not_interested`.
4. Lancez localement : `python prospect-ai/main.py`.
5. Consultez les fichiers générés dans `prospect-ai/output/`.

Ne publiez pas de données personnelles ou de fichiers contenant des prospects dans un dépôt public. Pour des données réelles, rendez le dépôt privé ou gardez le fichier `prospects.csv` hors du dépôt.

## Automatisation quotidienne
Le workflow `.github/workflows/prospect-daily.yml` lance le rapport chaque jour à 07:00 UTC (07:00 au Burkina Faso). Le rapport est téléversé comme artefact GitHub Actions. Il peut aussi être lancé manuellement depuis l'onglet Actions.

## Prochaine étape pour une vraie automatisation
Une source de prospects autorisée et une intégration Gmail API devront être configurées séparément. Les envois resteront soumis à validation humaine, avec déduplication, gestion des rebonds et respect des demandes de désinscription.
