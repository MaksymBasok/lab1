import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PersonalPage() {
  return (
    <div className="mx-auto max-w-3xl p-6">
      <Card>
        <CardHeader>
          <CardTitle>About the student</CardTitle>
        </CardHeader>
        <CardContent className="text-lg">
          Building a React portfolio with Redux Toolkit, shadcn/ui, and themed labs.
        </CardContent>
      </Card>
    </div>
  );
}
