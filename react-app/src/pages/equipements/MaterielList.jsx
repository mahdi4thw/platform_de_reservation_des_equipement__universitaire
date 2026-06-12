import { useState } from 'react';
import { Link } from 'react-router-dom';
import EquipementCard from '../../components/equipements/EquipementCard.jsx';
import EquipementFilters from '../../components/equipements/EquipementFilters.jsx';
import Spinner from '../../components/ui/Spinner.jsx';
import { useAuth } from '../../hooks/useAuth';
import { useEquipements } from '../../hooks/useEquipements';
import { deleteEquipement } from '../../services/equipementService';

export default function MaterielList() {
  const [filters, setFilters] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);
  const { user } = useAuth();
  const { equipements, loading } = useEquipements({ ...filters, _refresh: refreshKey });
  const canManage = user?.role === 'admin';
  const materiels = equipements.filter((equipement) => !['salle', 'amphi', 'laboratoire'].includes(equipement.type));

  async function handleDelete(id) {
    if (!window.confirm('Supprimer cet equipement ?')) return;
    await deleteEquipement(id);
    setRefreshKey((value) => value + 1);
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">Equipements</h1>
          <p className="text-sm text-slate-500">Materiel et ressources hors salles.</p>
        </div>
        {canManage && (
          <Link className="rounded bg-[#24539a] px-4 py-2 text-sm text-white font-medium hover:bg-yellow-300 hover:text-[#24539a]" to="/materiels/nouveau?mode=materiel">
            Ajouter un equipement
          </Link>
        )}
      </div>

      <EquipementFilters filters={filters} onChange={setFilters} />
      {loading && <div className="grid min-h-[calc(100vh-260px)] place-items-center"><Spinner /></div>}

      {materiels.length === 0 ? (
        <div className="rounded border bg-white p-4 text-sm text-slate-500">Aucun equipement hors salle pour le moment.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {materiels.map((equipement) => (
            <EquipementCard
              key={`${equipement.id}-${refreshKey}`}
              equipement={equipement}
              canEdit={canManage}
              canDelete={canManage}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
