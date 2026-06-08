import { formatDateTime } from '../../utils/helpers';
import ReservationStatus from './ReservationStatus.jsx';

export default function CalendarView({ reservations = [] }) {
  return (
    <div className="rounded border bg-white">
      <div className="border-b p-4 font-semibold">Calendrier des reservations</div>
      <div className="divide-y">
        {reservations.map((reservation) => (
          <div key={reservation.id} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="font-medium">{reservation.equipement?.nom || `Equipement #${reservation.equipement_id}`}</p>
              <p className="text-sm text-slate-500">{formatDateTime(reservation.date_debut)} - {formatDateTime(reservation.date_fin)}</p>
            </div>
            <ReservationStatus status={reservation.statut} />
          </div>
        ))}
      </div>
    </div>
  );
}

