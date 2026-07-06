// KanbanBoard · L7 领域组件 (项目管理)
// Drag-and-drop 看板，基于 dnd-kit
// Token: {{primaryColor}} {{radiusCard}} {{bgCard}} {{bgBase}} {{hoverDuration}} {{fontSans}}

"use client";

import { useState } from "react";
import { DndContext, DragEndEvent, closestCorners, useDraggable, useDroppable } from "@dnd-kit/core";
import { Plus, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface KanbanCard { id: string; title: string; labels?: string[]; }

interface KanbanColumn { id: string; title: string; cards: KanbanCard[]; color?: string; }

interface KanbanProps { columns: KanbanColumn[]; onCardMove?: (cardId: string, fromCol: string, toCol: string) => void; className?: string; }

function DraggableCard({ card, columnId }: { card: KanbanCard; columnId: string }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: card.id, data: { columnId } });
  return (
    <div ref={setNodeRef} {...listeners} {...attributes}
      className={cn("rounded-{{radiusCard}} border border-border bg-{{bgCard}} p-3 cursor-grab active:cursor-grabbing hover:shadow-sm transition-shadow",
        isDragging && "shadow-lg rotate-2 z-10")}
      style={transform ? { transform: `translate(${transform.x}px, ${transform.y}px)` } : undefined}>
      <p className="text-[13px] text-text-primary font-{{fontSans}} mb-2">{card.title}</p>
      {card.labels && <div className="flex flex-wrap gap-1">{card.labels.map((l) => <Badge key={l} variant="neutral" size="sm">{l}</Badge>)}</div>}
    </div>
  );
}

function DroppableColumn({ column, children }: { column: KanbanColumn; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  return (
    <div ref={setNodeRef} className={cn("flex flex-col w-72 shrink-0 rounded-{{radiusCard}} bg-{{bgBase}}/50 p-3 transition-colors", isOver && "bg-{{primaryColor}}/5")}>
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          {column.color && <span className="w-2.5 h-2.5 rounded-full" style={{ background: column.color }} />}
          <h3 className="text-[13px] font-semibold text-text-primary font-{{fontSans}}">{column.title}</h3>
          <span className="text-[11px] text-text-tertiary">{column.cards.length}</span>
        </div>
        <button className="text-text-tertiary hover:text-text-secondary p-0.5"><Plus size={14} /></button>
      </div>
      <div className="space-y-2 flex-1">{children}</div>
    </div>
  );
}

export function KanbanBoard({ columns, onCardMove, className }: KanbanProps) {
  const [cols, setCols] = useState(columns);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const fromCol = active.data.current?.columnId;
    const toCol = over.id as string;
    if (fromCol === toCol) return;

    const cardId = active.id as string;
    const card = cols.find((c) => c.id === fromCol)?.cards.find((c) => c.id === cardId);
    if (!card) return;

    setCols((prev) => prev.map((col) => ({
      ...col,
      cards: col.id === fromCol ? col.cards.filter((c) => c.id !== cardId) : col.id === toCol ? [...col.cards, card] : col.cards,
    })));
    onCardMove?.(cardId, fromCol, toCol);
  };

  return (
    <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className={cn("flex gap-4 overflow-x-auto pb-4", className)}>
        {cols.map((col) => (
          <DroppableColumn key={col.id} column={col}>
            {col.cards.map((card) => <DraggableCard key={card.id} card={card} columnId={col.id} />)}
          </DroppableColumn>
        ))}
      </div>
    </DndContext>
  );
}
