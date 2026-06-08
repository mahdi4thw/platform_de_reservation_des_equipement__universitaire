import { useState } from 'react';
import { Link } from 'react-router-dom';
import EquipementCard from '../../components/equipements/EquipementCard.jsx';
import EquipementFilters from '../../components/equipements/EquipementFilters.jsx';
import { useEquipements } from '../../hooks/useEquipements';
import { useAuth } from '../../hooks/useAuth';
import { deleteEquipement } from '../../services/equipementService';

export default function EquipementList() {
  const [filters, setFilters] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);
  const { user } = useAuth();
  const { equipements, loading } = useEquipements({ ...filters, _refresh: refreshKey });
  const canManage = user?.role === 'admin';
  const salles = equipements.filter((equipement) => ['salle', 'amphi', 'laboratoire'].includes(equipement.type));

  async function handleDelete(id) {
    if (!window.confirm('Supprimer cet equipement ?')) return;
    await deleteEquipement(id);
    setRefreshKey((value) => value + 1);
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">Salles</h1>
          <p className="text-sm text-slate-500">Liste et gestion des salles reservables.</p>
        </div>
        {canManage && (
          <Link className="rounded bg-[#24539a] px-4 py-2 text-sm text-white font-medium hover:bg-yellow-300 hover:text-[#24539a]" to="/equipements/nouveau">
            Ajouter une salle
          </Link>
        )}
      </div>
      <EquipementFilters filters={filters} onChange={setFilters} />
      {loading && <p>Chargement...</p>}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Salles</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {salles.map((equipement) => (
            <EquipementCard
              key={`${equipement.id}-${refreshKey}`}
              equipement={equipement}
              canEdit={canManage}
              canDelete={canManage}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>
    </section>
  );
}
