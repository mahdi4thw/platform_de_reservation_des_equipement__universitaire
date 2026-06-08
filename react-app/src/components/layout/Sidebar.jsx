import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const linkClass = ({ isActive }) => `block rounded px-3 py-2 text-sm ${
  isActive
    ? 'bg-[#24539a] font-semibold text-white'
    : 'text-[#24539a] hover:bg-yellow-300 hover:text-[#24539a]'
}`;

export default function Sidebar({ open = false, onClose }) {
  const { user } = useAuth();
  const nav = (
    <nav className="space-y-1" onClick={onClose}>
      <NavLink className={linkClass} to="/dashboard">Dashboard</NavLink>
      <NavLink className={linkClass} to="/equipements">Salles</NavLink>
      <NavLink className={linkClass} to="/materiels">Equipements</NavLink>
      <NavLink className={linkClass} to="/reservations">Reservations</NavLink>
      {user?.role === 'admin' && <NavLink className={linkClass} to="/admin/users">Utilisateurs</NavLink>}
    </nav>
  );

  return (
    <>
      {open && <button className="fixed inset-0 z-40 bg-black/30" onClick={onClose} type="button" aria-label="Fermer le menu" />}
      <aside className={`fixed left-0 top-[73px] z-50 h-[calc(100vh-73px)] w-64 bg-white p-5 shadow-xl transition-transform ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-5 flex items-center justify-between">
          <span className="font-semibold text-[#24539a]">Menu</span>
          <button className="rounded px-3 py-2 text-[#24539a] hover:bg-yellow-300" onClick={onClose} type="button">Fermer</button>
        </div>
        {nav}
      </aside>
    </>
  );
}
