import { ReactNode } from "react";

export const SidebarSection = ({ title, children, Icon }: {title:string,children:ReactNode,Icon:any}) => (
  <div className="mb-6">
    <div className="flex items-center gap-2 px-4 py-2 mb-2">
      {Icon && <Icon className="w-4 h-4 text-slate-600" />}
      <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
        {title}
      </h3>
    </div>
    {children}
  </div>
);