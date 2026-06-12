import { useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import StatCard from '../../components/ui/StatCard.jsx';

function formatDay(value) {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  }).format(new Date(value));
}

function formatTime(value) {
  return new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

function groupByDay(reservations) {
  return reservations.reduce((groups, reservation) => {
    const day = reservation.date_debut?.slice(0, 10) || 'date-inconnue';
    return {
      ...groups,
      [day]: [...(groups[day] || []), reservation],
    };
  }, {});
}

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [weekReservations, setWeekReservations] = useState([]);

  useEffect(() => {
    api.get('/dashboard/stats').then(({ data }) => setStats(data));
    api.get('/dashboard/reservations-semaine').then(({ data }) => setWeekReservations(data));
  }, []);

  const reservationsByDay = useMemo(() => groupByDay(weekReservations), [weekReservations]);
  const days = Object.keys(reservationsByDay).sort();

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Utilisateurs" value={stats.users || 0} />
        <StatCard label="Equipements" value={stats.equipements || 0} />
        <StatCard label="Reservations" value={stats.reservations || 0} />
        <StatCard label="En attente" value={stats.en_attente || 0} />
      </div>

      <div className="rounded border bg-white p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">Calendrier des reservations</h2>
            <p className="text-sm text-slate-500">Pipeline des 30 derniers jours avec le demandeur et la ressource reservee.</p>
          </div>
          <span className="rounded-full bg-[#24539a]/10 px-3 py-1 text-sm font-medium text-[#24539a]">
            {weekReservations.length} reservation{weekReservations.length > 1 ? 's' : ''}
          </span>
        </div>

        {days.length === 0 ? (
          <div className="rounded border border-dashed p-8 text-center text-sm text-slate-500">
            Aucune reservation sur les 30 derniers jours.
          </div>
        ) : (
          <div className="overflow-x-auto pb-2">
            <div className="flex min-w-max gap-4">
              {days.map((day, dayIndex) => (
                <div key={day} className="relative w-72 flex-none">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#24539a] text-sm font-bold text-white">
                      {dayIndex + 1}
                    </span>
                    <div>
                      <p className="font-semibold capitalize text-slate-900">{formatDay(day)}</p>
                      <p className="text-xs text-slate-500">{reservationsByDay[day].length} reservation{reservationsByDay[day].length > 1 ? 's' : ''}</p>
                    </div>
                  </div>

                  <div className="absolute left-4 top-11 h-[calc(100%-2.75rem)] w-[2px] bg-[#24539a]/20" />

                  <div className="space-y-3">
                    {reservationsByDay[day].map((reservation) => (
                      <article key={reservation.id} className="relative ml-8 rounded border bg-slate-50 p-3 shadow-sm">
                        <span className="absolute -left-[23px] top-5 h-3 w-3 rounded-full border-2 border-white bg-yellow-300 shadow" />
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-semibold text-slate-900">{reservation.equipement?.nom || 'Ressource'}</p>
                            <p className="text-xs text-slate-500">{reservation.equipement?.localisation || '-'}</p>
                          </div>
                          <span className="rounded-full bg-white px-2 py-1 text-xs font-medium text-[#24539a]">
                            {reservation.statut === 'en_attente' ? 'En attente' : 'Confirmee'}
                          </span>
                        </div>

                        <p className="mt-3 text-sm text-slate-700">
                          Reserve par <span className="font-semibold">{reservation.user?.name || 'Utilisateur'}</span>
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatTime(reservation.date_debut)} - {formatTime(reservation.date_fin)}
                        </p>
                        {reservation.motif && (
                          <p className="mt-2 line-clamp-2 text-xs text-slate-500">{reservation.motif}</p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
