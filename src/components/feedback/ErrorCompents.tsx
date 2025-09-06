import { FaExclamationCircle, FaRedo } from "react-icons/fa";

export const ErrorState = ({message,restText,handleReset,handleError}:{message:string,restText:string,handleReset:()=>void | null,handleError:()=>void}) => (
        <div className="bg-white rounded-lg border border-red-200 p-12 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaExclamationCircle className="text-red-500 text-xl" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">Failed to Load Equipment Data</h3>
            <p className="text-slate-500 mb-6">
                {message|| "Unable to connect to the server. Please check your connection and try again."}
            </p>
            <div className="flex items-center justify-center gap-3">
                <button 
                    onClick={handleReset}
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                    <FaRedo className="mr-2 text-xs" />
                    {restText}
                </button>
                <button 
                    onClick={handleError}
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-[]-600 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    <FaRedo className="mr-2 text-xs" />
                    Try Again
                </button>
            </div>
        </div>
    );