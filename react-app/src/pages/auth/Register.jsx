import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', departement: '', password: '', password_confirmation: '' });

  async function submit(event) {
    event.preventDefault();
    await register(form);
    navigate('/dashboard');
  }

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md">
        <Link to="/" aria-label="Retour a la page d accueil">
        <img className="mx-auto mb-5 h-24 w-auto" src="/assets/isb-logo.png" alt="ISB"/>
        </Link>
        <form className="rounded border bg-white p-6" onSubmit={submit}>
          <h1 className="text-xl font-semibold">Inscription</h1>
          {Object.keys(form).map((field) => (
            <input key={field} className="mt-3 w-full rounded border px-3 py-2" placeholder={field} type={field.includes('password') ? 'password' : 'text'} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} />
          ))}
          <button className="mt-5 w-full rounded bg-[#24539a] px-3 py-2 font-semibold text-white hover:bg-yellow-300 hover:text-[#24539a]">Creer le compte</button>
        </form>
      </div>
    </main>
  );
}
