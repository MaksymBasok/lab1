import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { FilterMode, Todo } from "./types";
import {
  addTodoAsync,
  deleteTodoAsync,
  editTodoAsync,
  fetchTodos,
  toggleTodoAsync,
} from "./todosThunks";

type TodosState = {
  items: Todo[];
  total: number;

  page: number;
  limit: number;

  filterMode: FilterMode;
  search: string;

  status: "idle" | "loading" | "success" | "error";
  error: string | null;
};

const initialState: TodosState = {
  items: [],
  total: 0,

  page: 1,
  limit: 10,

  filterMode: "all",
  search: "",

  status: "idle",
  error: null,
};

const slice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    setFilterMode(state, action: PayloadAction<FilterMode>) {
      state.filterMode = action.payload;
      state.page = 1;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
    },
    setLimit(state, action: PayloadAction<number>) {
      state.limit = action.payload;
      state.page = 1;
    },
    goNextPage(state) {
      const totalPages = Math.max(1, Math.ceil(state.total / state.limit));
      state.page = Math.min(totalPages, state.page + 1);
    },
    goPrevPage(state) {
      state.page = Math.max(1, state.page - 1);
    },

    toggleTodoLocal(state, action: PayloadAction<{ id: number; completed: boolean }>) {
      const t = state.items.find(x => x.id === action.payload.id);
      if (t) t.completed = action.payload.completed;
    },
    editTodoLocal(state, action: PayloadAction<{ id: number; title: string }>) {
      const t = state.items.find(x => x.id === action.payload.id);
      if (t) t.title = action.payload.title;
    },
    deleteTodoLocal(state, action: PayloadAction<number>) {
      state.items = state.items.filter(t => t.id !== action.payload);
      state.total = Math.max(0, state.total - 1);
    },
    addTodoLocal(state, action: PayloadAction<Todo>) {
      state.items.unshift(action.payload);
      state.total += 1;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTodos.pending, (s) => {
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchTodos.fulfilled, (s, a) => {
        const localTemps = s.items.filter(t => t._temp);
        s.status = "success";
        s.items = [...localTemps, ...a.payload.items];
        s.total = a.payload.total + localTemps.length;
      })
      .addCase(fetchTodos.rejected, (s, a) => {
        s.status = "error";
        s.error = a.error.message ?? "Fetch failed";
      })

      .addCase(addTodoAsync.fulfilled, (s, a) => {
        s.items.unshift(a.payload);
        s.total += 1;
      })

      .addCase(editTodoAsync.fulfilled, (s, a) => {
        const t = s.items.find(x => x.id === a.payload.id);
        if (t) t.title = a.payload.title;
      })

      .addCase(toggleTodoAsync.rejected, (s) => {
        s.error = s.error ?? "Toggle failed";
      })

      .addCase(editTodoAsync.rejected, (s) => {
        s.error = s.error ?? "Edit failed";
      })

      .addCase(deleteTodoAsync.rejected, (s) => {
        s.error = s.error ?? "Delete failed";
      });
  },
});

export const {
  setFilterMode,
  setSearch,
  setLimit,
  goNextPage,
  goPrevPage,
  toggleTodoLocal,
  editTodoLocal,
  deleteTodoLocal,
  addTodoLocal,
} = slice.actions;

export default slice.reducer;
