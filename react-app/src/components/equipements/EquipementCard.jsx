import { Link } from 'react-router-dom';
import Badge from '../ui/Badge.jsx';
import { formatDateTime } from '../../utils/helpers';

export default function EquipementCard({ equipement, canEdit = false, canDelete = false, onDelete }) {
  const activeReservations = equipement.reservations || [];
  const isReserved = activeReservations.length > 0;
  const imageUrl = equipement.image || equipement.photo;
  const isSalle = ['salle', 'amphi', 'laboratoire'].includes(equipement.type);
  const basePath = isSalle ? '/salles' : '/materiels';

  return (
    <article className="group overflow-hidden rounded border bg-white shadow">
      <Link to={`${basePath}/${equipement.id}`} className="block hover:text-slate-700">
        <div className="bg-[#24539a] p-4 text-white transition-colors group-hover:bg-yellow-300 group-hover:text-[#24539a]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt={equipement.nom}
                  className="h-16 w-16 flex-none rounded border border-white/30 bg-white object-cover"
                />
              )}
              <div className="min-w-0">
                <h3 className="truncate font-semibold">{equipement.nom}</h3>
                <p className="mt-1 text-sm text-white/80 group-hover:text-[#24539a]/80">{equipement.localisation}</p>
              </div>
            </div>
            <Badge value={isReserved ? 'en_attente' : equipement.statut}>
              {isReserved ? 'Reservee' : 'Disponible'}
            </Badge>
          </div>
          <p className="mt-3 text-sm text-white/85 group-hover:text-[#24539a]/85">{equipement.type}</p>
        </div>
        <div className="m-4 rounded bg-slate-50 p-3 text-sm">
          <p className="font-medium text-slate-700">Horaires</p>
          {isReserved ? (
            <ul className="mt-2 space-y-1 text-slate-600">
              {activeReservations.map((reservation) => (
                <li key={reservation.id}>
                  {formatDateTime(reservation.date_debut)} - {formatDateTime(reservation.date_fin)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-emerald-700">Aucune reservation a venir</p>
          )}
        </div>
      </Link>
      {(canEdit || canDelete) && (
        <div className="mx-4 mb-4 flex gap-2 border-t pt-3">
          {canEdit && <Link className="rounded border px-3 py-2 text-sm hover:bg-slate-50" to={`${basePath}/${equipement.id}/modifier`}>Modifier</Link>}
          {canDelete && <button className="rounded border border-red-200 px-3 py-2 text-sm text-red-700 hover:bg-red-50" onClick={() => onDelete?.(equipement.id)}>Supprimer</button>}
        </div>
      )}
    </article>
  );
}
