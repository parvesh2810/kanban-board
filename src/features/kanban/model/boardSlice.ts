import type { BoardState, Column, Priority, Task } from "./types";
import { type PayloadAction, createSlice } from "@reduxjs/toolkit";

const columns = ["Backlog", "In progress", "In review", "Done"].map(
  (name, i) => ({ id: "stage-" + i, name }),
);
const examples: [string, string, Priority, string, number][] = [
  ["Map the onboarding journey", "Research", "High", "Maya Lee", 0],
  ["Write empty state copy", "Content", "Normal", "Sam Reed", 0],
  ["Prototype the welcome screen", "Design", "High", "Ada Chen", 1],
  ["Build the navigation shell", "Engineering", "Normal", "Eli Park", 1],
  ["Review the type scale", "Design", "Low", "Maya Lee", 2],
  ["Publish the project brief", "Planning", "Normal", "Sam Reed", 3],
];
const initialState: BoardState = {
  columns,
  tasks: examples.map(([title, label, priority, owner, stage], i) => ({
    id: "sample-" + i,
    title,
    label,
    priority,
    owner,
    column: columns[stage].id,
    description: "",
    due: "",
  })),
};

const slice = createSlice({
  name: "board",
  initialState,
  reducers: {
    saveTask(state, { payload }: PayloadAction<Task>) {
      const index = state.tasks.findIndex((task) => task.id === payload.id);
      if (index < 0) state.tasks.push(payload);
      else state.tasks[index] = payload;
    },
    removeTask(state, { payload }: PayloadAction<string>) {
      state.tasks = state.tasks.filter((task) => task.id !== payload);
    },
    moveTask(
      state,
      {
        payload: { id, column, before },
      }: PayloadAction<{ id: string; column: string; before?: string }>,
    ) {
      const index = state.tasks.findIndex((task) => task.id === id);
      if (
        index < 0 ||
        before === id ||
        !state.columns.some((stage) => stage.id === column)
      )
        return;
      const [task] = state.tasks.splice(index, 1);
      task.column = column;
      const target = state.tasks.findIndex((item) => item.id === before);
      state.tasks.splice(target < 0 ? state.tasks.length : target, 0, task);
    },
    saveColumn(state, { payload }: PayloadAction<Column>) {
      const column = state.columns.find((item) => item.id === payload.id);
      if (column) column.name = payload.name;
      else state.columns.push(payload);
    },
    removeColumn(state, { payload }: PayloadAction<string>) {
      if (
        state.columns.length > 1 &&
        !state.tasks.some((task) => task.column === payload)
      )
        state.columns = state.columns.filter((column) => column.id !== payload);
    },
  },
});
export const actions = slice.actions;
export default slice.reducer;
