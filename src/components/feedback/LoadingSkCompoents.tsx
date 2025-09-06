import '../../style/animations.css'
export const LoadingSkeleton = ({ArrayCount}:{ArrayCount:number}) => (
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 gap-6 fade-in">
            {[...Array(ArrayCount)].map((_, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden animate-pulse">
                    <div className="p-4 border-b border-slate-100">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-200 rounded-lg"></div>
                                <div>
                                    <div className="h-4 bg-slate-200 rounded w-32 mb-2"></div>
                                    <div className="h-3 bg-slate-200 rounded w-20"></div>
                                </div>
                            </div>
                            <div className="h-6 bg-slate-200 rounded-full w-16"></div>
                        </div>
                    </div>
                    <div className="p-4 space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-8 bg-slate-200 rounded"></div>
                            <div className="h-8 bg-slate-200 rounded"></div>
                        </div>
                        <div className="h-8 bg-slate-200 rounded"></div>
                    </div>
                    <div className="px-4 py-3 bg-slate-50 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                            <div className="h-3 bg-slate-200 rounded w-24"></div>
                            <div className="h-3 bg-slate-200 rounded w-20"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
