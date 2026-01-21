import React, { useState } from "react";
import { LifeBuoy, Shield, Mail, Send, AlertCircle } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Field, Input } from "../components/ui/Form";
import { SuccessAlert, ErrorAlert, InfoAlert } from "../components/ui/Alert";
import { toastCopy } from "../utils/helpers";
import api from "../services/api";
import config from "../config/environment";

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
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    // Reset des états
    setError(null);
    setSuccess(false);

    if (!email || !message) {
      setError("Veuillez remplir tous les champs");
      toastCopy("Veuillez remplir tous les champs");
      return;
    }

    // Validation basique de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Veuillez entrer un email valide");
      toastCopy("Veuillez entrer un email valide");
      return;
    }

    // Validation longueur du message
    if (message.length < 10) {
      setError("Le message doit contenir au moins 10 caractères");
      toastCopy("Le message doit contenir au moins 10 caractères");
      return;
    }

    try {
      setLoading(true);

      console.log('🚀 Envoi du message de support...', {
        email,
        messageLength: message.length,
        apiUrl: config.API_URL,
      });

      const response = await api.sendSupportMessage({
        email: email,
        message: message,
      });

      console.log('✅ Message envoyé avec succès:', response);

      setSuccess(true);
      toastCopy("Message envoyé avec succès ! Nous vous répondrons sous 24h.");

      // Réinitialiser le formulaire après 2 secondes
      setTimeout(() => {
        setEmail("");
        setMessage("");
        setSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("❌ Erreur envoi message:", err);
      const errorMessage = err.message || "Erreur lors de l'envoi du message. Veuillez réessayer.";
      setError(errorMessage);
      toastCopy("Erreur: " + errorMessage);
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
            {/* Indicateur d'environnement (visible seulement en dev) */}
            {config.isDevelopment && (
              <InfoAlert>
                🔧 Mode développement - API: {config.API_URL}
              </InfoAlert>
            )}

            <Field label="Email">
              <Input
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading || success}
                type="email"
              />
            </Field>

            <Field label="Message">
              <textarea
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                rows={6}
                placeholder="Décrivez votre problème ou votre question en détail (minimum 10 caractères)..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={loading || success}
                maxLength={2000}
              />
              <div className="text-xs text-slate-400 mt-1">
                {message.length}/2000 caractères
              </div>
            </Field>

            {/* Message d'erreur */}
            {error && (
              <ErrorAlert dismissible onDismiss={() => setError(null)}>
                {error}
              </ErrorAlert>
            )}

            {/* Message de succès */}
            {success && (
              <SuccessAlert title="Message envoyé avec succès !">
                Notre équipe vous répondra sous 24h à l'adresse {email}
              </SuccessAlert>
            )}

            <div className="flex gap-2">
              <Button
                onClick={handleSubmit}
                disabled={loading || success}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <Send className="w-4 h-4 mr-2 animate-pulse" />
                    Envoi en cours...
                  </>
                ) : success ? (
                  "✅ Message envoyé"
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer
                  </>
                )}
              </Button>
            </div>

            {/* Informations de contact supplémentaires */}
            <div className="pt-3 border-t border-slate-200">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Mail className="w-3.5 h-3.5" />
                <span>Email direct: support@wordpress-all-in.shop</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader title="FAQ" subtitle="Questions fréquentes" icon={Shield} />
            <div className="p-5 space-y-3 text-sm text-slate-700">
              <FAQ
                q="Puis-je créer plusieurs serveurs ?"
                a="Actuellement, la limite est d'1 serveur WordPress par utilisateur. Contactez le support pour augmenter cette limite."
              />
              <FAQ
                q="Comment accéder à mon WordPress ?"
                a="Après le déploiement, vous recevrez l'URL de votre site ainsi que les identifiants d'administration wp-admin."
              />
              <FAQ
                q="Mon site est-il sécurisé ?"
                a="Oui, tous les sites sont automatiquement sécurisés avec un certificat SSL/TLS via Cloudflare."
              />
              <FAQ
                q="Quel est le délai de réponse du support ?"
                a="Notre équipe s'engage à répondre dans les 24 heures suivant votre demande."
              />
            </div>
          </Card>

          {/* Carte d'information système */}
          <Card>
            <CardHeader title="Informations système" subtitle="Détails techniques" icon={AlertCircle} />
            <div className="p-5 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="font-medium">Environnement:</span>
                <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">
                  {config.ENV}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">API:</span>
                <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-[10px] truncate max-w-[200px]">
                  {config.API_URL}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Domaine:</span>
                <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-[10px]">
                  {config.DOMAIN}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
