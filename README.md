# PostPilot AI

Prototype de SaaS en français pour préparer et organiser des publications Facebook.

## Fonctionnalités du prototype
- Tableau de bord avec compteurs
- Proposition de texte selon l'activité, l'objectif et le ton
- Enregistrement de brouillons dans le navigateur
- Calendrier éditorial et planification locale
- Copie et suppression des publications
- Interface responsive mobile / ordinateur

## Limites importantes
Cette première version est un prototype front-end. Elle ne connecte pas encore Facebook, ne publie pas automatiquement et ne possède pas de comptes utilisateurs, de base de données cloud ni de paiements. Les publications sont enregistrées dans le stockage local du navigateur.

## Étapes nécessaires pour une vraie version SaaS
1. Ajouter un backend et une base de données avec comptes utilisateurs.
2. Mettre en place Meta OAuth et les autorisations officielles de gestion des Pages.
3. Faire vérifier les permissions nécessaires par Meta et respecter ses règles.
4. Ajouter une file de programmation côté serveur et les journaux d'exécution.
5. Ajouter les abonnements et les paiements.
6. Déployer sur un hébergeur HTTPS et configurer les secrets côté serveur.

Ne jamais demander ni stocker le mot de passe Facebook des utilisateurs.
