import { MoreHorizontal, Plus } from "lucide-react";

export default function KanbanColumn({ title, color, count, children }: any) {
  return (
    <div className="w-80 flex flex-col shrink-0">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${color}`} />
          <h3 className="font-bold text-slate-900 text-sm">{title}</h3>
          <span className="text-[10px] px-1.5 py-0.5 bg-slate-200 text-slate-600 rounded-full font-bold ml-1">{count}</span>
        </div>
        <div className="flex gap-1">
          <button className="p-1 hover:bg-slate-200 rounded text-slate-400"><Plus size={14} /></button>
          <button className="p-1 hover:bg-slate-200 rounded text-slate-400"><MoreHorizontal size={14} /></button>
        </div>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar pb-4">
        {children}
        <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-sm font-medium hover:border-slate-300 hover:text-slate-500 transition-all flex items-center justify-center gap-2">
          <Plus size={16} />
          Add Task
        </button>
      </div>
    </div>
  )
}