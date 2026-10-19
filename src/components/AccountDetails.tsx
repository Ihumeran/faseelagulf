import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/hooks/useAccount';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { addressSchema, creditsToOmr, profileSchema } from '@/lib/accountRules';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';

export default function AccountDetails({ farmer = false }: { farmer?: boolean }) {
  const { session, data, refresh } = useAccount();
  const { isArabic } = useLanguage();
  const L = (en: string, ar: string) => isArabic ? ar : en;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [calculator, setCalculator] = useState('200');
  const [busy, setBusy] = useState(false);
  const [address, setAddress] = useState({ label: 'Home', recipient: '', address_line: '', city: '', phone: '' });
  useEffect(() => { setName(data?.profile?.full_name ?? ''); setPhone(data?.profile?.phone ?? ''); }, [data?.profile?.full_name, data?.profile?.phone]);
  const history = useQuery({ queryKey: ['account-history', session?.user.id], enabled: Boolean(session), refetchInterval: 5000, queryFn: async () => {
    if (!session) return null;
    const [orders, addresses, ledger, sales] = await Promise.all([
      supabase.from('orders').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
      supabase.from('addresses').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
      supabase.from('credit_ledger').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
      supabase.from('farmer_sales').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
    ]);
    const error = orders.error || addresses.error || ledger.error || sales.error;
    if (error) throw error;
    return { orders: orders.data ?? [], addresses: addresses.data ?? [], ledger: ledger.data ?? [], sales: sales.data ?? [] };
  }});
  const saveProfile = async () => {
    if (!session) return;
    const parsed = profileSchema.safeParse({ full_name: name, phone });
    if (!parsed.success) return toast.error(L('Enter your name and a valid phone number.', 'أدخل اسمك ورقم هاتف صالحاً.'));
    setBusy(true);
    const result = await supabase.from('profiles').upsert({ id: session.user.id, full_name: parsed.data.full_name, phone: parsed.data.phone });
    setBusy(false);
    if (result.error) return toast.error(result.error.message);
    void refresh(); toast.success(L('Profile saved.', 'تم حفظ الملف الشخصي.'));
  };
  const saveAddress = async () => {
    if (!session) return;
    const parsed = addressSchema.safeParse(address);
    if (!parsed.success) return toast.error(L('Complete all delivery address fields.', 'أكمل حقول عنوان التوصيل.'));
    setBusy(true);
    const result = await supabase.from('addresses').insert({ user_id: session.user.id, label: parsed.data.label, recipient: parsed.data.recipient, address_line: parsed.data.address_line, city: parsed.data.city, phone: parsed.data.phone });
    setBusy(false);
    if (result.error) return toast.error(result.error.message);
    setAddress({ label: 'Home', recipient: '', address_line: '', city: '', phone: '' }); void history.refetch(); toast.success(L('Address saved.', 'تم حفظ العنوان.'));
  };
  if (!session) return <Button asChild><a href="/auth">{L('Sign in to your account', 'سجل الدخول إلى حسابك')}</a></Button>;
  const date = (value: string) => new Date(value).toLocaleDateString(isArabic ? 'ar-OM' : 'en-OM');
  return <section className="space-y-6 border-t border-gold/20 py-8 text-champagne">
    <div className="flex flex-wrap justify-between gap-3"><h2 className="text-2xl">{L('My account', 'حسابي')}</h2><span className="text-gold">{data?.balance ?? 0} {L('credits', 'نقطة')} · {creditsToOmr(data?.balance ?? 0).toFixed(3)} OMR</span></div>
    <Tabs defaultValue="profile">
      <TabsList className="h-auto flex-wrap justify-start"><TabsTrigger value="profile">{L('Profile', 'الملف الشخصي')}</TabsTrigger><TabsTrigger value="orders">{L('Orders', 'الطلبات')}</TabsTrigger>{farmer && <TabsTrigger value="sales">{L('Selling history', 'سجل المبيعات')}</TabsTrigger>}<TabsTrigger value="addresses">{L('Addresses', 'العناوين')}</TabsTrigger><TabsTrigger value="credits">{L('Credits', 'الرصيد')}</TabsTrigger><TabsTrigger value="security">{L('Security', 'الأمان')}</TabsTrigger></TabsList>
      {history.error && <p role="alert" className="text-destructive">{L('Could not load account history.', 'تعذر تحميل سجل الحساب.')}</p>}
      <TabsContent value="profile" className="space-y-4 max-w-lg"><p className="break-all text-champagne/60">{session.user.email}</p><Label htmlFor="profile-name">{L('Full name', 'الاسم الكامل')}</Label><Input id="profile-name" value={name} maxLength={120} onChange={e => setName(e.target.value)} /><Label htmlFor="profile-phone">{L('Phone', 'الهاتف')}</Label><Input id="profile-phone" value={phone} maxLength={40} onChange={e => setPhone(e.target.value)} /><Button disabled={busy} onClick={() => void saveProfile()}>{L('Save profile', 'حفظ الملف الشخصي')}</Button></TabsContent>
      <TabsContent value="orders" className="divide-y divide-gold/20">{!history.data?.orders.length && <p className="py-4 text-champagne/60">{L('No purchases yet.', 'لا توجد مشتريات بعد.')}</p>}{history.data?.orders.map(order => <article className="py-4 space-y-2" key={order.id}><p>{date(order.created_at)} · {order.total_omr.toFixed(3)} OMR · {order.status}</p><p className="text-sm text-gold">{L('Payment', 'الدفع')}: {order.payment_method} · {order.credits_used} {L('credits used', 'نقطة مستخدمة')}</p>{Array.isArray(order.items) && order.items.map((item, i) => { if (!item || typeof item !== 'object' || Array.isArray(item)) return null; return <p key={i} className="text-sm">{String(item[isArabic ? 'name_ar' : 'name_en'] ?? item.product_id ?? '')} × {String(item.quantity ?? '')} · {String(item.unit_price ?? '')} OMR</p>; })}</article>)}</TabsContent>
      <TabsContent value="sales" className="divide-y divide-gold/20">{!history.data?.sales.length && <p className="py-4 text-champagne/60">{L('No collection requests yet.', 'لا توجد طلبات جمع بعد.')}</p>}{history.data?.sales.map(sale => <article key={sale.id} className="py-4 space-y-1"><p>{date(sale.created_at)} · {sale.status === 'collection_requested' ? L('Collection requested', 'تم طلب الجمع') : sale.status}</p><p>{sale.output}</p><p className="text-gold">{L('Earnings', 'الأرباح')}: {sale.earnings_omr.toFixed(3)} OMR · {sale.weight_kg === null ? L('Weight awaiting collection', 'الوزن بانتظار الجمع') : `${sale.weight_kg} kg`}</p></article>)}</TabsContent>
      <TabsContent value="addresses" className="space-y-5">{history.data?.addresses.map(row => <article key={row.id} className="flex justify-between gap-4 border-b border-gold/20 py-3"><div><p>{row.label} · {row.recipient}</p><p className="text-sm text-champagne/60">{row.address_line}, {row.city} · {row.phone}</p></div><Button size="icon" variant="ghost" aria-label={L('Delete address', 'حذف العنوان')} onClick={async () => { const result = await supabase.from('addresses').delete().eq('id', row.id); if (result.error) toast.error(result.error.message); else void history.refetch(); }}><Trash2 className="w-4 h-4" /></Button></article>)}<form className="grid sm:grid-cols-2 gap-3 max-w-2xl" onSubmit={e => { e.preventDefault(); void saveAddress(); }}>{(['label', 'recipient', 'address_line', 'city', 'phone'] as const).map(key => <div key={key}><Label htmlFor={`address-${key}`}>{({ label: L('Label', 'التسمية'), recipient: L('Recipient', 'المستلم'), address_line: L('Street address', 'عنوان الشارع'), city: L('City', 'المدينة'), phone: L('Phone', 'الهاتف') })[key]}</Label><Input id={`address-${key}`} value={address[key]} onChange={e => setAddress({ ...address, [key]: e.target.value })} /></div>)}<div className="sm:col-span-2"><Button type="submit" disabled={busy}>{L('Add address', 'إضافة عنوان')}</Button></div></form></TabsContent>
      <TabsContent value="credits" className="space-y-4"><div className="max-w-xs space-y-2"><Label htmlFor="credit-calculator">{L('Credit calculator', 'حاسبة الرصيد')}</Label><Input id="credit-calculator" type="number" min={0} value={calculator} onChange={e => setCalculator(e.target.value)} /><p className="text-gold">{creditsToOmr(Math.max(0, Number(calculator) || 0)).toFixed(3)} OMR</p></div>{!history.data?.ledger.length && <p>{L('No credit activity yet.', 'لا توجد حركة رصيد بعد.')}</p>}{history.data?.ledger.map(row => <p key={row.id} className="border-b border-gold/15 py-2 text-sm">{date(row.created_at)} · {row.reason} · <span className="text-gold">{row.amount > 0 ? '+' : ''}{row.amount}</span></p>)}</TabsContent>
      <TabsContent value="security" className="space-y-4 max-w-lg"><Label htmlFor="new-password">{L('New password', 'كلمة المرور الجديدة')}</Label><Input id="new-password" type="password" autoComplete="new-password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} /><Button disabled={busy || password.length < 8} onClick={async () => { setBusy(true); const result = await supabase.auth.updateUser({ password }); setBusy(false); if (result.error) toast.error(result.error.message); else { setPassword(''); toast.success(L('Password updated.', 'تم تحديث كلمة المرور.')); } }}>{L('Update password', 'تحديث كلمة المرور')}</Button></TabsContent>
    </Tabs>
  </section>;
}