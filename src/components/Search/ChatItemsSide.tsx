import { Clock, MoreHorizontal, Star } from "lucide-react"
import { useState } from "react"

export default function ChatItemsSide({chat} : {chat:{id:number,title:string,preview:string,isPinned:boolean,timestamp:Date}}) {
  const [isActive , setActive] = useState(false)
  return (
      <div 
    className={`group relative p-3 mx-2 my-1 rounded-xl cursor-pointer transition-all duration-200 hover:bg-slate-100 ${
      isActive ? 'bg-blue-50 border border-blue-200' : ''
    }`}
    onClick={() => setActive(true)}
  >
    <div className="flex items-start justify-between">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {chat.isPinned && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
          <h4 className={`font-medium text-sm truncate ${
            isActive ? 'text-blue-900' : 'text-slate-900'
          }`}>
            {chat.title}
          </h4>
          {/* {chat.unreadCount > 0 && (
            <span className="bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
              {chat.unreadCount}
            </span>
          )} */}
        </div>
        <p className="text-xs text-slate-500 truncate mb-1">{chat.preview}</p>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3 text-slate-400" />
          <span className="text-xs text-slate-400">{chat.timestamp.toLocaleDateString()}</span>
        </div>
      </div>
      
      {/* Actions */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1 hover:bg-slate-200 rounded-md">
          <MoreHorizontal className="w-4 h-4 text-slate-500" />
        </button>
      </div>
    </div>
  </div>
  )
}
