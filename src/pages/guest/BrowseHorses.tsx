import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUserRole } from "@/hooks/useUserRole";
import { Session } from "@supabase/supabase-js";

const BrowseHorses = () => {
  const [session, setSession] = useState<Session | null>(null);
  const { role, loading } = useUserRole(session);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold">Browse Horses</h2>
      <p className="mt-4">Placeholder list of horses (local/demo data only).</p>
    </div>
  );
};

export default BrowseHorses;
