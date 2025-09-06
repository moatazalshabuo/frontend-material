import { Boxes } from "lucide-react";

export type CompanyItemStat = {
  id: string | number;
  name: string; // Company/Store name
  count: number; // How many of the item the company has
  avatarUrl?: string; // optional company logo
};

export function CompanyItemCard({
  stat,
  label = "Items",
  onClick,
  className = "",
  active= false
}: {
  stat: CompanyItemStat;
  label?: string; // e.g. "Items", or an item name like "Valve Units"
  onClick?: (stat: CompanyItemStat) => void;
  className?: string;
  active:boolean
}) {
  return (
    <button
      type="button"
      onClick={() => onClick?.(stat)}
      className={`group w-full rounded-2xl border ${ active ?'border-blue-400 border-2':'border-slate-200'} bg-white p-3 text-left shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${className}`}
    >
      <div className="flex items-center gap-3">
        <img src={stat.avatarUrl} width={50} />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">
            {stat.name}
          </p>
          <div className="mt-1 flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <Boxes className="h-4 w-4" aria-hidden />
            <span className="text-xs">
              {label}: <span className="font-semibold text-slate-900 dark:text-white">{stat.count}</span>
            </span>
          </div>
        </div>
        <div className="ms-auto rounded-xl bg-slate-50 px-2.5 py-1 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
          {stat.count}
        </div>
      </div>
    </button>
  );
}
