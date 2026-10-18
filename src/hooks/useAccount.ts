import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useSession } from './useSession';

export const useAccount = () => {
  const session = useSession();
  const client = useQueryClient();
  const id = session?.user.id;
  const query = useQuery({
    queryKey: ['account', id], enabled: Boolean(id), refetchInterval: 10000,
    queryFn: async () => {
      if (!id) return null;
      const [profile, credits, roles] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', id).maybeSingle(),
        supabase.from('credit_accounts').select('*').eq('user_id', id).maybeSingle(),
        supabase.from('user_roles').select('role').eq('user_id', id),
      ]);
      const error = profile.error || credits.error || roles.error;
      if (error) throw error;
      return { profile: profile.data, balance: credits.data?.balance ?? 0, verified: roles.data?.some(r => r.role === 'verified_farmer') ?? false, admin: roles.data?.some(r => r.role === 'admin') ?? false };
    },
  });
  return { session, ...query, refresh: () => client.invalidateQueries({ queryKey: ['account'] }) };
};