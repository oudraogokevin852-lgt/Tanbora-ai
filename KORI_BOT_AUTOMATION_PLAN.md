# KORI BOT — plan d'automatisation

## Objectif commercial
KORI BOT doit rechercher des entreprises, qualifier leur besoin, présenter l'offre et orienter les prospects intéressés vers le propriétaire de KORI AI sur WhatsApp. Le propriétaire reprend la négociation finale et confirme le périmètre avant tout paiement ou engagement.

## Tarification communiquée
- Paiement en franc CFA (XOF ou XAF) : 70 000 FCFA.
- Paiement en euros : 90 EUR.
- Le prix est un prix de départ proposé ; le périmètre, les intégrations, l'hébergement et les éventuels frais récurrents doivent être précisés dans un devis. Ne jamais garantir une fonctionnalité non testée.

## Agents logiques
1. Prospecteur : repère des entreprises à partir de sources professionnelles publiques et autorisées.
2. Qualification : vérifie le secteur, le pays, le besoin observable et le canal professionnel publié.
3. Commercial : rédige une prise de contact personnalisée dans la langue appropriée et répond aux questions simples à partir des informations approuvées.
4. Transfert humain : communique le lien WhatsApp officiel du propriétaire uniquement lorsqu'il est configuré et que le prospect souhaite être mis en relation.
5. Brief client : collecte les besoins, les questions fréquentes, les horaires, les services, les langues et les outils à connecter pour préparer le chatbot.
6. Suivi : conserve le statut du prospect, les demandes de retrait et les prochaines étapes dans un CRM autorisé.

## Règles de sécurité et de conformité
- Ne pas envoyer de campagnes massives ou de messages non sollicités en volume.
- Utiliser uniquement des coordonnées professionnelles publiées pour recevoir des demandes commerciales et respecter les lois applicables.
- Personnaliser chaque prise de contact, identifier clairement KORI AI et offrir un moyen simple de ne plus être contacté.
- Ne jamais contourner les limites d'un fournisseur, acheter des listes douteuses ou aspirer des données personnelles.
- Ne jamais inventer de clients, témoignages, résultats, intégrations ou prix définitifs.
- Ne jamais demander de mot de passe, code OTP, code PIN mobile money ou secret de paiement.
- Ne jamais confirmer un paiement sans vérification auprès du prestataire de paiement.
- Les envois externes doivent rester désactivés tant que la boîte d'envoi, la source de prospects, les autorisations et les règles de conformité ne sont pas opérationnelles.

## État technique vérifié le 16 décembre 2026
- Le dépôt contient un prototype webhook WhatsApp et un endpoint de santé.
- Le README indique qu'aucun numéro WhatsApp n'est encore relié et qu'aucun déploiement n'a été effectué.
- Le connecteur Gmail interrogé n'a pas retourné de profil exploitable : connexion non confirmée.
- Le connecteur Close a retourné « Organization is inactive ».
- Apollo est identifié comme outil possible de recherche de prospects, mais sa connexion n'est pas confirmée.
- Aucun envoi automatique, aucune prospection en arrière-plan et aucun chatbot WhatsApp en production ne sont confirmés.

## Connexions nécessaires avant activation
1. Source de prospects : choisir un fournisseur dont les conditions et le coût sont vérifiés ; commencer avec une recherche limitée et des données professionnelles publiques.
2. CRM : connecter un espace actif ou utiliser une base minimale sécurisée.
3. E-mail : connecter une boîte autorisée et vérifier l'adresse expéditrice, les limites et la conformité.
4. IA : choisir un moteur. Une clé d'API peut entraîner des frais distincts d'un abonnement ChatGPT ; ne pas l'activer sans budget et autorisation explicites.
5. WhatsApp : configurer l'API officielle Meta, un numéro éligible, les jetons et le webhook. Les réponses automatiques sont limitées par les règles WhatsApp.
6. Hébergement : vérifier le niveau gratuit et ses limites avant tout déploiement. Aucun déploiement ne doit être lancé sans autorisation explicite.

## Critères de mise en service
- Test de réception et réponse sur un numéro de test.
- Test de transfert vers le WhatsApp du propriétaire.
- Test de non-réponse aux messages hors périmètre.
- Test de désinscription et liste d'exclusion.
- Test de journalisation sans conserver inutilement le contenu privé.
- Vérification des coûts et limites de chaque service.
- Activation de l'envoi uniquement après validation des connexions et des tests.
