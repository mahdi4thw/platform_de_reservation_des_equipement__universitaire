import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createEquipement, getEquipement, updateEquipement } from '../../services/equipementService';

const initialForm = {
  nom: '',
  type: '',
  localisation: '',
  statut: 'disponible',
  description: '',
  photo: null,
  photoPreview: '',
};

const EQUIPMENT_TYPES = [
  { value: 'projecteur', label: 'Projecteur' },
  { value: 'pc', label: 'Ordinateur (PC)' },
  { value: 'mac', label: 'Ordinateur (Mac)' },
  { value: 'tableau_interactif', label: 'Tableau interactif' },
  { value: 'ecran', label: 'Écran' },
  { value: 'camera', label: 'Caméra' },
  { value: 'microphone', label: 'Microphone' },
];

export default function EquipementForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const isEditing = Boolean(id);

  useEffect(() => {
    if (isEditing) {
      getEquipement(id).then(({ data }) => {
        setForm({
          nom: data.nom || '',
          type: data.type || '',
          localisation: data.localisation || '',
          statut: data.statut || 'disponible',
          description: data.description || '',
          photo: null,
          photoPreview: data.image || data.photo || '',
        });
      });
    }
  }, [id, isEditing]);

  // nettoyage preview objectURL
  useEffect(() => () => form.photoPreview && URL.revokeObjectURL(form.photoPreview), [form.photoPreview]);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      setForm((current) => ({
        ...current,
        photo: file,
        photoPreview: URL.createObjectURL(file),
      }));
    }
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');

    const formData = new FormData();
    formData.append('nom', form.nom);
    formData.append('type', form.type);
    formData.append('localisation', form.localisation);
    formData.append('statut', form.statut);
    formData.append('description', form.description);
    if (form.photo) {
      formData.append('photo', form.photo);
    }

    try {
      if (isEditing) {
        await updateEquipement(id, formData);
      } else {
        await createEquipement(formData);
      }
      navigate('/equipements');
    } catch (exception) {
      setError(exception.response?.data?.message || 'Impossible d enregistrer cet equipement.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded border bg-white p-6">
      <h1 className="text-xl font-semibold">{isEditing ? 'Modifier equipement' : 'Nouvel equipement'}</h1>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <form className="mt-5 grid gap-4" onSubmit={submit}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Nom</span>
            <input className="rounded border px-3 py-2" value={form.nom} onChange={(e) => updateField('nom', e.target.value)} required />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Type</span>
            <select className="rounded border px-3 py-2" value={form.type} onChange={(e) => updateField('type', e.target.value)} required>
              <option value="">Sélectionner un type</option>
              {EQUIPMENT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Localisation</span>
            <input className="rounded border px-3 py-2" value={form.localisation} onChange={(e) => updateField('localisation', e.target.value)} required />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Statut</span>
            <select className="rounded border px-3 py-2" value={form.statut} onChange={(e) => updateField('statut', e.target.value)}>
              <option value="disponible">Disponible</option>
              <option value="maintenance">Maintenance</option>
              <option value="hors_service">Hors service</option>
            </select>
          </label>
        </div>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Description</span>
          <textarea className="min-h-28 rounded border px-3 py-2" value={form.description} onChange={(e) => updateField('description', e.target.value)} />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Photo</span>
          <div className="flex gap-4">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="rounded border px-3 py-2"
            />
            {form.photoPreview && (
              <img src={form.photoPreview} alt="Preview" className="h-24 w-24 rounded border object-cover" />
            )}
          </div>
        </label>

        <div className="flex gap-3">
          <button className="rounded bg-slate-900 px-4 py-2 text-white disabled:opacity-60" disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
          <button className="rounded border px-4 py-2" type="button" onClick={() => navigate('/equipements')}>Annuler</button>
        </div>
      </form>
    </section>
  );
}
