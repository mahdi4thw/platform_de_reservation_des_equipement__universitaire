import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getEquipements } from '../../services/equipementService';
import { createReservation } from '../../services/reservationService';

export default function ReservationForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [equipements, setEquipements] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    equipement_id: searchParams.get('equipement') || '',
    date_debut: '',
    date_fin: '',
    motif: '',
  });
  const salles = equipements.filter((equipement) => ['salle', 'amphi', 'laboratoire'].includes(equipement.type));
  const autresEquipements = equipements.filter((equipement) => !['salle', 'amphi', 'laboratoire'].includes(equipement.type));
  const selectedEquipement = equipements.find((equipement) => String(equipement.id) === String(form.equipement_id));
  const isSelectedSalle = selectedEquipement && ['salle', 'amphi', 'laboratoire'].includes(selectedEquipement.type);

  useEffect(() => {
    getEquipements().then(({ data }) => {
      const items = data.data || data;
      setEquipements(items);

      if (!form.equipement_id && items.length > 0) {
        setForm((current) => ({ ...current, equipement_id: String(items[0].id) }));
      }
    });
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);

    try {
      await createReservation({
        ...form,
        equipement_id: Number(form.equipement_id),
      });
      navigate('/reservations');
    } catch (exception) {
      const errors = exception.response?.data?.errors;
      const message = errors ? Object.values(errors).flat().join(' ') : exception.response?.data?.message;
      setError(message || 'Impossible de creer cette reservation.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded border bg-white p-6">
      <h1 className="text-xl font-semibold">Nouvelle reservation</h1>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <form className="mt-5 grid gap-4" onSubmit={submit}>
        <label className="grid gap-1 text-sm">
          <span className="font-medium">{isSelectedSalle ? 'Nom de salle' : 'Nom du materiel'}</span>
          <select className="rounded border px-3 py-2" value={form.equipement_id} onChange={(e) => setForm({ ...form, equipement_id: e.target.value })} required>
            <option value="">Choisir une salle ou un materiel</option>
            <optgroup label="Salles">
              {salles.map((equipement) => (
                <option key={equipement.id} value={equipement.id}>
                  {equipement.nom}
                </option>
              ))}
            </optgroup>
            {autresEquipements.length > 0 && (
              <optgroup label="Equipements">
                {autresEquipements.map((equipement) => (
                  <option key={equipement.id} value={equipement.id}>
                    {equipement.nom}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Date et heure debut</span>
          <input className="rounded border px-3 py-2" type="datetime-local" value={form.date_debut} onChange={(e) => setForm({ ...form, date_debut: e.target.value })} required />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Date et heure fin</span>
          <input className="rounded border px-3 py-2" type="datetime-local" value={form.date_fin} onChange={(e) => setForm({ ...form, date_fin: e.target.value })} required />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Motif</span>
          <textarea className="min-h-24 rounded border px-3 py-2" placeholder="Ex: cours BD, TP reseaux, reunion..." value={form.motif} onChange={(e) => setForm({ ...form, motif: e.target.value })} required />
        </label>

        <button className="rounded bg-[#24539a] px-4 py-2 text-white hover:bg-[#1d467f] disabled:opacity-60" disabled={saving}>
          {saving ? 'Envoi...' : 'Envoyer'}
        </button>
      </form>
    </section>
  );
}
