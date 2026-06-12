export default function EquipementFilters({ filters, onChange, variant = 'equipements' }) {
  const isSalleFilter = variant === 'salles';

  return (
    <div className={`grid gap-3 rounded border bg-white p-4 ${isSalleFilter ? 'md:grid-cols-3' : 'md:grid-cols-5'}`}>
      {!isSalleFilter && (
        <>
          <input className="rounded border px-3 py-2" placeholder="Recherche" value={filters.search || ''} onChange={(e) => onChange({ ...filters, search: e.target.value })} />
          <select className="rounded border px-3 py-2" value={filters.statut || ''} onChange={(e) => onChange({ ...filters, statut: e.target.value })}>
            <option value="">Tous les statuts</option>
            <option value="disponible">Disponible</option>
            <option value="maintenance">Maintenance</option>
            <option value="hors_service">Hors service</option>
          </select>
        </>
      )}

      <select className="rounded border px-3 py-2" value={filters.etage || ''} onChange={(e) => onChange({ ...filters, etage: e.target.value, localisation: '' })}>
        <option value="">Tous les etages</option>
        <option value="IIT">IIT</option>
        <option value="Etage 1">Etage 1</option>
        <option value="Etage 2">Etage 2</option>
        <option value="Etage 3">Etage 3</option>
        <option value="Rez-de-chaussee">Amphi</option>
      </select>

      <select className="rounded border px-3 py-2" value={filters.reservation || ''} onChange={(e) => onChange({ ...filters, reservation: e.target.value })}>
        <option value="">Reservation</option>
        <option value="reservee">Reservee</option>
        <option value="non_reservee">Non reservee</option>
      </select>
      <button className="rounded border px-3 py-2 text-sm hover:bg-slate-50" type="button" onClick={() => onChange({})}>
        Reinitialiser
      </button>
    </div>
  );
}
