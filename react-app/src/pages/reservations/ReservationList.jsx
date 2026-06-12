import { useState } from 'react';
import ReservationStatus from '../../components/reservations/ReservationStatus.jsx';
import Spinner from '../../components/ui/Spinner.jsx';
import { useReservations } from '../../hooks/useReservations';
import { cancelReservation } from '../../services/reservationService';

export default function ReservationList() {
  const { reservations, loading } = useReservations();
  const [canceling, setCanceling] = useState(null);

  const handleCancel = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
      return;
    }
    
    try {
      setCanceling(id);
      await cancelReservation(id);
      window.location.reload();
    } catch (error) {
      alert('Erreur lors de l\'annulation : ' + error.message);
      setCanceling(null);
    }
  };

  if (loading) return <div className="grid min-h-[calc(100vh-180px)] place-items-center"><Spinner /></div>;

  return (
    <section className="rounded border bg-white">
      <div className="border-b p-4">
        <h1 className="font-semibold">Reservations</h1>
      </div>
      <div className="divide-y">
        {reservations.map((reservation) => (
          <div key={reservation.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium">{reservation.equipement?.nom}</p>
              <p className="text-sm text-slate-500">{reservation.date_debut} - {reservation.date_fin}</p>
            </div>
            <div className="flex items-center gap-3">
              <ReservationStatus status={reservation.statut} />
              {reservation.statut === 'en_attente' && (
                <button
                  onClick={() => handleCancel(reservation.id)}
                  disabled={canceling === reservation.id}
                  className="rounded bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:bg-red-300"
                >
                  {canceling === reservation.id ? 'Annulation...' : 'Annuler'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
