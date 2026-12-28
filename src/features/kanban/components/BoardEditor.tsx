import type { BoardState, Editor } from "../model/types";
import { freshTask } from "../model/task";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import ClayButton from "@clayui/button";
import { useDispatch } from "react-redux";
import { actions } from "../model/boardSlice";
import { priorities } from "../model/task";

export default function BoardEditor({
  editor,
  columns,
  tasks,
  close,
}: BoardState & { editor: Editor; close(): void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch();
  const [draft, setDraft] = useState(() =>
    editor.kind === "task"
      ? { ...editor.item, name: "" }
      : { ...freshTask(""), ...editor.item },
  );
  const [confirm, setConfirm] = useState(false);
  const isTask = editor.kind === "task";
  const field = (key: keyof typeof draft) => ({
    value: draft[key],
    onChange: (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => setDraft({ ...draft, [key]: e.target.value }),
  });
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const canDelete =
    editor.existing &&
    (isTask ||
      (columns.length > 1 && !tasks.some((t) => t.column === draft.id)));
  function save(e: React.FormEvent) {
    e.preventDefault();
    const key = isTask ? "title" : "name";
    if (!draft[key].trim()) return;
    const { name, ...task } = draft;
    if (isTask)
      dispatch(actions.saveTask({ ...task, title: task.title.trim() }));
    else dispatch(actions.saveColumn({ id: draft.id, name: name.trim() }));
    close();
  }
  return (
    <dialog
      ref={dialog}
      onCancel={close}
      aria-label={isTask ? "Task details" : "Column details"}
    >
      <motion.form initial={{ y: 6 }} animate={{ y: 0 }} onSubmit={save}>
        <h2>
          {editor.existing ? "Edit" : "New"} {editor.kind}
        </h2>
        <label>
          {isTask ? "Task title" : "Column name"}
          <input
            className="form-control"
            autoFocus
            required
            maxLength={160}
            {...field(isTask ? "title" : "name")}
          />
        </label>
        {isTask && (
          <>
            <label>
              Description
              <textarea
                className="form-control"
                rows={3}
                {...field("description")}
              />
            </label>
            <div className="fields">
              <label>
                Column
                <select className="form-control" {...field("column")}>
                  {columns.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Priority
                <select className="form-control" {...field("priority")}>
                  {priorities.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label>
                Assignee
                <input className="form-control" {...field("owner")} />
              </label>
              <label>
                Due date
                <input className="form-control" type="date" {...field("due")} />
              </label>
            </div>
            <label>
              Label
              <input
                className="form-control"
                placeholder="e.g. Design"
                {...field("label")}
              />
            </label>
          </>
        )}
        <footer>
          {canDelete && (
            <ClayButton
              type="button"
              displayType="danger"
              onClick={() => {
                if (!confirm) return setConfirm(true);
                dispatch(
                  actions[isTask ? "removeTask" : "removeColumn"](draft.id),
                );
                close();
              }}
            >
              {confirm ? "Confirm delete" : "Delete"}
            </ClayButton>
          )}
          <ClayButton type="button" displayType="secondary" onClick={close}>
            Cancel
          </ClayButton>
          <ClayButton
            type="submit"
            disabled={!draft[isTask ? "title" : "name"].trim()}
          >
            Save
          </ClayButton>
        </footer>
      </motion.form>
    </dialog>
  );
}
