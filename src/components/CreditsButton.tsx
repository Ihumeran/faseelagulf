import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Coins } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAccount } from '@/hooks/useAccount';
import { useLanguage } from '@/contexts/LanguageContext';
import { creditsToOmr, seedCodeSchema } from '@/lib/accountRules';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const CreditsButton = () => {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [awarded, setAwarded] = useState<number | null>(null);
  const { session, data, refresh } = useAccount();
  const { isArabic } = useLanguage();
  const L = (en: string, ar: string) => isArabic ? ar : en;
  const redeem = async () => {
    if (!session || busy) return;
    if (!seedCodeSchema.safeParse(code).success) return toast.error(L('Enter a 5-digit code starting with 620.', 'أدخل رمزاً من خمسة أرقام يبدأ بـ620.'));
    setBusy(true);
    const result = await supabase.rpc('redeem_seed_code', { _code: code });
    setBusy(false);
    if (result.error) return toast.error(result.error.message);
    setAwarded(result.data); setCode(''); void refresh();
  };

  return (
    <>
      <Button
        onClick={() => { setAwarded(null); setOpen(true); }}
        className="fixed top-20 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-forest-deep font-cinzel text-sm font-bold shadow-lg hover:bg-gold-light transition-all"
      >
        <Coins className="w-4 h-4" />
        {L('Credits', 'الرصيد')}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-forest-deep border-gold/20 text-champagne max-w-xs">
          <DialogHeader>
            <DialogTitle className="text-center text-gold font-cinzel text-2xl">
              {awarded === null ? L('Enter your Unique Code', 'أدخل رمزك الفريد') : L('Thank you for recycling!', 'شكراً لإعادة التدوير!')}
            </DialogTitle>
          </DialogHeader>
          {awarded !== null ? <p className="text-center text-xl text-gold">{L(`🎉 ${awarded} credits added!`, `🎉 تمت إضافة ${awarded} نقطة!`)}</p> : <>
            <p>{L('Credits', 'الرصيد')}: {data?.balance ?? 0} · {creditsToOmr(data?.balance ?? 0).toFixed(3)} OMR</p>
            {session ? <form className="space-y-3" onSubmit={e => { e.preventDefault(); void redeem(); }}><Label htmlFor="seed-code">{L('Unique code', 'الرمز الفريد')}</Label><Input id="seed-code" inputMode="numeric" maxLength={5} placeholder="620XX" value={code} onChange={e => setCode(e.target.value)} /><Button disabled={busy} type="submit" className="w-full">{busy ? L('Redeeming…', 'جارٍ الاسترداد…') : L('Redeem code', 'استرداد الرمز')}</Button></form> : <Button asChild><a href="/auth">{L('Sign in', 'تسجيل الدخول')}</a></Button>}
          </>}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreditsButton;
