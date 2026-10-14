import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';
import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Camera, Upload, MapPin, Plus, Trash2, LogOut, ScanLine, BookOpen, Sprout, X, RefreshCw } from 'lucide-react';

const VARIETIES = ['Khalas', 'Fard', 'Khasab', 'Naghal', 'Majdool', 'Khunaizi', 'Barni', 'Mabseli'];

type Farm = { id: string; name: string; details: string | null; varieties: string[]; latitude: number | null; longitude: number | null };
type ScanResult = { variety: string; confidence: number; grade: 'jumbo1' | 'medium2' | 'spoiled'; size: string };

// ---- Mock AI API handlers (replace URLs with real model endpoints) ----
const hashOf = async (blob: Blob) => {
  const buf = new Uint8Array(await blob.slice(0, 4096).arrayBuffer());
  let h = 0; for (const b of buf) h = (h * 31 + b) >>> 0; return h;
};
async function callVarietyAPI(image: Blob) {
  await new Promise(r => setTimeout(r, 900));
  const h = await hashOf(image);
  return { variety: VARIETIES[h % VARIETIES.length], confidence: 0.82 + (h % 17) / 100 };
}
async function callQualityAPI(image: Blob) {
  await new Promise(r => setTimeout(r, 700));
  const h = (await hashOf(image)) >>> 3;
  const grades = ['jumbo1', 'medium2', 'spoiled'] as const;
  const grade = grades[h % 3];
  const size = grade === 'jumbo1' ? '42–48 mm' : grade === 'medium2' ? '32–38 mm' : 'n/a';
  return { grade, size };
}

const inputCls = 'w-full px-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm';
const card = 'bg-gradient-card border border-gold/20 rounded-2xl p-6 shadow-card';

const FarmerPortal = () => {
  const { isArabic } = useLanguage();
  const L = (en: string, ar: string) => (isArabic ? ar : en);
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signIn = async () => {
    const res = await lovable.auth.signInWithOAuth('google', { redirect_uri: `${window.location.origin}/farmers` });
    if (res.error) toast.error(res.error.message ?? 'Sign-in failed');
  };

  return (
    <div className="min-h-screen bg-background" dir={isArabic ? 'rtl' : 'ltr'}>
      <Navbar />
      <section className="relative pt-28 pb-12 overflow-hidden bg-gradient-hero">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-25">
          <source src="https://videos.pexels.com/video-files/5765826/5765826-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
        <div className="relative container mx-auto px-4 text-center">
          <Sprout className="w-10 h-10 text-gold mx-auto mb-3" />
          <h1 className="text-4xl md:text-5xl font-bold text-champagne tracking-wider">{L("Farmers' Portal", 'بوابة المزارعين')}</h1>
          <p className="mt-3 text-champagne/60 text-lg">{L('Manage your farms, scan your harvest, and sell smarter.', 'أدر مزارعك، افحص محصولك، وبِع بذكاء.')}</p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-10 space-y-10">
        {!ready ? null : !session ? (
          <div className={`${card} max-w-md mx-auto text-center space-y-4`}>
            <h2 className="text-2xl text-champagne">{L('Farmer Sign In', 'دخول المزارع')}</h2>
            <p className="text-champagne/50">{L('Sign in or create your farmer account with Google.', 'سجّل الدخول أو أنشئ حسابك عبر Google.')}</p>
            <button onClick={signIn} className="w-full py-3 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light shadow-gold">
              {L('Continue with Google', 'المتابعة باستخدام Google')}
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl text-champagne">
                {L('Welcome', 'مرحباً')}, <span className="text-gold">{session.user.user_metadata?.full_name ?? session.user.email}</span>
              </h2>
              <button onClick={async () => { await supabase.auth.signOut(); navigate('/farmers'); }} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gold/30 text-champagne/70 hover:text-champagne text-sm">
                <LogOut className="w-4 h-4" /> {L('Sign out', 'خروج')}
              </button>
            </div>
            <MyFarms userId={session.user.id} L={L} />
            <Scanner L={L} />
            <StandardsHub L={L} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

type LFn = (en: string, ar: string) => string;

const MyFarms = ({ userId, L }: { userId: string; L: LFn }) => {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const [vars, setVars] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data, error } = await supabase.from('farms').select('*').order('created_at', { ascending: false });
    if (error) toast.error(error.message); else setFarms(data as Farm[]);
  };
  useEffect(() => { load(); }, []);

  const save = () => {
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
      setOpen(false); setName(''); setDetails(''); setVars([]); load();
    }, () => { setSaving(false); toast.error(L('Please allow location access to add a farm', 'يرجى السماح بالوصول إلى الموقع لإضافة مزرعة')); },
    { enableHighAccuracy: true, timeout: 15000 });
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from('farms').delete().eq('id', id);
    if (error) toast.error(error.message); else load();
  };

  return (
    <section className={card}>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl text-champagne flex items-center gap-2"><MapPin className="w-5 h-5 text-gold" /> {L('My Farms', 'مزارعي')}</h3>
        <button onClick={() => setOpen(true)} className="flex items-center gap-1 px-4 py-2 rounded-lg bg-gold text-accent-foreground text-sm shadow-gold"><Plus className="w-4 h-4" /> {L('Add Farm', 'إضافة مزرعة')}</button>
      </div>
      {farms.length === 0 ? (
        <p className="text-champagne/40">{L('No farms yet. Add your first farm.', 'لا توجد مزارع بعد. أضف مزرعتك الأولى.')}</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {farms.map(f => (
            <div key={f.id} className="rounded-xl border border-gold/15 bg-forest-deep/40 overflow-hidden">
              {f.latitude != null && (
                <iframe title={f.name} className="w-full h-40 border-0" loading="lazy"
                  src={`https://maps.google.com/maps?q=${f.latitude},${f.longitude}&z=14&output=embed`} />
              )}
              <div className="p-4 space-y-2">
                <div className="flex justify-between">
                  <h4 className="text-lg text-champagne">{f.name}</h4>
                  <button onClick={() => remove(f.id)} className="text-champagne/40 hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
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
          <div className={`${card} w-full max-w-lg space-y-4`}>
            <div className="flex justify-between"><h4 className="text-xl text-champagne">{L('Add Farm', 'إضافة مزرعة')}</h4><button onClick={() => setOpen(false)}><X className="w-5 h-5 text-champagne/50" /></button></div>
            <input className={inputCls} placeholder={L('Farm name', 'اسم المزرعة')} value={name} onChange={e => setName(e.target.value)} />
            <textarea className={inputCls} rows={3} placeholder={L('Farm details (size, trees, irrigation...)', 'تفاصيل المزرعة (المساحة، الأشجار، الري...)')} value={details} onChange={e => setDetails(e.target.value)} />
            <div>
              <p className="text-xs text-gold/60 uppercase tracking-wider mb-2">{L('Date varieties available', 'أصناف التمور المتوفرة')}</p>
              <div className="flex flex-wrap gap-2">
                {VARIETIES.map(v => {
                  const on = vars.includes(v);
                  return <button key={v} type="button" onClick={() => setVars(on ? vars.filter(x => x !== v) : [...vars, v])}
                    className={`px-3 py-1.5 rounded-full text-sm border ${on ? 'bg-gold text-accent-foreground border-gold' : 'border-gold/30 text-champagne/70'}`}>{v}</button>;
                })}
              </div>
            </div>
            <p className="text-xs text-champagne/40 flex items-center gap-1"><MapPin className="w-3 h-3" /> {L('Your location is captured automatically — please tap "Allow" when asked.', 'سيتم تحديد موقعك تلقائياً — يرجى الضغط على "سماح" عند الطلب.')}</p>
            <button disabled={saving} onClick={save} className="w-full py-3 rounded-lg bg-gold text-accent-foreground text-sm shadow-gold disabled:opacity-50">
              {saving ? L('Getting location...', 'جارٍ تحديد الموقع...') : L('Allow Location & Save Farm', 'السماح بالموقع وحفظ المزرعة')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

const Scanner = ({ L }: { L: LFn }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [camOn, setCamOn] = useState(false);
  const [facing, setFacing] = useState<'environment' | 'user'>('environment');
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  const stop = () => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; setCamOn(false); };
  const start = async (mode = facing) => {
    stop();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mode } });
      streamRef.current = s; setCamOn(true);
      setTimeout(() => { if (videoRef.current) videoRef.current.srcObject = s; }, 0);
    } catch { toast.error(L('Camera access denied or unavailable', 'تم رفض الوصول إلى الكاميرا')); }
  };
  useEffect(() => stop, []);

  const analyze = async (blob: Blob) => {
    setBusy(true); setResult(null); setPreview(URL.createObjectURL(blob));
    const [v, q] = await Promise.all([callVarietyAPI(blob), callQualityAPI(blob)]);
    setResult({ ...v, ...q }); setBusy(false);
  };
  const capture = () => {
    const v = videoRef.current; if (!v) return;
    const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext('2d')?.drawImage(v, 0, 0);
    c.toBlob(b => b && analyze(b), 'image/jpeg', 0.9);
  };

  const gradeInfo = result && {
    jumbo1: { label: L('Jumbo — Class 1', 'جامبو — الدرجة الأولى'), advice: L('High Grade: Sell on the Faseela Gourmet Marketplace or for export.', 'درجة عالية: بِعها في سوق فصيلة الفاخر أو للتصدير.'), tone: 'text-gold' },
    medium2: { label: L('Medium — Class 2', 'متوسط — الدرجة الثانية'), advice: L('Mid Grade: Sell for date paste, syrup and Faseela food products, or local retail.', 'درجة متوسطة: بِعها لمعجون ودبس التمر ومنتجات فصيلة الغذائية أو للبيع المحلي.'), tone: 'text-champagne' },
    spoiled: { label: L('Low Quality / Spoiled', 'جودة منخفضة / تالف'), advice: L('Spoiled: Deposit in DATEBIN for bioethanol processing.', 'تالف: أودعها في DATEBIN لمعالجتها كوقود حيوي.'), tone: 'text-destructive' },
  }[result.grade];

  return (
    <section className={card}>
      <h3 className="text-xl text-champagne flex items-center gap-2 mb-5"><ScanLine className="w-5 h-5 text-gold" /> {L('AI Date Variety & Quality Scanner', 'ماسح الأصناف والجودة بالذكاء الاصطناعي')}</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="aspect-video rounded-xl bg-forest-deep/60 border border-gold/15 overflow-hidden flex items-center justify-center">
            {camOn ? <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              : preview ? <img src={preview} alt="scan" className="w-full h-full object-cover" />
              : <Camera className="w-12 h-12 text-champagne/20" />}
          </div>
          <div className="flex flex-wrap gap-2">
            {!camOn ? (
              <button onClick={() => start()} className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gold/30 text-champagne text-sm"><Camera className="w-4 h-4" /> {L('Open Camera', 'فتح الكاميرا')}</button>
            ) : (
              <>
                <button onClick={capture} className="px-4 py-2 rounded-lg bg-gold text-accent-foreground text-sm">{L('Capture & Scan', 'التقاط وفحص')}</button>
                <button onClick={() => { const m = facing === 'user' ? 'environment' : 'user'; setFacing(m); start(m); }} className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gold/30 text-champagne text-sm"><RefreshCw className="w-4 h-4" /> {L('Flip', 'تبديل')}</button>
                <button onClick={stop} className="px-3 py-2 rounded-lg border border-gold/30 text-champagne/60 text-sm">{L('Close', 'إغلاق')}</button>
              </>
            )}
            <label className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gold/30 text-champagne text-sm cursor-pointer">
              <Upload className="w-4 h-4" /> {L('Upload Photo', 'رفع صورة')}
              <input type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) { stop(); analyze(f); } }} />
            </label>
          </div>
        </div>
        <div className="space-y-3">
          {busy && <p className="text-gold animate-pulse">{L('Analyzing with AI models...', 'جارٍ التحليل بالذكاء الاصطناعي...')}</p>}
          {!busy && !result && <p className="text-champagne/40">{L('Scan or upload a photo of your dates to get variety, grade and sales advice.', 'افحص أو ارفع صورة لتمورك لمعرفة الصنف والدرجة ونصيحة البيع.')}</p>}
          {result && gradeInfo && (
            <>
              <div className="rounded-xl border border-gold/15 bg-forest-deep/40 p-4">
                <p className="text-xs text-gold/60 uppercase">{L('Detected Variety', 'الصنف المكتشف')}</p>
                <p className="text-2xl text-champagne">{result.variety} <span className="text-sm text-champagne/40">{Math.round(result.confidence * 100)}%</span></p>
              </div>
              <div className="rounded-xl border border-gold/15 bg-forest-deep/40 p-4">
                <p className="text-xs text-gold/60 uppercase">{L('Size & Grade', 'الحجم والدرجة')}</p>
                <p className={`text-2xl ${gradeInfo.tone}`}>{gradeInfo.label}</p>
                <p className="text-sm text-champagne/40">{result.size}</p>
              </div>
              <div className="rounded-xl border border-gold/30 bg-gold/5 p-4">
                <p className="text-xs text-gold/60 uppercase">{L('Sales Advice', 'نصيحة البيع')}</p>
                <p className="text-champagne">{gradeInfo.advice}</p>
              </div>
              <p className="text-xs text-champagne/30">{L('Demo results — connect the real AI models to get live analysis.', 'نتائج تجريبية — اربط نماذج الذكاء الاصطناعي الحقيقية للتحليل المباشر.')}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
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
          <button key={b} onClick={() => setBuyer(b)} className={`px-4 py-1.5 rounded-full text-sm border ${buyer === b ? 'bg-gold text-accent-foreground border-gold' : 'border-gold/30 text-champagne/70'}`}>
            {b === 'retail' ? L('Retail', 'التجزئة') : b === 'export' ? L('Export', 'التصدير') : L('Bio-processing', 'المعالجة الحيوية')}
          </button>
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
