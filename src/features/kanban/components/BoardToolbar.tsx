import ClayButton from "@clayui/button";
import { priorities } from "../model/task";

export default function BoardToolbar({
  view,
  setView,
  query,
  search,
  priority,
  filter,
  count,
  onAddColumn,
}: {
  view: string;
  setView(value: string): void;
  query: string;
  search(value: string): void;
  priority: string;
  filter(value: string): void;
  count: number;
  onAddColumn(): void;
}) {
  return (
    <>
      {" "}
      <nav aria-label="Board view">
        {["Board", "List"].map((v) => (
          <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>
            {v}
          </button>
        ))}
      </nav>
      <section className="toolbar">
        <input
          className="form-control"
          aria-label="Search tasks"
          type="search"
          placeholder="Search tasks…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <select
          className="form-control"
          aria-label="Filter by priority"
          value={priority}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">All priorities</option>
          {priorities.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <span>
          {count} {count === 1 ? "task" : "tasks"}
        </span>
        <ClayButton displayType="secondary" size="sm" onClick={onAddColumn}>
          ＋ Column
        </ClayButton>
      </section>
    </>
  );
}
