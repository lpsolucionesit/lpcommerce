export default function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        {eyebrow && <p className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">{eyebrow}</p>}
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}
