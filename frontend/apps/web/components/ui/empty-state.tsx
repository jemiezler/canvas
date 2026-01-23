export default function EmptyState({ text }: { text?: string }) {
  return (
    <div className="h-24 border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center text-slate-300 text-xs italic">
      No {text || 'contents'} available
    </div>
  )
}