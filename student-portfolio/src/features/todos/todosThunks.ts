import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";
import type { Todo } from "./types";

type FetchArgs = { limit: number; skip: number };

export const fetchTodos = createAsyncThunk(
  "todos/fetch",
  async ({ limit, skip }: FetchArgs) => {
    const { data } = await api.get("/todos", { params: { limit, skip } });

    const items: Todo[] = (data?.todos ?? []).map((t: any) => ({
      id: Number(t.id),
      title: String(t.todo),
      completed: Boolean(t.completed),
      userId: t.userId ? Number(t.userId) : undefined,
      _temp: false,
    }));

    return {
      items,
      total: Number(data?.total ?? 0),
      limit: Number(data?.limit ?? limit),
      skip: Number(data?.skip ?? skip),
    };
  }
);

export const addTodoAsync = createAsyncThunk(
  "todos/add",
  async (title: string) => {
    const { data } = await api.post("/todos/add", {
      todo: title,
      completed: false,
      userId: 1,
    });

    const todo: Todo = {
      id: Number(data.id),
      title: String(data.todo),
      completed: Boolean(data.completed),
      userId: data.userId ? Number(data.userId) : 1,
      _temp: true,
    };

    return todo;
  }
);

export const toggleTodoAsync = createAsyncThunk(
  "todos/toggle",
  async ({ id, completed }: { id: number; completed: boolean }) => {
    await api.put(`/todos/${id}`, { completed });
    return { id, completed };
  }
);

export const editTodoAsync = createAsyncThunk(
  "todos/edit",
  async ({ id, title }: { id: number; title: string }) => {
    await api.put(`/todos/${id}`, { todo: title });
    return { id, title };
  }
);

export const deleteTodoAsync = createAsyncThunk(
  "todos/delete",
  async (id: number) => {
    await api.delete(`/todos/${id}`);
    return id;
  }
);
