import { ReactNode } from "react";

export function EmptyState({icon, message, children,border=true}:{icon:any,message:string,children:ReactNode,border?:boolean}) {
  return (
    <div className={`bg-white rounded-lg mx-auto ${border?'border-slate-200':''}  p-12 text-center fade-in`}>
      <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h3 className="text-sm font-bold mb-2">No Data Found!</h3>
      <p className="text-slate-500 mb-6">{message}</p>
      <div className="flex items-center justify-center gap-3">{children}</div>
    </div>
  );
}
