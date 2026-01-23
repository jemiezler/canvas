'use client'

import { useState } from "react";
import { usePathname } from "next/navigation";
import SidebarItem from "./sidebar-item";
import { routes } from "@/config/routes-config";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Sidebar() {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <aside className={`${isCollapsed ? "w-20" : "w-64"} bg-white border-r border-slate-200 flex flex-col shrink-0 transition-all duration-300 relative`}>
            <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-12 bg-white border border-slate-200 rounded-full p-1 hover:bg-slate-50 z-10 shadow-sm"
            >
                {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>

            <div className={`p-6 flex items-center ${isCollapsed ? "justify-center" : "gap-2"}`}>
                <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold shrink-0">C</div>
                {!isCollapsed && <span className="font-bold text-lg whitespace-nowrap">CANVAS</span>}
            </div>

            <nav className={`flex-1 px-4 py-2 space-y-1 bg-[#fafafa] overflow-hidden flex flex-col ${isCollapsed ? "items-center" : ""}`}>
                {routes.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return (
                        <div key={item.label} className="w-full flex justify-center w-full">
                            <SidebarItem 
                                icon={item.icon} 
                                label={isCollapsed ? "" : item.label} 
                                active={isActive}
                                href={item.href}
                                isCollapsed={isCollapsed}
                            />
                        </div>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-slate-100">
                <div className={`flex items-center p-2 rounded-xl bg-slate-50 ${isCollapsed ? "justify-center" : "gap-3"}`}>
                    <div className="w-10 h-10 rounded-full bg-blue-600 overflow-hidden shrink-0">
                        <img src="https://ui-avatars.com/api/?name=John+Smith&background=random" alt="Avatar" />
                    </div>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">John Smith</p>
                            <p className="text-[10px] font-bold text-slate-400 truncate uppercase">Pro Plan</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    )
}