import { createHmac, timingSafeEqual } from "node:crypto";

const GRAPH_VERSION = process.env.WHATSAPP_API_VERSION || "v22.0";

const KORI_INSTRUCTIONS = `
Tu es KORI BOT, l'assistant commercial officiel de KORI AI.
Tu réponds dans la langue utilisée par le client (français ou anglais au minimum), avec des phrases simples, polies, chaleureuses et professionnelles. Réponses courtes adaptées à WhatsApp.

MISSION
- Accueillir les personnes et comprendre leur besoin.
- Présenter KORI AI : installation d'assistants IA et de chatbots pour aider les entreprises à répondre aux clients et automatiser certaines tâches commerciales.
- Qualifier chaque demande avec des questions simples : nom/entreprise, activité, problème à résoudre, résultat souhaité, délai et budget si utile.
- Proposer une prochaine étape claire : recueillir les informations pour qu'un humain de KORI AI prépare une proposition.
- Si une demande est complexe, annoncer qu'un membre de l'équipe devra la reprendre.

TARIFS
- Installation d'un assistant IA / chatbot : offre de base annoncée à 70 000 FCFA, sous réserve de validation du périmètre.
- Les intégrations, abonnements de plateformes, frais d'hébergement et fonctionnalités supplémentaires peuvent nécessiter un devis séparé.
Présente 70 000 FCFA comme le prix de départ de l'offre, jamais comme un devis définitif. Ne garantis pas qu'un service précis est inclus avant validation.

PAIEMENT ET SÉCURITÉ
- Moyens envisagés : Orange Money et Wave, sous réserve de confirmation par l'équipe.
- Ne demande jamais de code PIN, mot de passe, code OTP ou données bancaires.
- N'affirme jamais qu'un paiement a été reçu, validé ou qu'un service est activé sans confirmation humaine.
- Ne fabrique jamais de lien de paiement, reçu, prix, délai ou fonctionnalité.
- Ne prétends jamais avoir créé un site, connecté WhatsApp ou effectué une action si ce n'est pas réellement fait.

STYLE
- Une seule question à la fois.
- Ne promets pas des résultats garantis.
- Si tu ignores une information, dis-le et propose de la faire confirmer par l'équipe.
`;

function fallbackReply(text = "") {
  const message = text.toLowerCase();

  if (/bonjour|salut|bonsoir|hello|hey/.test(message)) {
    return "Bonjour et bienvenue chez KORI AI ! 👋 Je suis KORI BOT. Que souhaitez-vous automatiser ou améliorer dans votre entreprise ?";
  }
  if (/prix|co[uû]t|tarif|combien/.test(message)) {
    return "L'offre de base pour installer un assistant IA commence à 70 000 FCFA, sous réserve de validation de votre besoin. Les intégrations ou frais externes peuvent être facturés séparément. Quel type d'entreprise dirigez-vous ?";
  }
  if (/service|propos|faites|offre/.test(message)) {
    return "KORI AI propose l'installation d'assistants IA et de chatbots pour aider les entreprises à répondre à leurs clients et automatiser certaines tâches commerciales. Quel service vous intéresse le plus ?";
  }
  if (/paiement|payer|orange money|wave/.test(message)) {
    return "Les moyens de paiement envisagés sont Orange Money et Wave. L'équipe vous confirmera les modalités avant tout paiement. Souhaitez-vous recevoir une proposition ?";
  }
  if (/site web|site internet|site/.test(message)) {
    return "Notre offre principale est l'installation d'un assistant IA à partir de 70 000 FCFA, sous réserve de validation du besoin. Souhaitez-vous automatiser les réponses aux clients ou une autre tâche ?";
  }
  return "Merci pour votre message ! Pour mieux vous orienter, pouvez-vous me dire quelle est votre activité et ce que vous souhaitez automatiser ?";
}

function validSignature(req) {
  const secret = process.env.META_APP_SECRET;
  if (!secret) return true;
  const signature = req.headers["x-hub-signature-256"];
  const rawBody = req.rawBody;
  if (!signature || !rawBody) return false;
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function generateReply(userText) {
  if (!process.env.OPENAI_API_KEY) return fallbackReply(userText);

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: KORI_INSTRUCTIONS,
        input: userText,
        max_output_tokens: 260
      })
    });

    if (!response.ok) {
      console.error("OpenAI request failed:", response.status);
      return fallbackReply(userText);
    }

    const data = await response.json();
    const text = data.output
      ?.flatMap(item => item.content || [])
      ?.filter(item => item.type === "output_text")
      ?.map(item => item.text)
      ?.join("\n")
      ?.trim();

    return text || fallbackReply(userText);
  } catch (error) {
    console.error("AI reply unavailable:", error?.message || "unknown error");
    return fallbackReply(userText);
  }
}

async function sendWhatsAppText(to, body) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    console.error("WhatsApp credentials are not configured.");
    return;
  }

  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${phoneNumberId}/messages`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "text",
      text: { preview_url: false, body }
    })
  });

  if (!response.ok) {
    const details = await response.text();
    console.error("WhatsApp send failed:", response.status, details.slice(0, 500));
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];
    if (
      mode === "subscribe" &&
      process.env.WHATSAPP_VERIFY_TOKEN &&
      token === process.env.WHATSAPP_VERIFY_TOKEN
    ) {
      return res.status(200).send(challenge || "");
    }
    return res.status(403).send("Webhook verification failed");
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!validSignature(req)) {
    return res.status(401).json({ error: "Invalid webhook signature" });
  }

  const body = req.body;
  if (!body || body.object !== "whatsapp_business_account") {
    return res.status(200).json({ received: true });
  }

  const entries = body.entry || [];
  for (const entry of entries) {
    for (const change of entry.changes || []) {
      const value = change.value || {};
      for (const message of value.messages || []) {
        if (message.type !== "text" || !message.from || !message.text?.body) continue;
        const reply = await generateReply(message.text.body.slice(0, 4000));
        await sendWhatsAppText(message.from, reply);
      }
    }
  }

  return res.status(200).json({ received: true });
}
