export type FilterMode = "all" | "active" | "completed";

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  userId?: number;
  _temp?: boolean;
};
