import {useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import ClayButton from "@clayui/button";
import {add, toggle, remove, type Todo} from "./model/todoSlice";

export default function TodoApp() {
  const todos = useSelector((state: Todo[]) => state, {
    devModeChecks: {identityFunctionCheck: "never"},
  });
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("All");
  const visible = todos.filter(todo => filter === "All" || todo.done === (filter === "Completed"));
  return <section aria-label="To-do list">
    <header><h2>My to-dos</h2><span>{todos.filter(todo => !todo.done).length} open</span></header>
    <form onSubmit={event => { event.preventDefault(); if (title.trim()) { dispatch(add(title.trim())); setTitle(""); } }}>
      <input className="form-control" aria-label="New to-do" placeholder="What needs doing?" value={title} maxLength={240} onChange={event => setTitle(event.target.value)} />
      <ClayButton type="submit" disabled={!title.trim()}>Add</ClayButton>
    </form>
    <nav aria-label="Filter to-dos">{["All","Active","Completed"].map(value => <ClayButton key={value} size="sm" displayType={value === filter ? "primary" : "secondary"} aria-pressed={value === filter} onClick={() => setFilter(value)}>{value}</ClayButton>)}</nav>
    <ul>{visible.map(todo => <li key={todo.id}><label><input type="checkbox" checked={todo.done} onChange={() => dispatch(toggle(todo.id))}/><span>{todo.title}</span></label>
    <ClayButton size="sm" displayType="link" aria-label={'Delete '+todo.title} onClick={() => dispatch(remove(todo.id))}>Delete</ClayButton></li>)}</ul>
    {!visible.length && <p>{filter === "All" ? "Your list is empty." : "No "+filter.toLowerCase()+" to-dos."}</p>}
  </section>;
}
