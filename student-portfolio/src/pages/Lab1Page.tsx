import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Lab1Page() {
  const [count, setCount] = useState(0);

  return (
    <div className="mx-auto max-w-md p-6">
      <Card>
        <CardHeader>
          <CardTitle>Lab 1 - useState</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>Counter example using React useState.</p>
          <Button onClick={() => setCount((c) => c + 1)}>
            Count: {count}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
