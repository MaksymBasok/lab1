import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl p-6 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Student Portfolio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p>React SPA with shadcn/ui, Redux Toolkit and React Router.</p>

          <div className="flex flex-col gap-2">
            <Link to="/personal">
              <Button>Personal page</Button>
            </Link>
            <Link to="/lab1">
              <Button variant="outline">Lab 1 - useState</Button>
            </Link>
            <Link to="/lab2">
              <Button variant="outline">Lab 2 - Props & Components</Button>
            </Link>
            <Link to="/todo-list">
              <Button variant="secondary">Todo List (Labs 3-6)</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
