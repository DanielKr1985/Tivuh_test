import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { AgentProfile } from '@/types';

export function useAgentProfile() {
  const [profile, setProfile] = useState<AgentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchProfile() {
    setLoading(true);
    const { data, error: err } = await supabase
      .from('agent_profile')
      .select('*')
      .eq('id', 1)
      .maybeSingle();
    if (err) setError(err.message);
    setProfile((data as AgentProfile | null) ?? null);
    setLoading(false);
  }

  useEffect(() => {
    fetchProfile();
    const channel = supabase
      .channel(`agent-profile-${crypto.randomUUID()}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'agent_profile' },
        (payload) => {
          const next = payload.new as AgentProfile | null;
          if (next) setProfile(next);
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { profile, loading, error, refetch: fetchProfile };
}
