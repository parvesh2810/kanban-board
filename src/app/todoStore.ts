import { configureStore } from "@reduxjs/toolkit";
import todoReducer, { type Todo } from "../features/todo/model/todoSlice";

export function createTodoStore(onError: () => void) {
  const theme = window.Liferay?.ThemeDisplay;
  const key = ["todo-cx.v1", theme?.getCompanyId?.() ?? "local", theme?.getScopeGroupId?.() ?? "local", theme?.getUserId?.() ?? "guest"].join(".");
  let saved: Todo[] = [];
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(data) && data.every(item => item && typeof item.id === "string" && typeof item.title === "string" && typeof item.done === "boolean")) saved = data;
    else onError();
  } catch { onError(); }
  const store = configureStore({reducer: todoReducer, preloadedState: saved});
  store.subscribe(() => {
    try { localStorage.setItem(key, JSON.stringify(store.getState())); } catch { onError(); }
  });
  return store;
}
