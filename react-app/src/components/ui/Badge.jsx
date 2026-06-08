const colors = {
  disponible: 'bg-emerald-100 text-emerald-800',
  maintenance: 'bg-amber-100 text-amber-800',
  hors_service: 'bg-red-100 text-red-800',
  en_attente: 'bg-blue-100 text-blue-800',
  confirmee: 'bg-emerald-100 text-emerald-800',
  annulee: 'bg-slate-100 text-slate-700',
  rejetee: 'bg-red-100 text-red-800',
};

export default function Badge({ children, value }) {
  return <span className={`rounded px-2 py-1 text-xs font-medium ${colors[value] || 'bg-slate-100 text-slate-700'}`}>{children || value}</span>;
}

