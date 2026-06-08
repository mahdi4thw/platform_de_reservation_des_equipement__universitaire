import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    setError('');

    try {
      await login(form);
      navigate('/dashboard');
    } catch (exception) {
      const errors = exception.response?.data?.errors;
      const message = errors ? Object.values(errors).flat().join(' ') : exception.response?.data?.message;
      setError(message || 'Connexion impossible.');
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-sm">
        <Link to="/" aria-label="Retour a la page d accueil">
          <img className="mx-auto mb-5 h-24 w-auto" src="/assets/isb-logo.png" alt="ISB" />
        </Link>
        <form className="rounded border bg-white p-6" onSubmit={submit}>
          <h1 className="text-xl font-semibold">Connexion</h1>
          {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <input className="mt-5 w-full rounded border px-3 py-2" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="mt-3 w-full rounded border px-3 py-2" placeholder="Mot de passe" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="mt-5 w-full rounded bg-[#24539a] px-3 py-2 font-semibold text-white hover:bg-yellow-300 hover:text-[#24539a]">Se connecter</button>
          <Link className="mt-4 block text-center text-sm text-slate-600" to="/register">Creer un compte</Link>
        </form>
      </div>
    </main>
  );
}
