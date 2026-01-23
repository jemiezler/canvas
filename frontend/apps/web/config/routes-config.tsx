import {
    LayoutDashboard,
    FolderRoot,
    MessageSquare,
    Users,
    Calendar,
    Settings,
    FileText
} from 'lucide-react'


type SidebarItemConfig = {
    icon: React.ReactNode;
    label: string;
    href: string;
}

export const routes: SidebarItemConfig[] = [
    { icon: <LayoutDashboard size={18} />, label: "Dashboard", href: "/dashboard" },
    { icon: <FolderRoot size={18} />, label: "Projects", href: "/canva" },
    { icon: <FileText size={18} />, label: "Notes", href: "/notes" },
    { icon: <MessageSquare size={18} />, label: "Chats", href: "/chats" },
    { icon: <Users size={18} />, label: "Users", href: "/users" },
    { icon: <Calendar size={18} />, label: "Calendar", href: "/calendar" },
    { icon: <Settings size={18} />, label: "Settings", href: "/settings" },
];