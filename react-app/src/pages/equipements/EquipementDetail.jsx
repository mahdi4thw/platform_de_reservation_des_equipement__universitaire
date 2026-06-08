import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getEquipement } from '../../services/equipementService';
import Badge from '../../components/ui/Badge.jsx';

export default function EquipementDetail() {
  const { id } = useParams();
  const [equipement, setEquipement] = useState(null);

  useEffect(() => {
    getEquipement(id).then(({ data }) => setEquipement(data));
  }, [id]);

  if (!equipement) return <p>Chargement...</p>;

  return (
    <section className="rounded border bg-white p-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{equipement.nom}</h1>
          <p className="mt-2 text-slate-500">{equipement.localisation}</p>
        </div>
        <Badge value={equipement.statut} />
      </div>
      <p className="mt-6">{equipement.description}</p>
      <Link className="mt-6 inline-block rounded bg-slate-900 px-4 py-2 text-white" to={`/reservations/nouveau?equipement=${equipement.id}`}>Reserver</Link>
    </section>
  );
}

