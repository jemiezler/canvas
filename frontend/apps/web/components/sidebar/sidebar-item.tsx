type SidebarItemProps = {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    isBreadcrumb?: boolean;
    href: string;
    isCollapsed?: boolean;
}

export default function SidebarItem({ icon, label, active = false, isBreadcrumb = false, href: href, isCollapsed }: SidebarItemProps) {
    return (
        <div className={`flex flex-1 items-center gap-3 px-3 py-2 rounded-full cursor-pointer transition-all ${active ? 'bg-white text-slate-900 border-2 border-[#EEEEEE]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            } ${isBreadcrumb ? 'px-0 py-0 hover:bg-transparent text-slate-400' : ''}`} onClick={() => {
                window.location.href = href;
            }}>
            {icon}
            {
               !isCollapsed && <span className="text-sm font-medium">{label}</span>
            }
            {label === 'Help Chat' && <span className="ml-auto w-5 h-5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">1</span>}
        </div>
    )
}