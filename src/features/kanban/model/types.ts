import type { priorities } from "./task";

export type Priority = (typeof priorities)[number];
export interface Task {
  id: string;
  title: string;
  description: string;
  owner: string;
  due: string;
  label: string;
  priority: Priority;
  column: string;
}
export interface Column {
  id: string;
  name: string;
}
export interface BoardState {
  columns: Column[];
  tasks: Task[];
}
export type Editor = (
  { kind: "task"; item: Task } | { kind: "column"; item: Column }
) & { existing?: boolean };
