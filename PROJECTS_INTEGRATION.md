# KORI AI — projets existants à intégrer

Ce dépôt est le point central de KORI BOT. Les projets existants restent indépendants : ce document les référence et définit comment KORI BOT pourra les présenter ou les connecter sans recopier ni casser leurs données.

## Projets recensés

| Projet | Rôle | État d'intégration |
|---|---|---|
| KORI AI | Marque et offre commerciale principale | Référencé comme projet central |
| MiamGo Africa | Plateforme SaaS pour restaurants : menus, commandes et réservations | Référencé ; connexion technique non configurée |
| Flashy Flash IA | Création de vidéos publicitaires pour entreprises | Référencé ; connexion technique non configurée |
| AGENT BUSINESS IA / KORI BOT | Assistant commercial et automatisation | Ce dépôt contient le prototype KORI BOT |
| Agent Telegram existant | Canal conversationnel/agent déjà exploré par le propriétaire | Référencé ; dépôt et accès à confirmer |
| Agent de prospection existant | Recherche de prospects | Référencé ; source, CRM et canal d'envoi à confirmer |
| Codafick | Plateforme de missions et de code pour développeurs africains | Projet distinct ; connexion non configurée |

## Architecture visée

- **KORI BOT** : accueil des demandes, réponses commerciales, qualification et transfert vers un humain.
- **Prospection** : recherche limitée de contacts professionnels publiquement destinés aux demandes commerciales ; validation humaine avant envoi.
- **Catalogue des projets** : présenter MiamGo Africa, Flashy Flash IA et les autres offres selon le besoin du prospect.
- **Connecteurs** : chaque projet doit être relié par une API documentée ou un webhook autorisé. Ne pas partager de clés secrètes entre projets.
- **Suivi** : enregistrer uniquement les informations professionnelles nécessaires, les statuts et les demandes de retrait.

## Règles d'intégration

1. Ne pas déplacer ni écraser le code des projets existants.
2. Ne pas inventer qu'un projet est connecté ou opérationnel.
3. Avant toute connexion, confirmer le dépôt, l'URL/API et les permissions de chaque projet.
4. Garder les secrets dans les variables d'environnement de l'hébergeur, jamais dans Git.
5. Garder les envois externes désactivés tant que la source, les destinataires et le texte n'ont pas été validés.
6. Aucun déploiement, achat, abonnement ou consommation de crédits sans autorisation explicite.

## État actuel

Cette liste constitue un registre d'intégration, pas une preuve de connexion entre les applications. Le prototype WhatsApp de ce dépôt reste soumis à la configuration Meta, à un numéro éligible et à un hébergement HTTPS. Le bot n'est pas encore déclaré opérationnel sur WhatsApp.
