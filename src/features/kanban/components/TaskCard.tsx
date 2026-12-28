import type { Task } from "../model/types";
import { motion } from "motion/react";

export default function TaskCard({
  task,
  onEdit,
  onDrop,
}: {
  task: Task;
  onEdit(task: Task): void;
  onDrop(event: React.DragEvent, column: string, before: string): void;
}) {
  return (
    <motion.div
      layout="position"
      layoutId={task.id}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
    >
      <button
        className="card ticket"
        draggable
        onDragStart={(e) => e.dataTransfer.setData("text/kanban-task", task.id)}
        onDrop={(e) => onDrop(e, task.column, task.id)}
        onClick={() => onEdit(task)}
      >
        {task.label && <span className="label label-info">{task.label}</span>}
        <strong>{task.title}</strong>
        {task.due && <time dateTime={task.due}>Due {task.due}</time>}
        <span className="meta">
          <span className={"priority " + task.priority}>{task.priority}</span>
          <span>{task.owner || "Unassigned"}</span>
        </span>
      </button>
    </motion.div>
  );
}
