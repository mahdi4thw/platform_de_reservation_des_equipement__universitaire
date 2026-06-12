import { useEffect, useState } from 'react';
import { createCategorie, deleteCategorie, getCategories, updateCategorie } from '../../services/categorieService';

const emptyForm = { libelle: '', description: '' };

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  function loadCategories() {
    getCategories().then(({ data }) => setCategories(data));
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError('');

    try {
      if (editingId) {
        await updateCategorie(editingId, form);
      } else {
        await createCategorie(form);
      }
      setForm(emptyForm);
      setEditingId(null);
      loadCategories();
    } catch (exception) {
      setError(exception.response?.data?.message || 'Operation impossible.');
    }
  }

  async function remove(id) {
    if (!window.confirm('Supprimer cette categorie ?')) return;
    await deleteCategorie(id);
    loadCategories();
  }

  function edit(categorie) {
    setEditingId(categorie.id);
    setForm({
      libelle: categorie.libelle || '',
      description: categorie.description || '',
    });
  }

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold">Gestion des categories</h1>
        <p className="text-sm text-slate-500">Ajouter, modifier et supprimer les familles d equipements.</p>
      </div>

      <form className="grid gap-3 rounded border bg-white p-4 md:grid-cols-[1fr_2fr_auto]" onSubmit={submit}>
        <input className="rounded border px-3 py-2" placeholder="Libelle" value={form.libelle} onChange={(e) => setForm({ ...form, libelle: e.target.value })} required />
        <input className="rounded border px-3 py-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="rounded bg-[#24539a] px-4 py-2 text-white hover:bg-[#1d467f]">{editingId ? 'Modifier' : 'Ajouter'}</button>
        {error && <p className="text-sm text-red-700 md:col-span-3">{error}</p>}
      </form>

      <div className="overflow-hidden rounded border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3">Libelle</th>
              <th className="p-3">Description</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {categories.map((categorie) => (
              <tr key={categorie.id}>
                <td className="p-3 font-medium">{categorie.libelle}</td>
                <td className="p-3 text-slate-600">{categorie.description || '-'}</td>
                <td className="space-x-2 p-3 text-right">
                  <button className="rounded border px-3 py-1" onClick={() => edit(categorie)}>Modifier</button>
                  <button className="rounded border border-red-200 px-3 py-1 text-red-700" onClick={() => remove(categorie.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
