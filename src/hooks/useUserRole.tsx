import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

export type UserRole = "admin" | "guest";

export const useUserRole = (session: Session | null) => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      if (!session?.user?.id) {
        setRole(null);
        setLoading(false);
        return;
      }
      // Try fetching role from Supabase (if available)
      try {
        const { data, error } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id)
          .maybeSingle();

        if (!error && data?.role) {
          setRole(data.role as UserRole);
          setLoading(false);
          return;
        }
      } catch (e) {
        // ignore — fall back to local dev roles
      }

      // Fallback for local development: check localStorage for an entry mapping
      // local user IDs to roles. This allows quickly marking the current user as
      // an admin without a Supabase backend. Format: { "local:<email>": "admin" }
      try {
        const raw = localStorage.getItem('local_auth_roles_v1');
        if (raw) {
          const map = JSON.parse(raw) as Record<string, UserRole>;
          const r = map[session.user.id];
          if (r) {
            setRole(r);
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        // ignore parse errors
      }

      // Default to guest if nothing found
      setRole(null);
      setLoading(false);
    };

    fetchRole();
  }, [session]);

  return { role, loading };
};
