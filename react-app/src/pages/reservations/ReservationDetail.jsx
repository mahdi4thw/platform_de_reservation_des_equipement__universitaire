import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReservationStatus from '../../components/reservations/ReservationStatus.jsx';
import RejectModal from '../../components/ui/RejectModal.jsx';
import Spinner from '../../components/ui/Spinner.jsx';
import { getReservation, confirmReservation, rejectReservation, cancelReservation } from '../../services/reservationService';
import { useAuth } from '../../hooks/useAuth';
import { formatDateTime } from '../../utils/helpers';

export default function ReservationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);

  useEffect(() => {
    getReservation(id)
      .then(({ data }) => setReservation(data))
      .finally(() => setLoading(false));
  }, [id]);

  const isAdmin = user?.role === 'admin';
  const canCancel = reservation?.user_id === user?.id && reservation?.statut === 'en_attente';
  const canConfirm = isAdmin && reservation?.statut === 'en_attente';
  const canReject = isAdmin && reservation?.statut === 'en_attente';
  const canDelete = isAdmin;

  async function handleConfirm() {
    setActionLoading(true);
    setError('');
    try {
      await confirmReservation(id);
      setSuccess('Réservation confirmée');
      getReservation(id).then(({ data }) => setReservation(data));
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la confirmation');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleRejectSubmit(reason) {
    setActionLoading(true);
    setError('');
    setShowRejectModal(false);
    try {
      await rejectReservation(id, { commentaire_admin: reason });
      setSuccess('Réservation rejetée');
      getReservation(id).then(({ data }) => setReservation(data));
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du rejet');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleCancel() {
    if (!window.confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) return;

    setActionLoading(true);
    setError('');
    try {
      await cancelReservation(id);
      setSuccess('Réservation annulée');
      setTimeout(() => navigate('/reservations'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'annulation');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette réservation ?')) return;

    setActionLoading(true);
    setError('');
    try {
      // Utiliser la méthode delete de la réservation
      const response = await fetch(`/api/v1/reservations/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (!response.ok) throw new Error('Erreur de suppression');
      setSuccess('Réservation supprimée');
      setTimeout(() => navigate('/reservations'), 2000);
    } catch (err) {
      setError(err.message || 'Erreur lors de la suppression');
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) return <div className="grid min-h-[calc(100vh-180px)] place-items-center"><Spinner /></div>;
  if (!reservation) return <p>Réservation non trouvée</p>;

  return (
    <section className="space-y-4">
      {error && <div className="rounded bg-red-50 p-4 text-red-700 border border-red-200">{error}</div>}
      {success && <div className="rounded bg-green-50 p-4 text-green-700 border border-green-200">{success}</div>}

      <div className="rounded border bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-xl font-semibold">{reservation.equipement?.nom}</h1>
            <p className="mt-2 text-slate-500">{formatDateTime(reservation.date_debut)} - {formatDateTime(reservation.date_fin)}</p>
            <p className="mt-3 text-sm text-slate-600">Demandeur: <span className="font-medium">{reservation.user?.name}</span></p>
            <p className="mt-1 text-sm text-slate-600">Email: <span className="font-medium">{reservation.user?.email}</span></p>
          </div>
          <ReservationStatus status={reservation.statut} />
        </div>
        <p className="mt-5">{reservation.motif}</p>
        {reservation.commentaire_admin && <p className="mt-4 rounded bg-slate-100 p-3 text-sm"><strong>Commentaire admin:</strong> {reservation.commentaire_admin}</p>}

        <div className="mt-6 flex flex-wrap gap-2">
          {canConfirm && (
            <button
              onClick={handleConfirm}
              disabled={actionLoading}
              className="rounded bg-green-600 px-4 py-2 text-white font-medium hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Confirmer
            </button>
          )}
          {canReject && (
            <button
              onClick={() => setShowRejectModal(true)}
              disabled={actionLoading}
              className="rounded bg-orange-600 px-4 py-2 text-white font-medium hover:bg-orange-700 disabled:opacity-50 transition-colors"
            >
              Rejeter
            </button>
          )}
          {canCancel && (
            <button
              onClick={handleCancel}
              disabled={actionLoading}
              className="rounded bg-yellow-600 px-4 py-2 text-white font-medium hover:bg-yellow-700 disabled:opacity-50 transition-colors"
            >
              Annuler ma réservation
            </button>
          )}
          {canDelete && (
            <button
              onClick={handleDelete}
              disabled={actionLoading}
              className="rounded bg-red-600 px-4 py-2 text-white font-medium hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              Supprimer
            </button>
          )}
        </div>
      </div>

      <RejectModal 
        open={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onConfirm={handleRejectSubmit}
        loading={actionLoading}
      />
    </section>
  );
}
