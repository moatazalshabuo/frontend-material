import { ReactNode } from "react";

export const InitialState = ({title,text,icon}:{title:string,text:string,icon:ReactNode}) => (
  <div className="bg-white rounded-lg border-yellow-50 p-12 text-center">
    <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-medium text-slate-900 mb-2">
      {title}
    </h3>
    <p className="text-slate-500 mb-6">
      {text}
    </p>
    {/* <button
        onClick={handleSearch}
        className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
      >
        <FaSearch className="mr-2 text-xs" />
        Load Equipment Data
      </button> */}
  </div>
);
