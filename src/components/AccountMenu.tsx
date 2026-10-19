import { useNavigate } from 'react-router-dom';
import { UserRound, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel } from '@/components/ui/dropdown-menu';
import { useAccount } from '@/hooks/useAccount';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

export default function AccountMenu() {
  const { session, data } = useAccount();
  const { isArabic } = useLanguage();
  const navigate = useNavigate();
  if (!session) return null;
  const name = data?.profile?.full_name || session.user.user_metadata?.full_name || session.user.email || '';
  return <DropdownMenu>
    <DropdownMenuTrigger asChild><Button variant="ghost" className="gap-2 text-champagne" aria-label={isArabic ? 'حسابي' : 'My account'}><span className="h-8 w-8 rounded-full bg-gold/15 text-gold flex items-center justify-center"><UserRound className="h-4 w-4" /></span><span className="max-w-28 truncate text-sm">{name}</span></Button></DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="max-w-72">
      <DropdownMenuLabel className="truncate">{name}</DropdownMenuLabel>
      <DropdownMenuItem onClick={() => navigate('/account')}>{isArabic ? 'حسابي والطلبات' : 'Account & orders'}</DropdownMenuItem>
      <DropdownMenuItem asChild><a href="/farmers" target="_blank" rel="noopener noreferrer">{isArabic ? 'حساب المزارع' : 'Farmer account'}</a></DropdownMenuItem>
      <DropdownMenuItem onClick={async () => { await supabase.auth.signOut(); navigate('/'); }}><LogOut className="h-4 w-4 me-2" />{isArabic ? 'تسجيل الخروج' : 'Sign Out'}</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>;
}