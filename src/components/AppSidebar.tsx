import { Home, UserPlus, Trash2, ArrowRightLeft, CheckCircle, Search, Trophy, DollarSign, MapPin, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { UserRole } from "@/hooks/useUserRole";

interface AppSidebarProps {
  role: UserRole | null;
}

export function AppSidebar({ role }: AppSidebarProps) {
  const { state } = useSidebar();
  const navigate = useNavigate();
  const { toast } = useToast();
  const collapsed = state === "collapsed";

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to sign out",
      });
    } else {
      navigate("/auth");
    }
  };

  // Local dev admin toggle: works when the local auth stub is used.
  const handleToggleAdmin = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id;
      if (!userId) {
        toast({ title: 'No user', description: 'Sign in first to toggle admin.' });
        return;
      }

      const raw = localStorage.getItem('local_auth_roles_v1');
      const map = raw ? JSON.parse(raw) as Record<string, string> : {};
      if (map[userId] === 'admin') {
        delete map[userId];
        localStorage.setItem('local_auth_roles_v1', JSON.stringify(map));
        toast({ title: 'Dev role removed', description: 'User is now Guest locally.' });
      } else {
        map[userId] = 'admin';
        localStorage.setItem('local_auth_roles_v1', JSON.stringify(map));
        toast({ title: 'Dev admin', description: 'User is now Admin locally.' });
      }
      // reload to let hooks pick up role change
      location.reload();
    } catch (e) {
      toast({ variant: 'destructive', title: 'Error', description: 'Unable to toggle admin.' });
    }
  };

  const adminItems = [
    { title: "Dashboard", url: "/dashboard", icon: Home },
    { title: "Add Race", url: "/admin/add-race", icon: UserPlus },
    { title: "Delete Owner", url: "/admin/delete-owner", icon: Trash2 },
    { title: "Move Horse", url: "/admin/move-horse", icon: ArrowRightLeft },
    { title: "Approve Trainer", url: "/admin/approve-trainer", icon: CheckCircle },
  ];

  const guestItems = [
    { title: "Dashboard", url: "/dashboard", icon: Home },
    { title: "Browse Horses", url: "/guest/browse-horses", icon: Search },
    { title: "Winning Trainers", url: "/guest/winning-trainers", icon: Trophy },
    { title: "Trainer Earnings", url: "/guest/trainer-earnings", icon: DollarSign },
    { title: "Track Statistics", url: "/guest/track-stats", icon: MapPin },
  ];

  const items = role === "admin" ? adminItems : guestItems;

  return (
    <Sidebar className={collapsed ? "w-14" : "w-60"}>
      <SidebarTrigger className="m-2 self-end" />
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {!collapsed && (role === "admin" ? "Admin Panel" : "Guest Portal")}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className={({ isActive }) =>
                        isActive ? "bg-sidebar-accent font-medium" : ""
                      }
                    >
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
          {/* Dev-only admin toggle (visible when a local session exists) */}
          <div className="p-4">
            <Button variant="ghost" className="w-full" onClick={handleToggleAdmin}>
              {!collapsed && <span>Toggle Dev Admin</span>}
            </Button>
          </div>
        <div className="mt-auto p-4">
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full"
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span className="ml-2">Logout</span>}
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
