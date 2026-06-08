import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip } from 'chart.js';
import api from '../../services/api';
import StatCard from '../../components/ui/StatCard.jsx';

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip);

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [week, setWeek] = useState([]);

  useEffect(() => {
    api.get('/dashboard/stats').then(({ data }) => setStats(data));
    api.get('/dashboard/reservations-semaine').then(({ data }) => setWeek(data));
  }, []);

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Utilisateurs" value={stats.users || 0} />
        <StatCard label="Equipements" value={stats.equipements || 0} />
        <StatCard label="Reservations" value={stats.reservations || 0} />
        <StatCard label="En attente" value={stats.en_attente || 0} />
      </div>
      <div className="rounded border bg-white p-4">
        <h2 className="mb-4 font-semibold">Reservations de la semaine</h2>
        <Bar data={{ labels: week.map((item) => item.date), datasets: [{ label: 'Reservations', data: week.map((item) => item.total), backgroundColor: '#1f2937' }] }} />
      </div>
    </section>
  );
}

