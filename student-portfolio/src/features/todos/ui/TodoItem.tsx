import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useAppDispatch } from "@/app/hooks";
import { deleteTodoAsync, toggleTodoAsync } from "../todosThunks";
import { deleteTodoLocal, toggleTodoLocal } from "../todosSlice";
import { Todo } from "../types";

export default function TodoItem({ todo }: { todo: Todo }) {
  const dispatch = useAppDispatch();
  const checkboxId = `todo-${todo.id}`;

  return (
    <div className="flex items-center justify-between rounded-lg border bg-card/60 p-3">
      <label htmlFor={checkboxId} className="flex flex-1 items-center gap-3">
        <Checkbox
          id={checkboxId}
          checked={todo.completed}
          onCheckedChange={(checked) => {
            dispatch(toggleTodoLocal({ id: todo.id, completed: Boolean(checked) }));
            dispatch(toggleTodoAsync({ id: todo.id, completed: Boolean(checked) }));
          }}
        />
        <span
          className={`text-sm ${todo.completed ? "line-through text-muted-foreground" : ""}`}
        >
          {todo.title}
        </span>
      </label>

      <div className="flex items-center gap-2 pl-3">
        <Button
          variant="destructive"
          size="sm"
          onClick={() => {
            dispatch(deleteTodoLocal(todo.id));
            dispatch(deleteTodoAsync(todo.id));
          }}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
