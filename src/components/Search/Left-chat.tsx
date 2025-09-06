import { FaEdit, FaWindowClose } from "react-icons/fa";

import {
  MessageSquare,
  Plus,
  X,
  Search,
  Star,
  Lightbulb,
  Archive,
  Settings,
} from "lucide-react";
import { useChat } from "../../context/ChatContext";
import "../../style/animations.css";
import { useState } from "react";
import { SidebarSection } from "./SectionSideChat";
import ChatItemsSide from "./ChatItemsSide";
export default function LeftChat() {
  const { Expanded, toggleExpanded } = useChat();
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <div className="h-full overflow-y-auto w-80 grid grid-flow-col grid-rows-8 gap-0 flex-none bg-white border border-gray-100 fade-in">
      {/* Header */}
      <div className="p-4 border-b row-span-2 border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-sm">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">AI Search</h2>
              <p className="text-xs text-slate-500">Smart Shopping Assistant</p>
            </div>
          </div>

          {Expanded && (
            <button
              onClick={toggleExpanded}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-slate-600" />
            </button>
          )}
        </div>

        {/* New Chat Button */}
        <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl p-2 flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
          <Plus className="w-4 h-4" />
          <span className="font-medium">New Chat</span>
        </button>
        <div className="relative mt-4 ">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
          />
        </div>
      </div>

      {/* Search */}
      
      <div className="flex-1 row-span-5 overflow-y-auto ">
        <SidebarSection title="Pinned" Icon={Star}>
          <ChatItemsSide
            chat={{
              id: 3,
              title: "Wireless headphones review",
              preview: "Sony vs Bose sound quality",
              timestamp: new Date(),
              isPinned: true,
            }}
          />
        </SidebarSection>

        <SidebarSection title="Recent Chats" Icon={MessageSquare}>
          <ChatItemsSide
            chat={{
              id: 3,
              title: "Wireless headphones review",
              preview: "Sony vs Bose sound quality",
              timestamp: new Date(),
              isPinned: false,
            }}
          />
        </SidebarSection>
      </div>
      {/* Footer Actions */}
      <div className="p-4 border-t row-span-1 border-slate-100">
        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center justify-center gap-2 p-3 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Archive className="w-4 h-4" />
            <span className="text-sm">Archive</span>
          </button>
          <button className="flex items-center justify-center gap-2 p-3 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Settings className="w-4 h-4" />
            <span className="text-sm">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
