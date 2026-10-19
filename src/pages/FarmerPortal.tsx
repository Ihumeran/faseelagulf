import OmanMap from '@/components/OmanMap';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';
import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PalmVideoBackground from '@/components/PalmVideoBackground';
import { analyzeDates, type Analysis } from '@/components/farmers/dateClassifier';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { batchResponse } from '@/components/farmers/batchResponse';
import type { Tables } from '@/integrations/supabase/types';
import faseelaLogo from '@/assets/faseela-logo.jpg';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Camera, Upload, MapPin, Plus, Trash2, LogOut, ScanLine, BookOpen, Sprout, X, RefreshCw, Info } from 'lucide-react';
import { STANDARDS, ROUTES, suggestion } from '@/components/farmers/routing';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import DocumentVerification from '@/components/farmers/DocumentVerification';
import AccountDetails from '@/components/AccountDetails';
import { useAccount } from '@/hooks/useAccount';
import { canListFarm, canSaveBatchResponse } from '@/lib/farmerPermissions';

const VARIETIES = ['Khalas', 'Fard', 'Khasab', 'Naghal', 'Mejdool', 'Khunaizi', 'Barni', 'Mabseli'];

type Farm = { id: string; name: string; details: string | null; varieties: string[]; latitude: number | null; longitude: number | null };

const inputCls = 'w-full px-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm';
const card = 'border-t border-gold/20 py-8';
const dialogCard = 'bg-gradient-card border border-gold/20 rounded-lg p-6 shadow-card';

const FarmerPortal = () => {
  const { isArabic } = useLanguage();
  const L = (en: string, ar: string) => (isArabic ? ar : en);
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [responseVersion, setResponseVersion] = useState(0);
  const account = useAccount();
  const verified = account.data?.verified ?? false;

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signIn = async () => {
    sessionStorage.setItem('faseela-auth-return', '/farmers');
    const res = await lovable.auth.signInWithOAuth('google', { redirect_uri: window.location.origin });
    if (res.error) toast.error(res.error.message ?? 'Sign-in failed');
  };

  return (
    <div className="relative min-h-screen bg-background isolate" dir={isArabic ? 'rtl' : 'ltr'}>
      <PalmVideoBackground fixed opacity={0.3} />
      <Navbar />
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden">
        <div className="relative container mx-auto px-4 text-center">
          <Sprout className="w-10 h-10 text-gold mx-auto mb-3" />
          <h1 className="text-4xl md:text-5xl font-bold text-champagne tracking-wider">{L("Farmers' Portal", 'بوابة المزارعين')}</h1>
          <p className="mt-3 text-champagne/60 text-lg">{L('Manage your farms, scan your harvest, and sell smarter.', 'أدر مزارعك، افحص محصولك، وبِع بذكاء.')}</p>
        </div>
      </section>

      <main className="relative container mx-auto px-4 py-10 space-y-10">
        {!ready ? null : !session ? (
          <div className={`${dialogCard} max-w-md mx-auto text-center space-y-4`}>
            <h2 className="min-w-0 max-w-full break-words text-2xl text-champagne">{L('Farmer Sign In', 'دخول المزارع')}</h2>
            <p className="text-champagne/50">{L('Sign in or create your farmer account with Google.', 'سجّل الدخول أو أنشئ حسابك عبر Google.')}</p>
            <Button variant="ghost" onClick={signIn} className="w-full py-3 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light shadow-gold">
              {L('Continue with Google', 'المتابعة باستخدام Google')}
            </Button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="min-w-0 max-w-full break-words text-2xl text-champagne">
                {L('Welcome', 'مرحباً')}, <span className="text-gold [overflow-wrap:anywhere]">{session.user.user_metadata?.full_name ?? session.user.email}</span>
              </h2>
              <Button variant="ghost" onClick={async () => { await supabase.auth.signOut(); navigate('/farmers'); }} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gold/30 text-champagne/70 hover:text-champagne text-sm">
                <LogOut className="w-4 h-4" /> {L('Sign out', 'خروج')}
              </Button>
            </div>
            <DocumentVerification userId={session.user.id} verified={verified} L={L} onChange={() => { void account.refresh(); }} />
            <AccountDetails farmer />
            <MyFarms userId={session.user.id} verified={verified} L={L} />
            <Scanner L={L} verified={verified} userId={session.user.id} onResponseSaved={() => setResponseVersion(v => v + 1)} />
            <ResponseHistory L={L} userId={session.user.id} version={responseVersion} />
            <StandardsHub L={L} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

type LFn = (en: string, ar: string) => string;

const MyFarms = ({ userId, verified, L }: { userId: string; verified: boolean; L: LFn }) => {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const [vars, setVars] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);
  const notify = () => { const channel = new BroadcastChannel('faseela-farms'); channel.postMessage('changed'); channel.close(); };

  const load = async () => {
    const { data, error } = await supabase.from('farms').select('*').eq('user_id', userId).order('created_at', { ascending: false });
    if (error) toast.error(error.message); else setFarms(data as Farm[]);
  };
  useEffect(() => { void load(); }, [userId]);
  const addFarm = () => {
    if (!canListFarm(verified)) return;
    setOpen(true); setPosition(null);
    navigator.geolocation?.getCurrentPosition(pos => setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude }), () => toast.error(L('Allow location access to preview your farm.', 'اسمح بالوصول إلى الموقع لمعاينة مزرعتك.')), { enableHighAccuracy: true, timeout: 15000 });
  };

  const save = () => {
    if (!canListFarm(verified)) return toast.error(L('Document approval is required.', 'اعتماد الوثيقة مطلوب.'));
    if (!name.trim()) return toast.error(L('Farm name is required', 'اسم المزرعة مطلوب'));
    if (!navigator.geolocation) return toast.error(L('Location not supported on this device', 'الموقع غير مدعوم'));
    setSaving(true);
    navigator.geolocation.getCurrentPosition(async pos => {
      const { error } = await supabase.from('farms').insert({
        user_id: userId, name: name.trim(), details: details.trim() || null, varieties: vars,
        latitude: pos.coords.latitude, longitude: pos.coords.longitude,
      });
      setSaving(false);
      if (error) return toast.error(error.message);
      toast.success(L('Farm added', 'تمت إضافة المزرعة'));
      notify();
      setOpen(false); setName(''); setDetails(''); setVars([]); load();
    }, () => { setSaving(false); toast.error(L('Please allow location access to add a farm', 'يرجى السماح بالوصول إلى الموقع لإضافة مزرعة')); },
    { enableHighAccuracy: true, timeout: 15000 });
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from('farms').delete().eq('id', id);
    if (error) toast.error(error.message); else { notify(); void load(); }
  };

  return (
    <section className={card}>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl text-champagne flex items-center gap-2"><MapPin className="w-5 h-5 text-gold" /> {L('My Farms', 'مزارعي')}</h3>
        <Button variant="ghost" disabled={!canListFarm(verified)} onClick={addFarm} className="flex items-center gap-1 px-4 py-2 rounded-lg bg-gold text-accent-foreground text-sm shadow-gold"><Plus className="w-4 h-4" /> {L('Add Farm', 'إضافة مزرعة')}</Button>
      </div>
      <div className="mb-5"><OmanMap height={300} /></div>
      {farms.length === 0 ? (
        <p className="text-champagne/40">{L('No farms yet. Add your first farm.', 'لا توجد مزارع بعد. أضف مزرعتك الأولى.')}</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {farms.map(f => (
            <div key={f.id} className="rounded-lg border border-gold/15 bg-forest-deep/40 overflow-hidden">
              {f.latitude != null && (
                <OmanMap lat={f.latitude} lng={f.longitude} height={180} title={f.name} />
              )}
              <div className="p-4 space-y-2">
                <div className="flex justify-between">
                  <h4 className="text-lg text-champagne">{f.name}</h4>
                  <Button variant="ghost" onClick={() => remove(f.id)} className="text-champagne/40 hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                </div>
                {f.details && <p className="text-sm text-champagne/50">{f.details}</p>}
                <div className="flex flex-wrap gap-1">{f.varieties.map(v => <span key={v} className="px-2 py-0.5 rounded-full bg-gold/10 text-gold text-xs">{v}</span>)}</div>
                {f.latitude != null && <p className="text-xs text-champagne/30">{f.latitude.toFixed(4)}, {f.longitude?.toFixed(4)}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur flex items-center justify-center p-4">
          <div className={`${dialogCard} w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-4`}>
            <div className="flex justify-between"><h4 className="text-xl text-champagne">{L('Add Farm', 'إضافة مزرعة')}</h4><Button variant="ghost" onClick={() => setOpen(false)}><X className="w-5 h-5 text-champagne/50" /></Button></div>
            <OmanMap lat={position?.lat} lng={position?.lng} height={200} title="Add farm location" />
            <input className={inputCls} placeholder={L('Farm name', 'اسم المزرعة')} value={name} onChange={e => setName(e.target.value)} />
            <textarea className={inputCls} rows={3} placeholder={L('Farm details (size, trees, irrigation...)', 'تفاصيل المزرعة (المساحة، الأشجار، الري...)')} value={details} onChange={e => setDetails(e.target.value)} />
            <div>
              <p className="text-xs text-gold/60 uppercase tracking-wider mb-2">{L('Date varieties available', 'أصناف التمور المتوفرة')}</p>
              <div className="flex flex-wrap gap-2">
                {VARIETIES.map(v => {
                  const on = vars.includes(v);
                  return <Button variant="ghost" key={v} type="button" onClick={() => setVars(on ? vars.filter(x => x !== v) : [...vars, v])}
                    className={`px-3 py-1.5 rounded-full text-sm border ${on ? 'bg-gold text-accent-foreground border-gold' : 'border-gold/30 text-champagne/70'}`}>{v}</Button>;
                })}
              </div>
            </div>
            <p className="text-xs text-champagne/40 flex items-center gap-1"><MapPin className="w-3 h-3" /> {L('Your location is captured automatically — please tap "Allow" when asked.', 'سيتم تحديد موقعك تلقائياً — يرجى الضغط على "سماح" عند الطلب.')}</p>
            <Button variant="ghost" disabled={saving} onClick={save} className="w-full py-3 rounded-lg bg-gold text-accent-foreground text-sm shadow-gold disabled:opacity-50">
              {saving ? L('Getting location...', 'جارٍ تحديد الموقع...') : L('Allow Location & Save Farm', 'السماح بالموقع وحفظ المزرعة')}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

const Scanner = ({ L, userId, verified, onResponseSaved }: { L: LFn; userId: string; verified: boolean; onResponseSaved: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [camOn, setCamOn] = useState(false);
  const [facing, setFacing] = useState<'environment' | 'user'>('environment');
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState(0);
  const [result, setResult] = useState<Analysis | null>(null);

  const stop = () => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; setCamOn(false); };
  const start = async (mode = facing) => {
    stop();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mode } });
      streamRef.current = s; setCamOn(true); setResult(null); setPreview(null);
      setTimeout(() => { if (videoRef.current) videoRef.current.srcObject = s; }, 0);
    } catch { toast.error(L('Camera access denied or unavailable', 'تم رفض الوصول إلى الكاميرا')); }
  };
  useEffect(() => stop, []);

  const STAGES = [L('Detecting dates…', 'جارٍ اكتشاف التمور…'), L('Classifying variety…', 'جارٍ تصنيف الصنف…'), L('Grading quality…', 'جارٍ تقييم الجودة…')];
  const [answered, setAnswered] = useState<'yes' | 'no' | null>(null);
  const [saving, setSaving] = useState(false);
  const [thanks, setThanks] = useState(false);
  const respond = async (yes: boolean) => {
    if (!result || saving || answered) return;
    if (!canSaveBatchResponse(verified, yes)) return toast.error(L('Your official document must be approved before requesting collection.', 'يجب اعتماد وثيقتك الرسمية قبل طلب الجمع.'));
    setSaving(true);
    const { error } = await supabase.from('batch_responses').insert(batchResponse(userId, result, yes));
    setSaving(false);
    if (error) { toast.error(L('Could not save your response', 'تعذّر حفظ ردك')); return; }
    setAnswered(yes ? 'yes' : 'no');
    onResponseSaved();
    if (yes) setThanks(true);
  };
  const analyze = async (blob: Blob) => {
    setBusy(true); setResult(null); setAnswered(null); setThanks(false); setStage(0); setPreview(URL.createObjectURL(blob));
    try {
      const res = analyzeDates(blob);
      for (let i = 1; i < 3; i++) { await new Promise(r => setTimeout(r, 600)); setStage(i); }
      setResult(await res);
    } catch { toast.error(L('Could not read this image', 'تعذّر قراءة الصورة')); }
    finally { setBusy(false); }
  };
  const capture = () => {
    const v = videoRef.current; if (!v) return;
    const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext('2d')?.drawImage(v, 0, 0);
    c.toBlob(b => { if (b) { stop(); analyze(b); } }, 'image/jpeg', 0.92);
  };

  const G = result && {
    premium: { label: L('Class 1 — Premium', 'الدرجة الأولى — ممتاز'), tone: 'text-gold', stroke: 'hsl(var(--gold))',
      sort: L('Sort into Class 1 trays. Keep whole, unblemished fruit together; remove any loose-skin pieces.', 'افرزها في صواني الدرجة الأولى. اجمع الثمار السليمة معاً وأزل ذات القشرة المنفصلة.'),
      sell: L('List on the Faseela Gourmet Marketplace or export in 1kg biodegradable gift boxes.', 'اعرضها في سوق فصيلة الفاخر أو صدّرها في علب هدايا قابلة للتحلل 1 كجم.') },
    standard: { label: L('Class 2 — Standard', 'الدرجة الثانية — قياسي'), tone: 'text-champagne', stroke: 'hsl(var(--champagne))',
      sort: L('Separate from premium stock. Re-check for bruising and dry in shade if moisture is high.', 'افصلها عن المخزون الممتاز. افحص الكدمات وجففها في الظل إذا كانت الرطوبة عالية.'),
      sell: L('Sell for date paste, syrup and Faseela food products, or local retail in 5kg crates.', 'بِعها لمعجون ودبس التمر ومنتجات فصيلة الغذائية أو للبيع المحلي في صناديق 5 كجم.') },
    low: { label: L('Low Grade / Spoiled', 'درجة منخفضة / تالف'), tone: 'text-destructive', stroke: 'hsl(var(--destructive))',
      sort: L('Isolate immediately to prevent mould spreading to healthy stock.', 'اعزلها فوراً لمنع انتشار العفن إلى المخزون السليم.'),
      sell: L('Deposit in DATEBIN for bioethanol processing; seeds can go to date-seed oil & coffee.', 'أودعها في DATEBIN لإنتاج الوقود الحيوي؛ ويمكن استخدام النوى لزيت وقهوة النوى.') },
  }[result.grade];
  const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

  return (
    <section className={card}>
      <h3 className="text-xl text-champagne flex items-center gap-2 mb-5"><ScanLine className="w-5 h-5 text-gold" /> {L('AI Date Variety & Quality Scanner', 'ماسح الأصناف والجودة بالذكاء الاصطناعي')}</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="relative aspect-video rounded-lg bg-forest-deep/60 border border-gold/15 overflow-hidden flex items-center justify-center">
            {camOn ? <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              : preview ? <img src={preview} alt="scan" className="w-full h-full object-cover" />
              : <Camera className="w-12 h-12 text-champagne/20" />}
            {busy && <div className="absolute bottom-2 start-2 px-2 py-1 rounded bg-background/70 text-gold text-xs font-mono">{STAGES[stage]}</div>}
          </div>
          <div className="flex flex-wrap gap-2">
            {!camOn ? (
              <Button variant="ghost" onClick={() => start()} className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gold/30 text-champagne text-sm"><Camera className="w-4 h-4" /> {L('Open Camera', 'فتح الكاميرا')}</Button>
            ) : (
              <>
                <Button variant="ghost" onClick={capture} className="px-4 py-2 rounded-lg bg-gold text-accent-foreground text-sm">{L('Capture & Scan', 'التقاط وفحص')}</Button>
                <Button variant="ghost" onClick={() => { const m = facing === 'user' ? 'environment' : 'user'; setFacing(m); start(m); }} className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gold/30 text-champagne text-sm"><RefreshCw className="w-4 h-4" /> {L('Flip', 'تبديل')}</Button>
                <Button variant="ghost" onClick={stop} className="px-3 py-2 rounded-lg border border-gold/30 text-champagne/60 text-sm">{L('Close', 'إغلاق')}</Button>
              </>
            )}
            <label className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gold/30 text-champagne text-sm cursor-pointer">
              <Upload className="w-4 h-4" /> {L('Upload Photo', 'رفع صورة')}
              <input type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) { stop(); analyze(f); } e.target.value = ''; }} />
            </label>
          </div>
        </div>
        <div className="space-y-3">
          {busy && (
            <div className="space-y-2">
              {STAGES.map((s, i) => (
                <div key={s} className={`flex items-center gap-2 text-sm transition-opacity ${i <= stage ? 'opacity-100' : 'opacity-30'}`}>
                  <span className={`w-2 h-2 rounded-full ${i < stage ? 'bg-gold' : i === stage ? 'bg-gold animate-pulse' : 'bg-champagne/30'}`} />
                  <span className="text-champagne/80">{s}</span>
                </div>
              ))}
            </div>
          )}
          {!busy && !result && <p className="text-champagne/40">{L('Scan or upload a photo of your dates to get variety, grade and sorting & sales advice.', 'افحص أو ارفع صورة لتمورك لمعرفة الصنف والدرجة ونصائح الفرز والبيع.')}</p>}
          {result && G && (
            <div className="space-y-3 animate-fade-in-up">
              <div className="rounded-lg border border-gold/15 bg-forest-deep/40 p-4">
                <div className="flex justify-between items-baseline">
                  <p className="text-xs text-gold/60 uppercase">{L('Detected Variety', 'الصنف المكتشف')}</p>
                  <p className="text-xs text-champagne/40">{L('Full batch', 'الدفعة كاملة')}</p>
                </div>
                <p className="text-2xl text-champagne">{result.variety} <span className="text-base text-gold font-mono">{pct(result.varietyConf)}</span></p>
                <div className="mt-3 space-y-1.5">
                  {(Object.entries(result.scores) as [string, number][]).sort((a, b) => b[1] - a[1]).map(([k, v]) => (
                    <div key={k} className="flex items-center gap-2 text-xs">
                      <span className="w-14 text-champagne/60">{k}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-champagne/10 overflow-hidden"><div className="h-full bg-gold transition-all duration-700" style={{ width: pct(v) }} /></div>
                      <span className="w-12 text-end font-mono text-champagne/50">{pct(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-gold/15 bg-forest-deep/40 p-4">
                <div className="flex items-center gap-2">
                  <p className="text-xs text-gold/60 uppercase">{L('Quality Grade', 'درجة الجودة')}</p>
                  <Popover>
                    <PopoverTrigger asChild><Button variant="ghost" size="icon" aria-label={L('Grade standard', 'معيار الدرجة')}><Info className="w-4 h-4 text-gold/70" /></Button></PopoverTrigger>
                    <PopoverContent dir={L("ltr", "rtl")} className="text-sm border-gold/30">
                      <img src={faseelaLogo} alt="Faseela" className="w-8 h-8 rounded-full ms-auto mb-2" />
                      <p className="font-semibold mb-1">{L(STANDARDS[result.grade].title.en, STANDARDS[result.grade].title.ar)}</p>
                      <p>{L(STANDARDS[result.grade].text.en, STANDARDS[result.grade].text.ar)}</p>
                    </PopoverContent>
                  </Popover>
                </div>
                <p className={`text-2xl ${G.tone}`}>{L(STANDARDS[result.grade].title.en, STANDARDS[result.grade].title.ar)} <span className="text-base font-mono text-champagne/50">{pct(result.gradeConf)}</span></p>
                <div className="grid grid-cols-3 gap-2 mt-3 text-center text-xs">
                  <div><p className="text-champagne/40">{L('Blemish', 'العيوب')}</p><p className="font-mono text-champagne">{pct(result.metrics.blemish)}</p></div>
                  <div><p className="text-champagne/40">{L('Uniformity', 'التجانس')}</p><p className="font-mono text-champagne">{pct(result.metrics.uniformity)}</p></div>
                  <div><p className="text-champagne/40">{L('Est. size', 'الحجم')}</p><p className="font-mono text-champagne">{result.metrics.sizeMm}</p></div>
                </div>
              </div>
              <div className="rounded-lg border border-gold/15 bg-forest-deep/40 p-4 space-y-2">
                <p className="text-xs text-gold/60 uppercase">{L('Commercial Destination', 'الوجهة التجارية')}</p>
                <p className="text-champagne text-sm">{L(ROUTES[result.grade].destination.en, ROUTES[result.grade].destination.ar)}</p>
                <p className="text-xs text-gold/60 uppercase pt-1">{L('Pits / Seeds', 'النوى')}</p>
                <p className="text-champagne/80 text-sm">{L(ROUTES.pits.destination.en, ROUTES.pits.destination.ar)}</p>
              </div>
              <div className="rounded-lg border border-gold/30 bg-gold/5 p-4 space-y-2">
                <p className="text-xs text-gold/60 uppercase">{L('Sorting Advice', 'نصيحة الفرز')}</p>
                <p className="text-champagne text-sm">{G.sort}</p>
              </div>
              <div className="rounded-lg border-2 border-gold/50 bg-gold/10 p-4 space-y-3">
                <p className="text-gold font-cinzel tracking-wide">{L('Faseela Value-Addition Suggestion Box', 'صندوق اقتراحات القيمة المضافة من فصيلة')}</p>
                <p className="text-xs text-champagne/60">{L('Illustrative OMR estimates — not a confirmed purchase offer.', 'تقديرات توضيحية بالريال العُماني — ليست عرض شراء مؤكداً.')}</p>
                <p className="text-champagne text-sm leading-relaxed">{suggestion(result.variety, result.grade, L('en', 'ar') === 'ar')}</p>
                {answered ? (
                  <p className="text-sm text-champagne/60">{answered === 'yes' ? L('Response saved: Yes', 'تم حفظ الرد: نعم') : L('Response saved: No', 'تم حفظ الرد: لا')}</p>
                ) : (
                  <div className="flex gap-3">
                    <Button variant="ghost" disabled={saving || !canSaveBatchResponse(verified, true)} onClick={() => respond(true)} className="px-6 py-2 rounded-lg bg-gold text-accent-foreground text-sm">{L('Yes', 'نعم')}</Button>
                    <Button variant="ghost" disabled={saving} onClick={() => respond(false)} className="px-6 py-2 rounded-lg border border-gold/40 text-champagne text-sm">{L('No', 'لا')}</Button>
                  </div>
                )}
                {!verified && <p className="text-sm text-destructive">{L('Document approval required to request collection.', 'اعتماد الوثيقة مطلوب لطلب الجمع.')}</p>}
              </div>
              <p className="text-xs text-champagne/30">{L('Simulated analysis based on colour & texture of your photo — for guidance only.', 'تحليل محاكى مبني على لون وملمس صورتك — للإرشاد فقط.')}</p>
              <Dialog open={thanks} onOpenChange={setThanks}>
                <DialogContent dir={L("ltr", "rtl")} className="border-gold/30">
                  <img src={faseelaLogo} alt="Faseela" className="w-10 h-10 rounded-full ms-auto me-6" />
                  <DialogHeader><DialogTitle>{L('Thank you!', 'شكراً لك!')}</DialogTitle></DialogHeader>
                  <p className="text-sm">{L('Thank you! Our agricultural partnerships team has logged your batch. Faseela will reach out to you shortly to provide all services for collecting your dates, managing transport, and supplying your produce to our consumer platform or upcycling facilities.', 'شكراً لك! سجّل فريق الشراكات الزراعية لدينا دفعتك. ستتواصل معك فصيلة قريباً لتقديم جميع خدمات جمع تمورك وإدارة النقل وتوريد منتجك إلى منصتنا الاستهلاكية أو منشآت إعادة التدوير.')}</p>
                </DialogContent>
              </Dialog>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const ResponseHistory = ({ L, userId, version }: { L: LFn; userId: string; version: number }) => {
  const [responses, setResponses] = useState<Tables<'batch_responses'>[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    supabase.from('batch_responses').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(20)
      .then(({ data, error }) => { if (active) { setFailed(Boolean(error)); setResponses(data ?? []); } });
    return () => { active = false; };
  }, [userId, version]);
  return <section className={card} aria-label={L('My batch responses', 'ردودي على الدفعات')}>
    <h3 className="text-xl text-champagne mb-5">{L('My batch responses', 'ردودي على الدفعات')}</h3>
    {failed ? <p className="text-destructive">{L('Could not load saved responses.', 'تعذّر تحميل الردود المحفوظة.')}</p>
      : !responses.length ? <p className="text-champagne/50">{L('No saved responses yet.', 'لا توجد ردود محفوظة بعد.')}</p>
      : <div className="divide-y divide-gold/15">{responses.map(response => {
        const grade = Object.keys(STANDARDS).find(key => STANDARDS[key as keyof typeof STANDARDS].title.en === response.grade) as keyof typeof STANDARDS | undefined;
        return <article key={response.id} className="py-4 space-y-1">
          <div className="flex flex-wrap justify-between gap-2"><h4 className="text-champagne">{response.variety} — {grade ? L(STANDARDS[grade].title.en, STANDARDS[grade].title.ar) : response.grade}</h4>
            <span className="text-gold text-sm">{response.accepted ? L('Yes', 'نعم') : L('No', 'لا')}</span></div>
          <p className="text-sm text-champagne/70">{grade ? L(ROUTES[grade].productLine.en, ROUTES[grade].productLine.ar) : response.product_line}</p>
          <p className="text-sm text-champagne/50"><bdi>{response.estimated_rate}</bdi> · {new Date(response.created_at).toLocaleDateString(L('en-OM', 'ar-OM'))}</p>
        </article>;
      })}</div>}
  </section>;
};

const PACK: Record<string, { grade: string; basket: number; box: number; crate: number }[]> = {
  retail: [{ grade: 'Class 1', basket: 0.5, box: 1, crate: 0 }, { grade: 'Class 2', basket: 0, box: 1, crate: 0 }, { grade: 'Spoiled', basket: 0, box: 0, crate: 0 }],
  export: [{ grade: 'Class 1', basket: 0, box: 1, crate: 5 }, { grade: 'Class 2', basket: 0, box: 0, crate: 5 }, { grade: 'Spoiled', basket: 0, box: 0, crate: 0 }],
  bio: [{ grade: 'Class 1', basket: 0, box: 0, crate: 0 }, { grade: 'Class 2', basket: 0, box: 0, crate: 5 }, { grade: 'Spoiled', basket: 0, box: 0, crate: 5 }],
};

const StandardsHub = ({ L }: { L: LFn }) => {
  const [buyer, setBuyer] = useState<'retail' | 'export' | 'bio'>('retail');
  const rows = [
    [L('Moisture', 'الرطوبة'), '≤ 26%', '≤ 30%'],
    [L('Skin adherence', 'التصاق القشرة'), L('Fully attached, ≤ 5% loose', 'ملتصقة بالكامل، ≤ 5% منفصلة'), L('≤ 10% loose skin', '≤ 10% قشرة منفصلة')],
    [L('Defects (blemish, bruise)', 'العيوب (بقع، كدمات)'), '≤ 5%', '≤ 10%'],
    [L('Insect / mould damage', 'ضرر الحشرات / العفن'), '0%', '≤ 1%'],
    [L('Uniform size & colour', 'تجانس الحجم واللون'), L('Required', 'مطلوب'), L('Reasonable', 'مقبول')],
  ];
  const tips = {
    retail: L('Retail: 1kg biodegradable boxes for Class 1 & 2; palm-leaf baskets (500g) for premium gifting.', 'التجزئة: صناديق قابلة للتحلل 1 كجم للدرجتين، وسلال سعف (500 جم) للهدايا الفاخرة.'),
    export: L('Export: 5kg bulk crates for volume, 1kg boxes for premium Class 1 shelf-ready lines.', 'التصدير: صناديق 5 كجم للكميات، وعلب 1 كجم للدرجة الأولى الجاهزة للعرض.'),
    bio: L('Bio-processing: 5kg crates of Class 2 and spoiled dates delivered to DATEBIN.', 'المعالجة الحيوية: صناديق 5 كجم من الدرجة الثانية والتالف تُسلَّم إلى DATEBIN.'),
  };
  return (
    <section className={card}>
      <h3 className="text-xl text-champagne flex items-center gap-2 mb-5"><BookOpen className="w-5 h-5 text-gold" /> {L('GCC Quality Standards & Weight Guide', 'معايير الجودة الخليجية ودليل الأوزان')}</h3>
      <div className="grid md:grid-cols-3 gap-3 mb-8">
        {(['premium', 'standard', 'low'] as const).map(g => (
          <div key={g} className="rounded-lg border border-gold/15 bg-forest-deep/40 p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-gold text-sm mb-1">{L(STANDARDS[g].title.en, STANDARDS[g].title.ar)}</p>
              <Popover><PopoverTrigger asChild><Button variant="ghost" size="icon" aria-label={`${L('Grade standard', 'معيار الدرجة')}: ${L(STANDARDS[g].title.en, STANDARDS[g].title.ar)}`}><Info /></Button></PopoverTrigger>
                <PopoverContent dir={L('ltr', 'rtl')} className="border-gold/30 text-sm">
                  <img src={faseelaLogo} alt="Faseela" className="w-8 h-8 rounded-full ms-auto mb-2" />
                  <p className="font-semibold mb-2">{L(STANDARDS[g].title.en, STANDARDS[g].title.ar)}</p>
                  <p>{L(STANDARDS[g].text.en, STANDARDS[g].text.ar)}</p>
                </PopoverContent>
              </Popover>
            </div>
            <p className="text-champagne/70 text-sm">{L(STANDARDS[g].text.en, STANDARDS[g].text.ar)}</p>
          </div>
        ))}
      </div>
      <h4 className="text-lg text-champagne mb-3">{L('Date Processing & Commercial Routing Matrix', 'مصفوفة معالجة التمور والتوجيه التجاري')}</h4>
      <div className="grid md:grid-cols-2 gap-3 mb-8">
        {Object.values(ROUTES).map(r => (
          <div key={r.key} className="rounded-lg border border-gold/15 bg-forest-deep/40 p-4 space-y-1">
            <p className="text-gold text-sm">{L(r.title.en, r.title.ar)}</p>
            <p className="text-champagne/60 text-xs">{L(r.traits.en, r.traits.ar)}</p>
            <p className="text-champagne text-sm"><span className="text-gold/70">{L('Destination: ', 'الوجهة: ')}</span>{L(r.destination.en, r.destination.ar)}</p>
            <p className="text-xs font-mono text-champagne/50">{r.rate}</p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm">
          <thead><tr className="text-gold/70 text-start"><th className="p-2 text-start">{L('Criterion', 'المعيار')}</th><th className="p-2 text-start">{L('Class 1', 'الدرجة الأولى')}</th><th className="p-2 text-start">{L('Class 2', 'الدرجة الثانية')}</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r[0]} className="border-t border-gold/10 text-champagne/80">{r.map((c, i) => <td key={i} className="p-2">{c}</td>)}</tr>)}</tbody>
        </table>
        <p className="text-xs text-champagne/30 mt-2">{L('Indicative values based on GSO date standards; check the latest official GSO/Omani specifications before export.', 'قيم استرشادية مبنية على معايير هيئة التقييس الخليجية؛ راجع أحدث المواصفات الرسمية قبل التصدير.')}</p>
      </div>
      <h4 className="text-lg text-champagne mb-3">{L('Weight & Packaging Guide', 'دليل الوزن والتغليف')}</h4>
      <div className="flex flex-wrap gap-2 mb-4">
        {(['retail', 'export', 'bio'] as const).map(b => (
          <Button variant="ghost" key={b} onClick={() => setBuyer(b)} className={`px-4 py-1.5 rounded-full text-sm border ${buyer === b ? 'bg-gold text-accent-foreground border-gold' : 'border-gold/30 text-champagne/70'}`}>
            {b === 'retail' ? L('Retail', 'التجزئة') : b === 'export' ? L('Export', 'التصدير') : L('Bio-processing', 'المعالجة الحيوية')}
          </Button>
        ))}
      </div>
      <div className="h-64">
        <ResponsiveContainer>
          <BarChart data={PACK[buyer]}>
            <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
            <XAxis dataKey="grade" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" unit="kg" />
            <Tooltip contentStyle={{ background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }} />
            <Bar dataKey="basket" name={L('Palm-leaf basket', 'سلة سعف')} fill="hsl(var(--gold-light))" />
            <Bar dataKey="box" name={L('1kg bio box', 'صندوق 1 كجم')} fill="hsl(var(--gold))" />
            <Bar dataKey="crate" name={L('5kg bulk crate', 'صندوق 5 كجم')} fill="hsl(var(--date-brown-light))" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-champagne/70">{tips[buyer]}</p>
    </section>
  );
};

export default FarmerPortal;
