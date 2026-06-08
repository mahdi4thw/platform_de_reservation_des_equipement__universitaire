export default function Modal({ open, title, children, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center px-4 bg-black/40 ">
      <div className="w-full max-w-lg rounded bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between border-b pb-3">
          <h2 className="font-semibold">{title}</h2>
          <button className="rounded px-2 py-1 text-slate-500 hover:bg-slate-100" onClick={onClose}>x</button>
        </div>
        <div className="pt-4">{children}</div>
      </div>
    </div>
  );
}

