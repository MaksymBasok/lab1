import { Card, CardContent } from "@/components/ui/card";

type Props = {
  name: string;
  role: string;
  avatarUrl: string;
};

export default function ProfileCard({ name, role, avatarUrl }: Props) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-2 p-4">
        <img src={avatarUrl} alt={name} className="w-20 h-20 rounded-full" />
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-muted-foreground">{role}</p>
      </CardContent>
    </Card>
  );
}
