import { useState } from 'react';
import { sendMessage } from '../../services/contactService';

export default function Footer() {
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
      setTimeout(() => setError(''), 5000);
    } finally {
      setSending(false);
    }
  }

  return (
    <footer className="bg-[#24539a] px-6 py-12 text-white lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Contact Info Section */}
          <div>
            <h2 className="mb-6 text-2xl font-bold">Contactez-nous</h2>
            
            <div className="mb-6">
              <h3 className="mb-2 font-semibold">Numéro de téléphone</h3>
              <p className="text-white/90">+216 74 248 222</p>
              <p className="text-white/90">+216 70 282 610</p>
              <p className="text-white/90">+216 58 344 994</p>
            </div>

            <div className="mb-6">
              <h3 className="mb-2 font-semibold">Adresse e-mail</h3>
              <a href="mailto:info@isb.ens.tn" className="text-white/90 hover:text-yellow-300">
                info@isb.ens.tn
              </a>
            </div>

            <div className="mb-6">
              <h3 className="mb-2 font-semibold">Adresse postale</h3>
              <p className="text-white/90 text-sm">
                Route de Tunis Km 10,<br />
                Cité El Ons Technopôle de Sfax
              </p>
            </div>
          </div>

          {/* Contact Form Section */}
          <div>
            <h3 className="mb-4 text-xl font-bold">Envoyer un message</h3>
            
            {success && (
              <div className="mb-4 rounded-lg bg-green-500/20 p-3 text-sm text-green-200">
                ✅ Message envoyé avec succès !
              </div>
            )}

            {error && (
              <div className="mb-4 rounded-lg bg-red-500/20 p-3 text-sm text-red-200">
                ❌ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid gap-3">
              <input
                type="text"
                required
                placeholder="Nom"
                value={form.nom}
                onChange={(e) => updateField('nom', e.target.value)}
                className="rounded-lg border-0 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none"
              />

              <input
                type="email"
                required
                placeholder="Email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="rounded-lg border-0 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none"
              />

              <input
                type="text"
                required
                placeholder="Sujet"
                value={form.sujet}
                onChange={(e) => updateField('sujet', e.target.value)}
                className="rounded-lg border-0 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none"
              />

              <textarea
                required
                placeholder="Message"
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                className="min-h-24 rounded-lg border-0 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none"
              />

              <button
                type="submit"
                disabled={sending}
                className="rounded-full bg-yellow-300 px-6 py-2 font-bold text-[#24539a] hover:bg-white disabled:opacity-60"
              >
                {sending ? 'Envoi...' : 'Envoyer'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-6 text-center text-sm text-white/70">
          <p>&copy; 2026 International School of Business. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

