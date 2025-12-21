import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { selectLimit, selectPage, selectStatus, selectTotal } from "../selectors";
import { fetchTodos } from "../todosThunks";
import TodoFilter from "./TodoFilter";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import TodoPagination from "./TodoPagination";
import TodoSearch from "./TodoSearch";

export default function TodoPage() {
  const dispatch = useAppDispatch();
  const page = useAppSelector(selectPage);
  const limit = useAppSelector(selectLimit);
  const total = useAppSelector(selectTotal);
  const status = useAppSelector(selectStatus);

  useEffect(() => {
    dispatch(fetchTodos({ limit, skip: (page - 1) * limit }));
  }, [dispatch, page, limit]);

  return (
    <div className="mx-auto max-w-4xl p-6">
      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle>Todo List</CardTitle>
            <p className="text-sm text-muted-foreground">
              Updated with Redux Toolkit state and shadcn/ui components.
            </p>
          </div>
          <Badge variant={status === "loading" ? "secondary" : "outline"}>
            {status === "loading" ? "Syncing..." : `${total || 0} tasks`}
          </Badge>
        </CardHeader>

        <CardContent className="space-y-6">
          <TodoForm />
          <Separator />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TodoFilter />
            <TodoSearch />
          </div>
          <TodoList />
          <TodoPagination />
        </CardContent>
      </Card>
    </div>
  );
}
