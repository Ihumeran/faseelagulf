import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import OmanMap from './OmanMap';
import { useLanguage } from '@/contexts/LanguageContext';
import { farms, Farm } from '@/data/farms';
import { MapPin, X } from 'lucide-react';
import DateBuyingFlow from './DateBuyingFlow';

const FarmMap = () => {
  const { lang, t } = useLanguage();
  const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);
  const [buyingFarm, setBuyingFarm] = useState<Farm | null>(null);
  const [community, setCommunity] = useState<Farm[]>([]);

  // Farms registered by farmers in the Farmers' Portal
  useEffect(() => {
    const load = () => supabase.from('farms').select('id,name,details,varieties,latitude,longitude').order('created_at', { ascending: false })
      .then(({ data }) => setCommunity((data ?? []).map(f => ({
        id: f.id, nameEn: f.name, nameAr: f.name, regionEn: 'Partner farm', regionAr: 'مزرعة شريكة',
        descEn: f.details ?? 'Local farm on Faseela', descAr: f.details ?? 'مزرعة محلية على فصيلة',
        lat: f.latitude ?? 23.6, lng: f.longitude ?? 58.4,
        dateTypes: f.varieties.map(v => ({ nameEn: v, nameAr: v, emoji: '🌴' })), pricePerKg: 3.5,
      }))));
    load();
    const id = setInterval(load, 3000);
    const channel = new BroadcastChannel('faseela-farms');
    channel.onmessage = () => { void load(); };
    window.addEventListener('focus', load);
    return () => { clearInterval(id); channel.close(); window.removeEventListener('focus', load); };
  }, []);
  const allFarms = [...community, ...farms];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-center text-champagne mb-8">
        {t('dates.title')}
      </h2>

      <OmanMap />
      <h3 className="text-xl text-champagne">{lang === 'ar' ? 'مزارع محلية مصدّرة' : 'Sourced Local Farms'}</h3>

      {/* Farm cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allFarms.map(farm => {
          const name = lang === 'ar' ? farm.nameAr : farm.nameEn;
          const region = lang === 'ar' ? farm.regionAr : farm.regionEn;
          const desc = lang === 'ar' ? farm.descAr : farm.descEn;
          return (
            <div
              key={farm.id}
              className="rounded-xl bg-gradient-card border border-gold/10 p-5 hover:border-gold/30 transition-all cursor-pointer"
              onClick={() => setSelectedFarm(farm)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-cinzel font-semibold text-champagne">{name}</h3>
                  <p className="text-xs text-gold/60">{region}</p>
                </div>
                <MapPin className="w-5 h-5 text-gold/40" />
              </div>
              <p className="text-sm text-champagne/50 font-cormorant mb-3">{desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {farm.dateTypes.map(dt => (
                  <span key={dt.nameEn} className="text-xs px-2 py-1 rounded-full bg-gold/10 text-gold/80">
                    {dt.emoji} {lang === 'ar' ? dt.nameAr : dt.nameEn}
                  </span>
                ))}
              </div>
              <p className="text-xs text-champagne/40">{farm.pricePerKg.toFixed(3)} OMR / kg</p>
            </div>
          );
        })}
      </div>

      {/* Farm detail popup */}
      {selectedFarm && !buyingFarm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 backdrop-blur-sm p-4" onClick={() => setSelectedFarm(null)}>
          <div className="relative bg-gradient-card border border-gold/20 rounded-2xl max-w-md w-full p-8 shadow-card" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedFarm(null)} className="absolute top-4 right-4 text-champagne/40 hover:text-champagne">
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <p className="text-4xl mb-3">🌴</p>
              <h3 className="text-2xl font-cinzel font-bold text-champagne">
                {lang === 'ar' ? selectedFarm.nameAr : selectedFarm.nameEn}
              </h3>
              <p className="text-sm text-gold/60 mt-1">{lang === 'ar' ? selectedFarm.regionAr : selectedFarm.regionEn}</p>
              <p className="text-sm text-champagne/50 font-cormorant mt-3">
                {lang === 'ar' ? selectedFarm.descAr : selectedFarm.descEn}
              </p>
            </div>

            {/* Embedded map */}
            <div className="w-full h-48 rounded-lg overflow-hidden border border-gold/10 mb-4">
              <OmanMap lat={selectedFarm.lat} lng={selectedFarm.lng} height={192} title="Farm Location" />
            </div>

            <div className="mb-4">
              <p className="text-xs text-gold/60 uppercase tracking-wider mb-2">{t('dates.available_types')}</p>
              <div className="flex flex-wrap gap-2">
                {selectedFarm.dateTypes.map(dt => (
                  <span key={dt.nameEn} className="px-3 py-1.5 rounded-full bg-gold/10 text-gold/80 text-sm border border-gold/20">
                    {dt.emoji} {lang === 'ar' ? dt.nameAr : dt.nameEn}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => { setBuyingFarm(selectedFarm); setSelectedFarm(null); }}
              className="w-full py-3 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold"
            >
              {t('dates.buy_from')}
            </button>
          </div>
        </div>
      )}

      {/* Buying flow */}
      {buyingFarm && (
        <DateBuyingFlow farm={buyingFarm} onClose={() => setBuyingFarm(null)} />
      )}
    </div>
  );
};

export default FarmMap;
