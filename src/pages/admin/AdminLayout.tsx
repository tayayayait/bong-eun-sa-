import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Link as LinkIcon, ListChecks, Sparkles, Users, QrCode, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) {
        navigate("/admin/login", { replace: true });
        return;
      }
      supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .in("role", ["super_admin", "content_manager", "analyst", "admin"])
        .maybeSingle()
        .then(({ data }) => {
          setIsAdmin(!!data);
          setReady(true);
        });
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate("/admin/login", { replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  if (!ready) return <div className="p-8 text-sm text-muted-foreground">불러오는 중…</div>;
  if (!isAdmin) return <div className="p-8">권한이 없습니다.</div>;

  const items = [
    { to: "/admin", label: "대시보드", icon: LayoutDashboard, end: true },
    { to: "/admin/links", label: "바로가기", icon: LinkIcon },
    { to: "/admin/tour/questions", label: "문항", icon: ListChecks },
    { to: "/admin/tour/results", label: "결과 유형", icon: Sparkles },
    { to: "/admin/submissions", label: "참여자", icon: Users },
    { to: "/admin/qr", label: "QR", icon: QrCode },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-56 flex-col border-r border-border bg-sidebar p-4 md:flex">
        <Link to="/admin" className="mb-6 font-serif text-lg font-bold">봉은사 관리</Link>
        <nav className="flex flex-1 flex-col gap-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                  isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary",
                )
              }
            >
              <it.icon className="h-4 w-4" /> {it.label}
            </NavLink>
          ))}
        </nav>
        <Button
          variant="ghost"
          size="sm"
          onClick={async () => {
            await supabase.auth.signOut();
            navigate("/admin/login");
          }}
        >
          <LogOut className="mr-2 h-4 w-4" /> 로그아웃
        </Button>
      </aside>
      <main className="flex-1 overflow-auto p-6"><Outlet /></main>
    </div>
  );
}
