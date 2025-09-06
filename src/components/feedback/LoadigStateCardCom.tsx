export const LoadingStatsCards = ({ArrayCount}:{ArrayCount:number}) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[...Array(ArrayCount)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg border border-slate-200 p-4 animate-pulse">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="h-4 bg-slate-200 rounded w-20 mb-2"></div>
                            <div className="h-8 bg-slate-200 rounded w-12"></div>
                        </div>
                        <div className="w-10 h-10 bg-slate-200 rounded-lg"></div>
                    </div>
                </div>
            ))}
        </div>
    );