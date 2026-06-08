import { useEffect, useState } from 'react';
import { getPendingReservations } from '../services/reservationService';
import { getContactMessages } from '../services/contactService';

export function useNotifications() {
  const [reservations, setReservations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    function fetchNotifications() {
      Promise.all([getPendingReservations(), getContactMessages({ unread: 1 })])
        .then(([reservationsResponse, messagesResponse]) => {
          if (!isMounted) return;
          setReservations(reservationsResponse.data.data || reservationsResponse.data);
          setMessages(messagesResponse.data.data || messagesResponse.data);
        })
        .catch(() => {
          if (!isMounted) return;
          setReservations([]);
          setMessages([]);
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    }

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 15000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return {
    notifications: [...messages, ...reservations],
    reservations,
    messages,
    loading,
    count: reservations.length + messages.length,
  };
}
