#!/usr/bin/env python3
"""MiamGo Prospect AI: prépare des brouillons et un rapport, sans envoyer d'e-mails."""
from __future__ import annotations

import csv
import os
from datetime import date, datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent
INPUT = Path(os.environ.get("PROSPECTS_CSV", ROOT / "prospects.csv"))
OUT = ROOT / "output"
TODAY = date.today()


def read_prospects():
    if not INPUT.exists():
        return []
    with INPUT.open("r", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def truthy(value):
    return str(value or "").strip().lower() in {"1", "true", "yes", "oui", "vrai"}


def make_email(p):
    lang = (p.get("language") or "fr").strip().lower()
    name = (p.get("name") or "Bonjour").strip()
    if lang.startswith("en"):
        subject = "Make your restaurant easier to discover with MiamGo"
        body = (
            f"Hello {name},\n\n"
            "I am reaching out to introduce MiamGo Africa, a platform that helps "
            "restaurants and maquis present their menus and receive customer orders "
            "and table reservations.\n\n"
            "You can discover the platform and register your restaurant here: "
            "https://miam-go-africa-d2fe25a6.base44.app\n\n"
            "If this is not relevant, reply and we will not contact you again.\n\n"
            "Best regards,\nMiamGo Africa"
        )
    else:
        subject = "Faites découvrir votre restaurant avec MiamGo Africa"
        body = (
            f"Bonjour {name},\n\n"
            "Je vous présente MiamGo Africa, une plateforme qui permet aux "
            "restaurants et maquis de présenter leur menu, recevoir des commandes "
            "et gérer les réservations de table.\n\n"
            "Vous pouvez découvrir la plateforme et inscrire votre établissement ici : "
            "https://miam-go-africa-d2fe25a6.base44.app\n\n"
            "Si cette proposition ne vous intéresse pas, répondez simplement à ce "
            "message et nous ne vous recontacterons plus.\n\n"
            "Cordialement,\nMiamGo Africa"
        )
    return subject, body


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    prospects = read_prospects()
    drafts = []
    followups = []
    skipped = 0

    for p in prospects:
        email = (p.get("email") or "").strip()
        status = (p.get("status") or "new").strip().lower()
        if truthy(p.get("opt_out")) or not email:
            skipped += 1
            continue
        if status == "new":
            subject, body = make_email(p)
            drafts.append({
                "name": p.get("name", ""),
                "email": email,
                "country": p.get("country", ""),
                "subject": subject,
                "body": body,
            })
        elif status == "contacted" and p.get("last_contacted"):
            try:
                last = date.fromisoformat(p["last_contacted"].strip())
                if last <= TODAY - timedelta(days=7):
                    followups.append(p)
            except ValueError:
                pass

    draft_path = OUT / "drafts.csv"
    with draft_path.open("w", encoding="utf-8-sig", newline="") as f:
        fields = ["name", "email", "country", "subject", "body"]
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(drafts)

    report = [
        "# Rapport quotidien — MiamGo Prospect AI",
        "",
        f"- Date : {TODAY.isoformat()}",
        f"- Prospects dans la liste : {len(prospects)}",
        f"- Brouillons préparés : {len(drafts)}",
        f"- Suivis à examiner (dernier contact il y a au moins 7 jours) : {len(followups)}",
        f"- Contacts ignorés (e-mail absent ou désinscription) : {skipped}",
        "",
        "## Suivis à examiner",
    ]
    if followups:
        for p in followups:
            report.append(f"- {p.get('name','(sans nom)')} — {p.get('email','')} — {p.get('country','')}")
    else:
        report.append("- Aucun suivi à examiner aujourd'hui.")
    report += [
        "",
        "## À faire",
        "- Ouvrir output/drafts.csv et vérifier chaque message avant envoi.",
        "- Mettre à jour le statut et last_contacted après un envoi réel.",
        "- Enregistrer immédiatement toute demande de désinscription dans opt_out.",
        "",
        "**Sécurité : aucun e-mail n'a été envoyé par ce programme.**",
    ]
    report_path = OUT / f"report-{TODAY.isoformat()}.md"
    report_path.write_text("\n".join(report) + "\n", encoding="utf-8")
    print("\n".join(report))
    print(f"\nBrouillons : {draft_path}")


if __name__ == "__main__":
    main()
