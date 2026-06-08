import { useEffect, useState } from 'react';
import { getReservations } from '../services/reservationService';

export function useReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReservations()
      .then(({ data }) => setReservations(data.data || data))
      .finally(() => setLoading(false));
  }, []);

  return { reservations, loading };
}

