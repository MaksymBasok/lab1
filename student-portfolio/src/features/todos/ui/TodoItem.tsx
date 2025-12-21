import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useAppDispatch } from "@/app/hooks";
import { deleteTodoAsync, editTodoAsync, toggleTodoAsync } from "../todosThunks";
import { deleteTodoLocal, editTodoLocal, toggleTodoLocal } from "../todosSlice";
import { Todo } from "../types";

export default function TodoItem({ todo }: { todo: Todo }) {
  const dispatch = useAppDispatch();
  const checkboxId = `todo-${todo.id}`;
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  useEffect(() => {
    if (!isEditing) {
      setDraft(todo.title);
    }
  }, [isEditing, todo.title]);

  const handleSave = () => {
    const next = draft.trim();
    if (!next || next === todo.title) {
      setIsEditing(false);
      setDraft(todo.title);
      return;
    }

    dispatch(editTodoLocal({ id: todo.id, title: next }));
    if (!todo._temp) {
      dispatch(editTodoAsync({ id: todo.id, title: next }));
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(todo.title);
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-card/60 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-start gap-3">
        <Checkbox
          id={checkboxId}
          checked={todo.completed}
          onCheckedChange={(checked) => {
            dispatch(toggleTodoLocal({ id: todo.id, completed: Boolean(checked) }));
            if (!todo._temp) {
              dispatch(toggleTodoAsync({ id: todo.id, completed: Boolean(checked) }));
            }
          }}
        />

        <div className="flex-1 space-y-2">
          {isEditing ? (
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              autoFocus
            />
          ) : (
            <label
              htmlFor={checkboxId}
              className={`block text-sm leading-tight ${todo.completed ? "line-through text-muted-foreground" : ""}`}
            >
              {todo.title}
            </label>
          )}

          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button size="sm" onClick={handleSave}>
                  Save
                </Button>
                <Button variant="ghost" size="sm" onClick={handleCancel}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                Edit
              </Button>
            )}
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                dispatch(deleteTodoLocal(todo.id));
                if (!todo._temp) {
                  dispatch(deleteTodoAsync(todo.id));
                }
              }}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
