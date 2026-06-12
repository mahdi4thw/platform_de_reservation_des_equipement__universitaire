import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Menu } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import NotificationDropdown from '../ui/NotificationDropdown';

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="border-b border-[#173f86] bg-[#24539a] text-white shadow">
      <div className="relative flex items-center px-6 py-3">

        {/* Partie gauche */}
        <div className="flex items-center gap-4">
          <button
            className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#24539a] shadow-md transition hover:bg-yellow-300 active:scale-95"
            onClick={onMenuClick}
            type="button"
            aria-label="Ouvrir le menu"
          >
            <Menu size={20} strokeWidth={2} />
          </button>

          <Link to="/dashboard" aria-label="Retour au dashboard">
            <img
              className="h-12 w-auto"
              src="/assets/isb-logo.png"
              alt="ISB"
            />
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              className="grid h-9 w-9 place-items-center rounded-full border-2 border-white/80 text-white transition hover:bg-white hover:text-[#24539a] active:scale-95"
              onClick={() => navigate(-1)}
              type="button"
              aria-label="Page precedente"
            >
              <ArrowLeft size={16} strokeWidth={2.5} />
            </button>

            <button
              className="grid h-9 w-9 place-items-center rounded-full border-2 border-white/80 text-white transition hover:bg-white hover:text-[#24539a] active:scale-95"
              onClick={() => navigate(1)}
              type="button"
              aria-label="Page suivante"
            >
              <ArrowRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Menu centre */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-bold uppercase tracking-wide lg:flex">
          <a
            className="transition hover:text-yellow-300"
            href="/dashboard"
          >
            Home
          </a>

          <a
            className="transition hover:text-yellow-300"
            href="/salles"
          >
            Salles
          </a>

          <a
            className="transition hover:text-yellow-300"
            href="/materiels"
          >
            Equipements
          </a>

          <a
            className="transition hover:text-yellow-300"
            href="/reservations"
          >
            Reservations
          </a>
        </nav>

        {/* Partie droite */}
        <div className="ml-auto flex items-center gap-4">
          {user?.role === 'admin' && (
            <NotificationDropdown />
          )}

          <div className="flex items-center gap-3 text-sm">
            <span className="hidden max-w-32 truncate sm:inline">
              {user?.name}
            </span>

            <button
              className="rounded-full border-2 border-white px-4 py-2 text-sm font-bold uppercase text-white transition hover:bg-yellow-300 hover:text-[#24539a]"
              onClick={logout}
            >
              Deconnexion
            </button>
          </div>
        </div>

      </div>

      {/* Reseaux sociaux */}
      <div className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col md:flex">
        <a
          className="social-icon grid h-12 w-12 place-items-center border-b border-white/20 bg-[#24539a] text-xl font-bold text-white hover:bg-[#1d467f]"
          href="https://www.facebook.com/isbsfax/?locale=fr_FR"
          target="_blank"
          rel="noreferrer"
        >
          f
        </a>

        <a
          className="social-icon grid h-12 w-12 place-items-center border-b border-white/20 bg-[#24539a] text-lg font-bold text-white hover:bg-[#1d467f]"
          href="https://www.instagram.com/isb_sfax/?hl=fr"
          target="_blank"
          rel="noreferrer"
        >
          ig
        </a>

        <a
          className="social-icon grid h-12 w-12 place-items-center border-b border-white/20 bg-[#24539a] text-lg font-bold text-white hover:bg-[#1d467f]"
          href="https://tn.linkedin.com/school/isbsfax/"
          target="_blank"
          rel="noreferrer"
        >
          in
        </a>

        <a
          className="social-icon grid h-12 w-12 place-items-center bg-red-600 text-xl font-bold text-white hover:bg-red-500"
          href="https://www.youtube.com/isbsfax"
          target="_blank"
          rel="noreferrer"
        >
          ▶
        </a>
      </div>
    </header>
  );
}
