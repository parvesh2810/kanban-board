import type { Task } from "./types";
import { nanoid } from "@reduxjs/toolkit";

export const priorities = ["High", "Normal", "Low"] as const;
export const freshTask = (column: string): Task => ({
  id: nanoid(),
  column,
  title: "",
  description: "",
  owner: "",
  due: "",
  label: "",
  priority: "Normal",
});
