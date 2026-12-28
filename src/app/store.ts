import type { BoardState } from "../features/kanban/model/types";
import { configureStore } from "@reduxjs/toolkit";
import boardReducer from "../features/kanban/model/boardSlice";

export function createBoardStore(onError: () => void) {
  const theme = window.Liferay?.ThemeDisplay;
  const key = [
    "hello-cx.kanban.v1",
    theme?.getCompanyId?.() ?? "local",
    theme?.getScopeGroupId?.() ?? "local",
    theme?.getUserId?.() ?? "guest",
  ].join(".");
  let saved: BoardState | undefined;
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "null");
    if (data?.columns?.length && Array.isArray(data.tasks)) saved = data;
  } catch {
    onError();
  }
  const store = configureStore({
    reducer: boardReducer,
    preloadedState: saved,
  });
  store.subscribe(() => {
    try {
      localStorage.setItem(key, JSON.stringify(store.getState()));
    } catch {
      onError();
    }
  });
  return store;
}
