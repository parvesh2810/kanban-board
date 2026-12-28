import type { BoardState, Editor, Task } from "./model/types";
import { LayoutGroup, MotionConfig, motion } from "motion/react";
import { useId, useState } from "react";
import ClayButton from "@clayui/button";
import { useDispatch, useSelector } from "react-redux";
import { nanoid as newId } from "@reduxjs/toolkit";
import { actions } from "./model/boardSlice";
import { freshTask } from "./model/task";
import BoardEditor from "./components/BoardEditor";
import BoardToolbar from "./components/BoardToolbar";
import TaskCard from "./components/TaskCard";

export default function KanbanBoard() {
  const boardId = useId();
  const columns = useSelector((state: BoardState) => state.columns);
  const tasks = useSelector((state: BoardState) => state.tasks);
  const dispatch = useDispatch();
  const [query, search] = useState("");
  const [priority, filter] = useState("");
  const [editor, edit] = useState<Editor | null>(null);
  const [view, setView] = useState("Board");
  const visible = tasks.filter(
    (t) =>
      (!priority || t.priority === priority) &&
      [t.title, t.description, t.owner, t.label]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const openTask = (item: Task, existing = false) =>
    edit({ kind: "task", item, existing });
  function drop(e: React.DragEvent, column: string, before?: string) {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      actions.moveTask({
        id: e.dataTransfer.getData("text/kanban-task"),
        column,
        before,
      }),
    );
  }
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 360, damping: 32 }}
    >
      <LayoutGroup id={boardId}>
        <main className="workspace">
          <header>
            <span className="mark" aria-hidden="true">
              ▥
            </span>
            <strong>Dayboard</strong>
            <span className="divider">/</span> Workspace
          </header>
          <motion.section
            className="heading"
            initial={{ y: 10 }}
            animate={{ y: 0 }}
          >
            <div>
              <h1>
                Product <em>board</em>
              </h1>
            </div>
            <ClayButton onClick={() => openTask(freshTask(columns[0].id))}>
              ＋ New task
            </ClayButton>
          </motion.section>
          <BoardToolbar
            {...{ view, setView, query, search, priority, filter }}
            count={visible.length}
            onAddColumn={() =>
              edit({ kind: "column", item: { id: newId(), name: "" } })
            }
          />
          <div className={"lanes " + (view === "List" ? "list" : "")}>
            {columns.map((c) => {
              const items = visible.filter((t) => t.column === c.id);
              return (
                <section
                  key={c.id}
                  className="lane"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => drop(e, c.id)}
                >
                  <div className="lanehead">
                    <i aria-hidden="true" />
                    <button
                      title="Edit column"
                      onClick={() =>
                        edit({ kind: "column", item: c, existing: true })
                      }
                    >
                      {c.name}
                    </button>
                    <small>{items.length}</small>
                  </div>
                  {items.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onDrop={drop}
                      onEdit={(item) => openTask(item, true)}
                    />
                  ))}
                  <button
                    className="add"
                    onClick={() => openTask(freshTask(c.id))}
                  >
                    ＋ Add task
                  </button>
                </section>
              );
            })}
          </div>
          {editor && (
            <BoardEditor
              editor={editor}
              columns={columns}
              tasks={tasks}
              close={() => edit(null)}
            />
          )}
        </main>
      </LayoutGroup>
    </MotionConfig>
  );
}
