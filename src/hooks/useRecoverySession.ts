import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export function useRecoverySession() {
  const [loading, setLoading] = useState(true);
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    const init = async () => {
      const hash = window.location.hash;

      if (!hash) {
        setInvalid(true);
        setLoading(false);
        return;
      }

      const params = new URLSearchParams(hash.substring(1));

      const access_token = params.get("access_token");
      const refresh_token = params.get("refresh_token");
      const type = params.get("type");

      if (!access_token || !refresh_token || type !== "recovery") {
        setInvalid(true);
        setLoading(false);
        return;
      }

      const { error } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });

      if (error) {
        console.error("Erro ao criar sessão:", error);
        setInvalid(true);
      }

      setLoading(false);
    };

    init();
  }, []);

  return { loading, invalid };
}
