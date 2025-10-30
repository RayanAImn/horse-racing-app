import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUserRole } from "@/hooks/useUserRole";
import { Session } from "@supabase/supabase-js";

const AddRace = () => {
  const [session, setSession] = useState<Session | null>(null);
  const { role, loading } = useUserRole(session);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;
  if (role !== "admin") return <div className="p-8">Access denied — Admins only.</div>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold">Add Race (Admin)</h2>
      <p className="mt-4">This is a placeholder page for adding races.</p>
    </div>
  );
};

export default AddRace;
