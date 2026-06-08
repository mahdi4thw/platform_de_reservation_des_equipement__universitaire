import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNotifications } from '../../hooks/useNotifications';
import NotificationBadge from './NotificationBadge';

export default function NotificationDropdown() {
  const { reservations, messages, loading, count } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  if (loading) {
    return (
      <div className="relative">
        <button className="rounded p-2 hover:bg-white/10" type="button" aria-label="Notifications">
          <span className="text-xl">🔔</span>
        </button>
      </div>
    );
  }

  const recentNotifications = [
    ...messages.map((message) => ({ ...message, type: 'message' })),
    ...reservations.map((reservation) => ({ ...reservation, type: 'reservation' })),
  ].slice(0, 3);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="relative rounded p-2 transition-colors hover:bg-white/10"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        aria-label="Notifications"
      >
        <span className="text-xl">🔔</span>
        <NotificationBadge count={count} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded border border-white/20 bg-[#1d467f] shadow-lg">
          <div className="border-b border-white/20 p-4">
            <h3 className="font-semibold text-white">Notifications ({count})</h3>
          </div>

          {recentNotifications.length > 0 ? (
            <>
              <div className="max-h-96 divide-y divide-white/20 overflow-y-auto">
                {recentNotifications.map((notification) => (
                  <Link
                    key={`${notification.type}-${notification.id}`}
                    to={notification.type === 'message' ? '/notifications' : `/reservations/${notification.id}`}
                    onClick={() => setIsOpen(false)}
                    className="block p-3 text-sm text-white transition-colors hover:bg-white/5"
                  >
                    <p className="truncate font-medium">
                      {notification.type === 'message'
                        ? `Message: ${notification.sujet}`
                        : notification.equipement?.nom || 'Equipement'}
                    </p>
                    <p className="truncate text-xs text-white/70">
                      {notification.type === 'message' ? notification.nom : notification.user?.name}
                    </p>
                    <p className="text-xs text-white/60">
                      {notification.type === 'message'
                        ? notification.email
                        : `${notification.date_debut} -> ${notification.date_fin}`}
                    </p>
                  </Link>
                ))}
              </div>

              {count > 3 && (
                <div className="border-t border-white/20 p-3">
                  <Link
                    to="/notifications"
                    onClick={() => setIsOpen(false)}
                    className="block text-center text-sm font-semibold text-yellow-300 hover:text-yellow-200"
                  >
                    Voir toutes les notifications ({count})
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="p-4 text-center text-sm text-white/60">Aucune notification</div>
          )}
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
