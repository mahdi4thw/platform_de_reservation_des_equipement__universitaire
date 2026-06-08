export default function NotificationBadge({ count }) {
  if (count === 0) return null;

  return (
    <span className="absolute right-0 top-0 inline-flex items-center justify-center rounded-full bg-red-600 px-2 py-1 text-xs font-bold text-white">
      {count > 9 ? '9+' : count}
    </span>
  );
}
