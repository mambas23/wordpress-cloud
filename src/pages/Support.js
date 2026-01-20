import React, { useState } from "react";
import { LifeBuoy, Shield } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Field, Input } from "../components/ui/Form";
import { toastCopy } from "../utils/helpers";
import api from "../services/api";

function FAQ({ q, a }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="font-semibold text-slate-900">{q}</div>
      <div className="mt-1 text-slate-600">{a}</div>
    </div>
  );
}

export default function Support() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!email || !message) {
      toastCopy("Veuillez remplir tous les champs");
      return;
    }

    // Validation basique de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toastCopy("Veuillez entrer un email valide");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      await api.sendSupportMessage({
        email: email,
        message: message,
      });

      toastCopy("Message envoyé avec succès !");

      // Réinitialiser le formulaire
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Erreur envoi message:", err);
      setError(err.message || "Erreur lors de l'envoi du message");
      toastCopy("Erreur lors de l'envoi du message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6">
      <header className="space-y-2">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">Support</h2>
        <p className="text-slate-600">Contactez notre équipe de support. Réponse sous 24h.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader title="Contact" subtitle="Réponse sous 24h" icon={LifeBuoy} />
          <div className="p-5 space-y-4">
            <Field label="Email">
              <Input
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </Field>

            <Field label="Message">
              <textarea
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
                rows={5}
                placeholder="Expliquez votre problème…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={loading}
              />
            </Field>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                {error}
              </div>
            )}

            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? "Envoi en cours..." : "Envoyer"}
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader title="FAQ" subtitle="Questions fréquentes" icon={Shield} />
          <div className="p-5 space-y-3 text-sm text-slate-700">
            <FAQ q="Puis-je créer plusieurs serveurs ?" a="Non, 1 serveur WordPress par utilisateur." />
            <FAQ q="Le paiement est-il réel ?" a="Non. Les boutons Stripe/PayPal sont des mocks côté client." />
            <FAQ q="Quand mon site passe 'En ligne' ?" a="Après simulation de configuration DNS sur la confirmation." />
          </div>
        </Card>
      </div>
    </div>
  );
}
