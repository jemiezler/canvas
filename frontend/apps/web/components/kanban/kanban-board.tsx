import { CanvaTemplateSelector } from "../canva/CanvaTemplateSelector";
import EmptyState from "../ui/empty-state";
import DesignCard from "./design-card";
import KanbanColumn from "./kanban-column";

type Props = {
    handleTemplateSelect: (templateId: string) => void
    selectedTemplate: string | null
    handleDesignCreate: () => void
    designs: any[]
    loading: boolean
}

export default function KanbanBoard(
    { handleTemplateSelect,
      selectedTemplate,
      handleDesignCreate,
      designs,
      loading
    }: Props
) {
    return (
        <div className="flex-1 overflow-x-auto px-8 pb-8">
            <div className="flex gap-6 h-full min-w-max">
                {/* Columns */}
                <KanbanColumn title="Templates" color="bg-purple-500" count={4}>
                    <CanvaTemplateSelector
                        onTemplateSelect={handleTemplateSelect}
                        selectedTemplate={selectedTemplate}
                        onCreateClick={handleDesignCreate}
                    />
                </KanbanColumn>

                <KanbanColumn title="In Work" color="bg-blue-500" count={designs.length}>
                    {loading ? (
                        <div className="h-32 flex items-center justify-center bg-white rounded-2xl border border-dashed border-slate-200">
                            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : (
                        designs.map((design) => (
                            <DesignCard key={design.id} design={design} />
                        ))
                    )}
                </KanbanColumn>

                <KanbanColumn title="On Review" color="bg-orange-500" count={2}>
                    <EmptyState text="tasks" />
                </KanbanColumn>

                <KanbanColumn title="Done" color="bg-emerald-500" count={1}>
                    <EmptyState text="tasks" />
                </KanbanColumn>
            </div>
        </div>
    )
}