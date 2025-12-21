import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { goNextPage, goPrevPage } from "../todosSlice";
import { selectPage, selectTotalPages } from "../selectors";

export default function TodoPagination() {
  const page = useAppSelector(selectPage);
  const totalPages = useAppSelector(selectTotalPages);
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center justify-between pt-4">
      <Button
        variant="outline"
        disabled={page <= 1}
        onClick={() => dispatch(goPrevPage())}
      >
        Previous
      </Button>

      <span className="text-sm text-muted-foreground">
        Page {page} / {totalPages}
      </span>

      <Button
        variant="outline"
        disabled={page >= totalPages}
        onClick={() => dispatch(goNextPage())}
      >
        Next
      </Button>
    </div>
  );
}
