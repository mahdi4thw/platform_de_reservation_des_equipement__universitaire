import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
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

const ROOM_TYPES = [
  { value: 'salle', label: 'Salle' },
  { value: 'amphi', label: 'Amphi' },
  { value: 'laboratoire', label: 'Laboratoire' },
];

const EQUIPMENT_TYPES = [
  { value: 'projecteur', label: 'Projecteur' },
  { value: 'pc', label: 'Ordinateur (PC)' },
  { value: 'mac', label: 'Ordinateur (Mac)' },
  { value: 'tableau_interactif', label: 'Tableau interactif' },
  { value: 'ecran', label: 'Ecran' },
  { value: 'camera', label: 'Camera' },
  { value: 'microphone', label: 'Microphone' },
];

const ROOM_TYPE_VALUES = ROOM_TYPES.map((type) => type.value);

export default function EquipementForm() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const requestedMode = searchParams.get('mode');
  const initialMode = requestedMode === 'salle' ? 'salle' : 'materiel';
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({
    ...initialForm,
    type: initialMode === 'salle' ? 'salle' : '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const isEditing = Boolean(id);
  const isSalleMode = mode === 'salle';
  const itemLabel = isSalleMode ? 'salle' : 'equipement';
  const typeOptions = isSalleMode ? ROOM_TYPES : EQUIPMENT_TYPES;
  const returnPath = isSalleMode ? '/salles' : '/materiels';

  useEffect(() => {
    if (isEditing) {
      getEquipement(id).then(({ data }) => {
        const nextMode = ROOM_TYPE_VALUES.includes(data.type) ? 'salle' : 'materiel';
        setMode(nextMode);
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

  useEffect(() => {
    return () => {
      if (form.photoPreview?.startsWith('blob:')) {
        URL.revokeObjectURL(form.photoPreview);
      }
    };
  }, [form.photoPreview]);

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

      navigate(returnPath);
    } catch (exception) {
      setError(exception.response?.data?.message || `Impossible d enregistrer cette ${itemLabel}.`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded border bg-white p-6">
      <h1 className="text-xl font-semibold">
        {isEditing ? `Modifier ${itemLabel}` : `Nouvelle ${itemLabel}`}
      </h1>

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
              <option value="">Selectionner un type</option>
              {typeOptions.map((type) => (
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
          <button className="rounded bg-[#24539a] px-4 py-2 text-white hover:bg-[#1d467f] disabled:opacity-60" disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
          <button className="rounded border px-4 py-2" type="button" onClick={() => navigate(returnPath)}>
            Annuler
          </button>
        </div>
      </form>
    </section>
  );
}
