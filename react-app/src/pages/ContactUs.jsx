import { useState } from 'react';
import { sendMessage } from '../services/contactService';

export default function ContactUs() {
  const [form, setForm] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError('');
    setSuccess(false);

    try {
      await sendMessage(form);
      setSuccess(true);
      setForm({ nom: '', email: '', sujet: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (exception) {
      setError(exception.response?.data?.message || 'Erreur lors de l\'envoi du message.');
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 py-12">
      <section className="mx-auto max-w-2xl px-6">
        <div className="rounded-lg border bg-white p-8 shadow-md">
          <h1 className="mb-2 text-3xl font-bold text-[#24539a]">Nous contacter</h1>
          <p className="mb-8 text-slate-600">
            Vous avez une question ou une suggestion ? N'hésitez pas à nous envoyer un message.
          </p>

          {success && (
            <div className="mb-6 rounded-lg bg-green-50 p-4 text-green-700">
              ✅ Votre message a été envoyé avec succès ! L'administrateur vous répondra bientôt.
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-lg bg-red-50 p-4 text-red-700">
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-6">
            <label className="grid gap-2 text-sm">
              <span className="font-semibold text-slate-900">Nom complet</span>
              <input
                type="text"
                required
                value={form.nom}
                onChange={(e) => updateField('nom', e.target.value)}
                className="rounded-lg border border-slate-300 px-4 py-2 focus:border-[#24539a] focus:outline-none"
                placeholder="Votre nom"
              />
            </label>

            <label className="grid gap-2 text-sm">
              <span className="font-semibold text-slate-900">Email</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="rounded-lg border border-slate-300 px-4 py-2 focus:border-[#24539a] focus:outline-none"
                placeholder="votre.email@example.com"
              />
            </label>

            <label className="grid gap-2 text-sm">
              <span className="font-semibold text-slate-900">Sujet</span>
              <input
                type="text"
                required
                value={form.sujet}
                onChange={(e) => updateField('sujet', e.target.value)}
                className="rounded-lg border border-slate-300 px-4 py-2 focus:border-[#24539a] focus:outline-none"
                placeholder="Sujet de votre message"
              />
            </label>

            <label className="grid gap-2 text-sm">
              <span className="font-semibold text-slate-900">Message</span>
              <textarea
                required
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                className="min-h-40 rounded-lg border border-slate-300 px-4 py-2 focus:border-[#24539a] focus:outline-none"
                placeholder="Votre message..."
              />
            </label>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={sending}
                className="rounded-lg bg-[#24539a] px-6 py-2 font-semibold text-white hover:bg-[#1d467f] disabled:opacity-60"
              >
                {sending ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>
              <a
                href="/"
                className="rounded-lg border border-slate-300 px-6 py-2 font-semibold text-slate-900 hover:bg-slate-100"
              >
                Annuler
              </a>
            </div>
          </form>

          <div className="mt-8 border-t pt-6">
            <h2 className="mb-4 text-lg font-semibold text-[#24539a]">Coordonnées</h2>
            <div className="grid gap-4 text-sm">
              <div>
                <p className="font-semibold text-slate-900">Téléphone</p>
                <p className="text-slate-600">+216 74 248 222</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <a href="mailto:info@isb.ens.tn" className="text-[#24539a] hover:underline">
                  info@isb.ens.tn
                </a>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Adresse</p>
                <p className="text-slate-600">Route de Tunis Km 10, Cité El Ons Technopôle de Sfax</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
