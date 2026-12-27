import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Navigate } from "react-router-dom";
import PageShell from "@/components/PageShell";

const ProfilePage = () => {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <PageShell>
      <div className="wrap max-w-3xl space-y-8 py-10">
        <div className="flex flex-wrap items-center gap-5">
          <Avatar className="h-20 w-20">
            <AvatarImage src={user?.profile_photo} alt="" />
            <AvatarFallback className="text-2xl">
              {(user?.first_name?.[0] ?? user?.username?.[0] ?? "") + (user?.last_name?.[0] ?? "")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="page-title">{user?.first_name || user?.username} {user?.last_name}</h1>
            <p className="text-muted-foreground">@{user?.username} · {user?.email}</p>
          </div>
        </div>
        <p>{user?.bio || "No bio yet."}</p>
        <section className="space-y-3 rounded-lg border bg-card p-5 sm:p-6">
          <h2 className="text-xl font-semibold">My reports</h2>
          {user?.reports?.length ? (
            <ul className="divide-y">
              {user.reports.map((_, i) => <li key={i} className="py-3">Report #{i + 1}</li>)}
            </ul>
          ) : (
            <p className="text-muted-foreground">No reports available yet.</p>
          )}
        </section>
        <Button variant="outline" onClick={logout}>Log out</Button>
      </div>
    </PageShell>
  );
};

export default ProfilePage;
