import { Search } from "lucide-react";

export default function SearchBar(
    { placeholder, className }: { placeholder?: string; className?: string }
) {
    return (
        <div className={`relative w-84 border-2 border-[#EEEEEE] rounded-full ${className}`}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
                type="text"
                placeholder={placeholder}
                className="w-full pl-10 pr-4 py-2 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500"
            />
        </div>
    )
}