import PropTypes from "prop-types";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

import { cn } from "@/utils/helpers";

/* ==========================
   SORTABLE ITEM COMPONENT
========================== */
function SortableItem({ id, title, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "mb-5 rounded-xl border bg-white transition-all dark:bg-slate-950",
        isDragging
          ? "border-blue-500 bg-slate-50/50 shadow-md ring-4 ring-blue-500/5 dark:border-blue-400 dark:bg-slate-900/20 opacity-90 scale-[1.01]"
          : "border-slate-200/80 shadow-2xs dark:border-slate-800"
      )}
    >
      {/* Interactive Header & Drag Handle Area */}
      <div
        className={cn(
          "flex items-center gap-3 border-b border-slate-100 p-4 select-none dark:border-slate-900",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        {...attributes}
        {...listeners}
      >
        <GripVertical
          className={cn(
            "h-4 w-4 transition-colors",
            isDragging 
              ? "text-blue-500 dark:text-blue-400" 
              : "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
          )}
          strokeWidth={2.5}
        />

        <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {title}
        </span>
      </div>

      {/* Embedded Section Child Viewport */}
      <div className="p-5">
        {children}
      </div>
    </div>
  );
}

SortableItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};

/* ==========================
   DRAG & DROP CONTAINER
========================== */
const DragDropSection = ({ sections = [], onChange }) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = sections.findIndex((item) => item.id === active.id);
    const newIndex = sections.findIndex((item) => item.id === over.id);

    const updated = arrayMove(sections, oldIndex, newIndex);
    onChange?.(updated);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={sections.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-1">
          {sections.map((section) => (
            <SortableItem
              key={section.id}
              id={section.id}
              title={section.title}
            >
              {section.content}
            </SortableItem>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};

DragDropSection.propTypes = {
  sections: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      content: PropTypes.node,
    })
  ).isRequired,
  onChange: PropTypes.func.isRequired,
};

export default DragDropSection;