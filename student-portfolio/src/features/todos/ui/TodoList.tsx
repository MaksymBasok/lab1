import { useAppSelector } from "@/app/hooks";
import { selectError, selectStatus, selectVisibleTodos } from "../selectors";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const todos = useAppSelector(selectVisibleTodos);
  const status = useAppSelector(selectStatus);
  const error = useAppSelector(selectError);

  if (status === "loading") {
    return (
      <div className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
        Loading tasks...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
        {error}
      </div>
    );
  }

  if (!todos.length) {
    return (
      <div className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
        No tasks to display.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </div>
  );
}
