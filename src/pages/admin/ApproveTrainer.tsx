import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUserRole } from "@/hooks/useUserRole";
import { Session } from "@supabase/supabase-js";

const ApproveTrainer = () => {
  const [session, setSession] = useState<Session | null>(null);
  const { role, loading } = useUserRole(session);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;
  if (role !== "admin") return <div className="p-8">Access denied — Admins only.</div>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold">Approve Trainer (Admin)</h2>
      <p className="mt-4">Placeholder page for approving trainers.</p>
    </div>
  );
};

export default ApproveTrainer;
