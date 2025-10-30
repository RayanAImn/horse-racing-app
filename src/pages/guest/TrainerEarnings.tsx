import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

const TrainerEarnings = () => {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold">Trainer Earnings</h2>
      <p className="mt-4">Placeholder for trainer earnings report.</p>
    </div>
  );
};

export default TrainerEarnings;
