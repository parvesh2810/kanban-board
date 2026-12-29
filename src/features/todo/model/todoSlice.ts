import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export interface Todo { id: string; title: string; done: boolean }
const slice = createSlice({
  name: "todos",
  initialState: [] as Todo[],
  reducers: {
    add: {
      prepare: (title: string) => ({payload: {id: nanoid(), title, done: false}}),
      reducer: (state, action: PayloadAction<Todo>) => {state.unshift(action.payload)},
    },
    toggle(state, action: PayloadAction<string>) {
      const item = state.find(todo => todo.id === action.payload);
      if (item) item.done = !item.done;
    },
    remove: (state, action: PayloadAction<string>) => state.filter(todo => todo.id !== action.payload),
  },
});
export const {add, toggle, remove} = slice.actions;
export default slice.reducer;
