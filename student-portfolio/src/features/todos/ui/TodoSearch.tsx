import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { selectSearch } from "../selectors";
import { setSearch } from "../todosSlice";

export default function TodoSearch() {
  const value = useAppSelector(selectSearch);
  const dispatch = useAppDispatch();

  return (
    <Input
      value={value}
      onChange={(e) => dispatch(setSearch(e.target.value))}
      placeholder="Search tasks..."
      className="max-w-xs"
    />
  );
}
