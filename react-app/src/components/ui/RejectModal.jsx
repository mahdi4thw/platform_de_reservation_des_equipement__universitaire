import { useState } from 'react';
import Modal from './Modal';

export default function RejectModal({ open, onClose, onConfirm, loading }) {
  const [reason, setReason] = useState('');

  function handleSubmit() {
    if (!reason.trim()) {
      alert('Veuillez entrer un motif');
      return;
    }
    onConfirm(reason);
    setReason('');
  }

  return (
    <Modal open={open} title="Rejeter la réservation" onClose={onClose}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Motif du rejet
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Entrez le motif du rejet..."
            className="w-full rounded border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            rows="4"
          />
        </div>
        <div className="flex gap-2 justify-end pt-4">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="rounded bg-orange-600 px-4 py-2 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
          >
            {loading ? 'Traitement...' : 'Rejeter'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
