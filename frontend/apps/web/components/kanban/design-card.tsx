import { CanvaDesign } from "@/types/canva.types";
import { CheckCircle2, MessageSquare, MoreHorizontal } from "lucide-react";

export default function DesignCard({ design }: { design: CanvaDesign }) {
  return (
    <div className="group bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer">
      <div className="flex justify-between items-start mb-3">
        <div className="flex gap-1.5">
          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full border border-blue-100 uppercase tracking-tighter">Design</span>
          <span className="px-2 py-0.5 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-full border border-slate-100 uppercase tracking-tighter">v1.2</span>
        </div>
        <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-50 rounded transition-all text-slate-400">
          <MoreHorizontal size={16} />
        </button>
      </div>
      
      {design.thumbnail && (
        <div className="relative aspect-video mb-3 rounded-xl overflow-hidden bg-slate-100">
          <img src={design.thumbnail} alt={design.name} className="object-cover w-full h-full" />
        </div>
      )}

      <h4 className="font-bold text-slate-900 text-sm mb-1 leading-tight group-hover:text-blue-600 transition-colors">{design.name}</h4>
      <p className="text-[10px] text-slate-400 mb-4 uppercase font-bold tracking-widest">{new Date(design.updatedAt || "").toLocaleDateString()}</p>
      
      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
        <div className="flex -space-x-2">
          {[1, 2].map((i) => (
            <div key={i} className="w-6 h-6 rounded-full border-2 border-white overflow-hidden ring-1 ring-slate-100">
              <img src={`https://ui-avatars.com/api/?name=U${i}&background=random`} alt="User" />
            </div>
          ))}
          <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">+1</div>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <div className="flex items-center gap-1 text-[10px] font-bold"><MessageSquare size={12} /> 2</div>
          <div className="flex items-center gap-1 text-[10px] font-bold"><CheckCircle2 size={12} /> 5/8</div>
        </div>
      </div>
    </div>
  )
}
