# KORI BOT

KORI BOT est le prototype serveur de l'assistant commercial WhatsApp de KORI AI. L'offre commerciale de base présentée par le bot est l'installation d'un assistant IA à partir de 70 000 FCFA, après validation du périmètre.

## Ce qui est inclus

- Webhook Meta WhatsApp Cloud API : vérification GET et réception POST.
- Réponse automatique aux messages texte.
- Réponses commerciales de secours si aucune clé IA n'est configurée.
- Présentation de l'offre d'installation d'un assistant IA à partir de 70 000 FCFA, sous réserve de validation du périmètre.
- Réponses générées par OpenAI si une clé API valide est ajoutée.
- Vérification facultative de la signature Meta avec `META_APP_SECRET`.
- Endpoint de santé : `/api/health`.

## Important

Le dépôt contient le code source uniquement. Le bot n'est pas encore connecté à un numéro WhatsApp et aucun déploiement n'a été effectué. La prospection automatique d'entreprises dans tous les pays n'est pas incluse dans ce prototype : elle nécessitera un module distinct, des sources de contacts professionnels conformes et une validation des messages avant tout envoi.

Pour l'activer, il faudra :
1. Un compte Meta développeur et une application configurée pour WhatsApp Cloud API.
2. Un numéro WhatsApp Business éligible et son identifiant Phone Number ID.
3. Un jeton d'accès WhatsApp valide.
4. Un hébergement HTTPS configuré avec les fonctions de ce dépôt.
5. Les variables d'environnement listées dans `.env.example`.
6. L'URL du webhook terminant par `/api/webhook`, puis le Verify Token correspondant.
7. Une clé OpenAI API si les réponses IA sont souhaitées. Sans cette clé, le bot utilise uniquement les réponses de secours prédéfinies.

## Variables d'environnement

Copier les noms de `.env.example` dans les variables d'environnement de l'hébergeur. Ne jamais publier les vraies valeurs dans GitHub.

- `WHATSAPP_VERIFY_TOKEN` : secret choisi par le propriétaire et saisi aussi dans la configuration du webhook Meta.
- `WHATSAPP_ACCESS_TOKEN` : jeton fourni par Meta.
- `WHATSAPP_PHONE_NUMBER_ID` : identifiant du numéro WhatsApp Cloud API.
- `WHATSAPP_API_VERSION` : version Graph API actuellement prise en charge par Meta.
- `OPENAI_API_KEY` : facultatif, pour les réponses générées par IA.
- `OPENAI_MODEL` : modèle API disponible sur le compte.
- `META_APP_SECRET` : facultatif, pour contrôler la signature des notifications Meta.

## Vérification

Après déploiement autorisé, ouvrir `/api/health`. Cet endpoint indique uniquement si les variables nécessaires sont présentes ; il ne prouve pas que Meta a validé le numéro.

## Protection des données

Ce prototype ne conserve pas d'historique de conversation ni de base de prospects. Les messages sont traités pour produire une réponse puis ne sont pas enregistrés par ce code. Les journaux serveur évitent volontairement le contenu des messages. Informer les utilisateurs que leurs messages peuvent être traités par des prestataires techniques lorsque le bot sera activé.

## Étapes non réalisées

- Création/configuration d'une application Meta.
- Ajout de secrets.
- Liaison du numéro de téléphone.
- Déploiement ou publication.
- Test réel sur WhatsApp.
