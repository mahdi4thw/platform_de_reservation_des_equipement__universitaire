import { useEffect, useState } from 'react';
import Badge from '../../components/ui/Badge.jsx';
import { createUser, deleteUser, getUsers, updateUser } from '../../services/userService';

const emptyForm = {
  name: '',
  email: '',
  password: '',
  role: 'professeur',
  departement: '',
  is_active: true,
};

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  function loadUsers() {
    getUsers().then(({ data }) => setUsers(data));
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError('');

    const payload = { ...form };
    if (editingId && !payload.password) delete payload.password;

    try {
      if (editingId) {
        await updateUser(editingId, payload);
      } else {
        await createUser(payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      loadUsers();
    } catch (exception) {
      setError(exception.response?.data?.message || 'Operation impossible.');
    }
  }

  function edit(user) {
    setEditingId(user.id);
    setForm({
      name: user.name || '',
      email: user.email || '',
      password: '',
      role: user.role || 'professeur',
      departement: user.departement || '',
      is_active: Boolean(user.is_active),
    });
  }

  async function remove(id) {
    if (!window.confirm('Supprimer cet utilisateur ?')) return;
    await deleteUser(id);
    loadUsers();
  }

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold">Gestion des utilisateurs</h1>
        <p className="text-sm text-slate-500">Creer les comptes admin, professeur et staff.</p>
      </div>

      <form className="grid gap-3 rounded border bg-white p-4 md:grid-cols-3" onSubmit={submit}>
        <input className="rounded border px-3 py-2" placeholder="Nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="rounded border px-3 py-2" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="rounded border px-3 py-2" placeholder={editingId ? 'Nouveau mot de passe' : 'Mot de passe'} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required={!editingId} />
        <select className="rounded border px-3 py-2" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="admin">Admin</option>
          <option value="professeur">Professeur</option>
          <option value="staff">Staff</option>
        </select>
        <input className="rounded border px-3 py-2" placeholder="Departement" value={form.departement} onChange={(e) => setForm({ ...form, departement: e.target.value })} />
        <label className="flex items-center gap-2 rounded border px-3 py-2 text-sm">
          <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
          Actif
        </label>
        {error && <p className="text-sm text-red-700 md:col-span-3">{error}</p>}
        <div className="flex gap-2 md:col-span-3">
          <button className="rounded bg-[#24539a] px-4 py-2 text-white hover:bg-[#1d467f]">{editingId ? 'Modifier' : 'Ajouter'}</button>
          {editingId && <button className="rounded border px-4 py-2" type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Annuler</button>}
        </div>
      </form>

      <div className="overflow-hidden rounded border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3">Nom</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Departement</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="p-3 font-medium">{user.name}</td>
                <td className="p-3 text-slate-600">{user.email}</td>
                <td className="p-3"><Badge value={user.role}>{user.role}</Badge></td>
                <td className="p-3 text-slate-600">{user.departement || '-'}</td>
                <td className="space-x-2 p-3 text-right">
                  <button className="rounded border px-3 py-1" onClick={() => edit(user)}>Modifier</button>
                  <button className="rounded border border-red-200 px-3 py-1 text-red-700" onClick={() => remove(user.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
