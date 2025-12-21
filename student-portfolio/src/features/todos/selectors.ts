import type { RootState } from "@/app/store";

export const selectTodosState = (s: RootState) => s.todos;

export const selectTodos = (s: RootState) => s.todos.items;
export const selectStatus = (s: RootState) => s.todos.status;
export const selectError = (s: RootState) => s.todos.error;

export const selectPage = (s: RootState) => s.todos.page;
export const selectLimit = (s: RootState) => s.todos.limit;
export const selectTotal = (s: RootState) => s.todos.total;

export const selectFilterMode = (s: RootState) => s.todos.filterMode;
export const selectSearch = (s: RootState) => s.todos.search;

export const selectTotalPages = (s: RootState) =>
  Math.max(1, Math.ceil(s.todos.total / s.todos.limit));

export const selectVisibleTodos = (s: RootState) => {
  const { items, filterMode, search } = s.todos;

  const q = search.trim().toLowerCase();
  let arr = items;

  if (q) arr = arr.filter(t => t.title.toLowerCase().includes(q));
  if (filterMode === "active") arr = arr.filter(t => !t.completed);
  if (filterMode === "completed") arr = arr.filter(t => t.completed);

  return arr;
};
