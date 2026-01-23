'use client'

import { useEffect, useState } from 'react'
import { CanvaDesign } from '@/types/canva.types'
import { getCanvaDesigns } from '@/lib/canva'
import {
  Search,
  Bell,
  LayoutDashboard,
  Users,
  Plus,
  Filter,
  ArrowUpDown,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  FileText,
  Printer
} from 'lucide-react'
import Sidebar from '../../components/sidebar/sidebar'
import SidebarItem from '../../components/sidebar/sidebar-item'
import SearchBar from '@/components/ui/search-bar'

export default function CanvaPage() {
  const [designs, setDesigns] = useState<CanvaDesign[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDesigns = async () => {
      try {
        setLoading(true)
        const data = await getCanvaDesigns()
        setDesigns(data)
      } catch (err) {
        console.error('Error loading Canva designs:', err)
      } finally {
        setLoading(false)
      }
    }
    loadDesigns()
  }, [])

  const handleTemplateSelect = (templateId: string) => setSelectedTemplate(templateId)
  const handleDesignCreate = () => {
    if (selectedTemplate) window.location.href = `/canva/editor?template=${selectedTemplate}`
  }

  return (
    <div className="flex h-screen bg-[#F0F2F5] text-slate-900 font-sans overflow-hidden">
      <Sidebar />
      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div className="flex flex-1">
            <SearchBar placeholder="Search projects, tasks, or users..." className="w-64" />
          </div>
          <div className="flex flex-1 items-center justify-center gap-6">
            <div className="flex items-center gap-4 text-slate-500 text-sm font-medium">
              <span className="hover:text-slate-900 cursor-pointer">Dashboard</span>
              <span className="hover:text-slate-900 cursor-pointer">News</span>
              <span className="hover:text-slate-900 cursor-pointer">Support</span>
            </div>

          </div>
          <div className="flex flex-1 justify-end">
            <div className="flex items-center gap-3 border-l pl-6 ">
              <Bell size={20} className="text-slate-400 cursor-pointer hover:text-slate-600" />
              <button className="bg-slate-900 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-800">
                Upgrade
              </button>
            </div>
          </div>
        </header>

        {/* Action Bar */}
        <div className="px-8 pt-6 pb-4">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <SidebarItem icon={<ChevronRight size={12} />} label="Home" isBreadcrumb href='' />
            <span className="mx-1">/</span>
            <span className="hover:underline cursor-pointer">Projects</span>
            <span className="mx-1">/</span>
            <span className="text-slate-900 font-medium">Canva Designs</span>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <LayoutDashboard size={20} />
              </div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
                Canva Project
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <ActionButton icon={<HelpCircle size={14} />} label="Help Chat" />
              <ActionButton icon={<FileText size={14} />} label="Docs" />
              <ActionButton icon={<Printer size={14} />} label="Print" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
              <button className="px-4 py-1.5 bg-white text-slate-900 rounded-md text-sm font-medium shadow-sm">Board</button>
              <button className="px-4 py-1.5 text-slate-500 text-sm font-medium hover:text-slate-700">Timeline</button>
            </div>
            <div className="flex items-center gap-2">
              <FilterButton icon={<Filter size={14} />} label="Filter" />
              <FilterButton icon={<ArrowUpDown size={14} />} label="Sort" />
              <FilterButton icon={<CheckCircle2 size={14} />} label="Closed" />
              <FilterButton icon={<Users size={14} />} label="Assignee" />
              <div className="h-8 w-px bg-slate-200 mx-2" />
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200">
                <Plus size={16} />
                Add Task
              </button>
            </div>
          </div>
        </div>

        {/* Kanban Board */}

      </main>
    </div>
  )
}


function ActionButton({ icon, label }: any) {
  return (
    <button className="flex items-center gap-2 px-3 py-1.5 text-slate-600 hover:bg-white hover:shadow-sm rounded-lg text-sm font-medium transition-all">
      {icon}
      {label}
    </button>
  )
}

function FilterButton({ icon, label }: any) {
  return (
    <button className="flex items-center gap-2 px-3 py-2 text-slate-500 hover:text-slate-900 text-sm font-medium">
      {icon}
      {label}
    </button>
  )
}