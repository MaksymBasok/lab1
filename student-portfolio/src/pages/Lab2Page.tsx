import ProfileCard from "@/components/ProfileCard";

const users = [
  { id: 1, name: "Leanne Graham", role: "Frontend Developer", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leanne" },
  { id: 2, name: "Ervin Howell", role: "Backend Developer", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ervin" },
  { id: 3, name: "Clementine Bauch", role: "UI/UX Designer", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Clementine" },
];

export default function Lab2Page() {
  return (
    <div className="p-6">
      <h2 className="mb-4 text-2xl font-bold">Lab 2 - Props</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {users.map((u) => (
          <ProfileCard key={u.id} {...u} />
        ))}
      </div>
    </div>
  );
}
