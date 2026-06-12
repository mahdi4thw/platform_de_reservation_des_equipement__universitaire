export default function Spinner({ className = '' }) {
  return (
    <div
      className={`inline-block h-12 w-12 animate-spin rounded-full border-[5px] border-[#24539a]/20 border-t-[#24539a] ${className}`}
      aria-label="Chargement"
      role="status"
    />
  );
}
