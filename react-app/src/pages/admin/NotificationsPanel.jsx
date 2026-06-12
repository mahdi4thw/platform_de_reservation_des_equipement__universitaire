import { useEffect, useState } from 'react';
import { useNotifications } from '../../hooks/useNotifications';
import Spinner from '../../components/ui/Spinner.jsx';
import { confirmReservation, rejectReservation } from '../../services/reservationService';
import { markContactMessageAsRead } from '../../services/contactService';

export default function NotificationsPanel() {
  const { reservations: initialReservations, messages: initialMessages, loading } = useNotifications();
  const [reservations, setReservations] = useState(initialReservations);
  const [messages, setMessages] = useState(initialMessages);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const count = reservations.length + messages.length;

  useEffect(() => {
    setReservations(initialReservations);
  }, [initialReservations]);

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  async function handleConfirm(id) {
    setError('');
    setSuccess('');

    try {
      await confirmReservation(id);
      setReservations((prev) => prev.filter((reservation) => reservation.id !== id));
      setSuccess('Reservation confirmee');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la confirmation');
    }
  }

  async function handleReject(id) {
    const comment = prompt('Motif du rejet:');
    if (!comment) return;

    setError('');
    setSuccess('');

    try {
      await rejectReservation(id, { commentaire_admin: comment });
      setReservations((prev) => prev.filter((reservation) => reservation.id !== id));
      setSuccess('Reservation rejetee');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du rejet');
    }
  }

  async function handleMarkMessageAsRead(id) {
    setError('');
    setSuccess('');

    try {
      await markContactMessageAsRead(id);
      setMessages((prev) => prev.filter((message) => message.id !== id));
      setSuccess('Message marque comme lu');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la mise a jour du message');
    }
  }

  if (loading) return <div className="grid min-h-[calc(100vh-180px)] place-items-center p-4"><Spinner /></div>;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Notifications</h1>
        <p className="text-sm text-slate-500">
          {count} notification{count > 1 ? 's' : ''} en attente
        </p>
      </div>

      {error && (
        <div className="rounded border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded border border-green-200 bg-green-50 p-4 text-green-700">
          {success}
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Messages contact</h2>

        {messages.length === 0 ? (
          <div className="rounded border bg-white p-6 text-center text-slate-500">
            Aucun nouveau message contact
          </div>
        ) : (
          messages.map((message) => (
            <article key={message.id} className="rounded border bg-white p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-lg font-semibold">{message.sujet}</p>
                  <p className="text-sm text-slate-600">
                    De: <span className="font-medium">{message.nom}</span> ({message.email})
                  </p>
                  <p className="mt-3 whitespace-pre-line text-sm text-slate-700">{message.message}</p>
                </div>

                <button
                  onClick={() => handleMarkMessageAsRead(message.id)}
                  className="rounded bg-[#24539a] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1d467f]"
                  type="button"
                >
                  Marquer comme lu
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Demandes de reservation</h2>

        {reservations.length === 0 ? (
          <div className="rounded border bg-white p-6 text-center text-slate-500">
            Aucune demande en attente de validation
          </div>
        ) : (
          reservations.map((reservation) => (
            <article key={reservation.id} className="rounded border bg-white p-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <p className="text-lg font-semibold">{reservation.equipement?.nom}</p>
                  <p className="text-sm text-slate-600">
                    Demandeur: <span className="font-medium">{reservation.user?.name}</span>
                  </p>
                  <p className="text-sm text-slate-600">
                    Email: <span className="font-medium">{reservation.user?.email}</span>
                  </p>
                  <p className="text-sm text-slate-600">
                    Departement: <span className="font-medium">{reservation.user?.departement || '-'}</span>
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-600">
                    Dates:
                    <span className="block font-medium">
                      {new Date(reservation.date_debut).toLocaleDateString('fr-FR')} &rarr;{' '}
                      {new Date(reservation.date_fin).toLocaleDateString('fr-FR')}
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    Horaires:
                    <span className="block font-medium">
                      {reservation.heure_debut} - {reservation.heure_fin}
                    </span>
                  </p>
                </div>
              </div>

              {reservation.raison && (
                <div className="mt-3 border-t pt-3">
                  <p className="text-sm font-semibold text-slate-700">Raison:</p>
                  <p className="text-sm text-slate-600">{reservation.raison}</p>
                </div>
              )}

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleConfirm(reservation.id)}
                  className="rounded bg-green-600 px-4 py-2 font-medium text-white transition-colors hover:bg-green-700"
                  type="button"
                >
                  Confirmer
                </button>
                <button
                  onClick={() => handleReject(reservation.id)}
                  className="rounded bg-red-600 px-4 py-2 font-medium text-white transition-colors hover:bg-red-700"
                  type="button"
                >
                  Rejeter
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
