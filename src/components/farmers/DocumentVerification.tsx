import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { AlertTriangle, BadgeCheck, Upload } from 'lucide-react';
import { documentSchema } from '@/lib/accountRules';
import { toast } from 'sonner';

export default function DocumentVerification({ userId, verified, L, onChange }: { userId: string; verified: boolean; L: (en: string, ar: string) => string; onChange: () => void }) {
  const [rows, setRows] = useState<Tables<'farmer_verifications'>[]>([]);
  const [type, setType] = useState('agricultural_card');
  const [holder, setHolder] = useState('');
  const [number, setNumber] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const load = async () => {
    const { data, error } = await supabase.from('farmer_verifications').select('*').eq('user_id', userId).order('created_at', { ascending: false });
    if (error) toast.error(error.message); else setRows(data ?? []);
  };
  useEffect(() => { void load(); }, [userId]);
  const submit = async () => {
    const parsed = documentSchema.safeParse({ holder_name: holder, registration_number: number });
    if (!parsed.success || !file) return toast.error(L('Enter the document holder, registration number and file.', 'أدخل اسم صاحب الوثيقة ورقم التسجيل والملف.'));
    if (!['application/pdf', 'image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) return toast.error(L('Use a PDF, JPG, PNG or WebP under 10 MB.', 'استخدم PDF أو JPG أو PNG أو WebP أقل من 10 ميجابايت.'));
    setBusy(true);
    try {
      const extension = file.type === 'application/pdf' ? 'pdf' : file.type.split('/')[1];
      const path = `${userId}/${crypto.randomUUID()}.${extension}`;
      const upload = await supabase.storage.from('farmer-documents').upload(path, file, { contentType: file.type });
      if (upload.error) throw upload.error;
      const { error } = await supabase.from('farmer_verifications').insert({ user_id: userId, document_type: type, file_path: path, holder_name: parsed.data.holder_name, registration_number: parsed.data.registration_number });
      if (error) throw error;
      toast.success(L('Document submitted for review.', 'تم إرسال الوثيقة للمراجعة.'));
      setFile(null); await load(); onChange();
    } catch (error) { toast.error(error instanceof Error ? error.message : L('Submission failed.', 'فشل الإرسال.')); }
    finally { setBusy(false); }
  };
  return <section className="border-t border-gold/20 py-8 space-y-5" id="verification">
    {verified ? <div className="flex items-center gap-2 text-gold"><BadgeCheck />{L('Verified farmer', 'مزارع موثّق')}</div> : <div role="alert" className="flex items-start gap-3 border border-destructive/50 bg-destructive/10 p-4 rounded-lg text-champagne"><AlertTriangle className="text-destructive shrink-0" /><div><h3 className="font-semibold">{L('Official document verification required', 'التحقق من الوثائق الرسمية مطلوب')}</h3><p className="text-sm mt-1">{L('Farm listings and collection requests remain locked until your document is reviewed and approved.', 'تبقى إضافة المزارع وطلبات الجمع مقفلة حتى مراجعة وثيقتك واعتمادها.')}</p></div></div>}
    <h3 className="text-xl text-champagne">{L('Official documents', 'الوثائق الرسمية')}</h3>
    {rows.map(row => <div key={row.id} className="border-b border-gold/15 pb-3 text-sm space-y-1"><p className="text-champagne">{row.holder_name} · <bdi>{row.registration_number}</bdi></p><p className="text-gold">{row.document_type === 'agricultural_card' ? L('Agricultural Possession Card', 'بطاقة الحيازة الزراعية') : L('Sijil Tijari', 'السجل التجاري')} — {row.status === 'pending' ? L('Awaiting review', 'بانتظار المراجعة') : row.status === 'verified' ? L('Approved', 'معتمد') : L('Rejected', 'مرفوض')}</p>{row.review_note && <p>{row.review_note}</p>}</div>)}
    {!verified && !rows.some(r => r.status === 'pending') && <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
      <div className="sm:col-span-2"><Label>{L('Document type', 'نوع الوثيقة')}</Label><Select value={type} onValueChange={setType}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="agricultural_card">{L('Omani Agricultural Possession Card', 'بطاقة الحيازة الزراعية العُمانية')}</SelectItem><SelectItem value="commercial_registration">{L('Sijil Tijari', 'السجل التجاري')}</SelectItem></SelectContent></Select></div>
      <div><Label htmlFor="document-holder">{L('Document holder', 'صاحب الوثيقة')}</Label><Input id="document-holder" maxLength={120} value={holder} onChange={e => setHolder(e.target.value)} /></div>
      <div><Label htmlFor="registration-number">{L('Registration number', 'رقم التسجيل')}</Label><Input id="registration-number" maxLength={40} value={number} onChange={e => setNumber(e.target.value)} /></div>
      <div className="sm:col-span-2"><Label htmlFor="official-document">{L('Upload or scan document', 'رفع أو تصوير الوثيقة')}</Label><Input id="official-document" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" onChange={e => setFile(e.target.files?.[0] ?? null)} /></div>
      <Button disabled={busy} onClick={submit} className="gap-2"><Upload className="w-4 h-4" />{busy ? L('Submitting…', 'جارٍ الإرسال…') : L('Submit for review', 'إرسال للمراجعة')}</Button>
    </div>}
  </section>;
}