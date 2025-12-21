import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { selectFilterMode } from "../selectors";
import { setFilterMode } from "../todosSlice";
import type { FilterMode } from "../types";

export default function TodoFilter() {
  const filter = useAppSelector(selectFilterMode);
  const dispatch = useAppDispatch();

  const handleChange = (value: string) => {
    if (value === "all" || value === "active" || value === "completed") {
      dispatch(setFilterMode(value as FilterMode));
    }
  };

  return (
    <Tabs value={filter} onValueChange={handleChange}>
      <TabsList>
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="completed">Completed</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
