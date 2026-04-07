import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { farms, Farm } from '@/data/farms';
import { MapPin, X } from 'lucide-react';
import DateBuyingFlow from './DateBuyingFlow';

const FarmMap = () => {
  const { lang, t } = useLanguage();
  const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);
  const [buyingFarm, setBuyingFarm] = useState<Farm | null>(null);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-center text-champagne mb-8">
        {t('dates.title')}
      </h2>

      {/* Map placeholder with farm pins */}
      <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-gold/20 bg-forest-deep">
        {/* Stylised Oman map background */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-deep via-forest to-date-brown/20 flex items-center justify-center">
          <div className="text-center space-y-2">
            <p className="text-6xl">🗺️</p>
            <p className="text-champagne/40 font-cinzel text-sm tracking-wider">{t('dates.map_of_oman')}</p>
          </div>
        </div>

        {/* Farm pins positioned roughly on the map */}
        {farms.map((farm, i) => {
          const positions = [
            { top: '55%', left: '65%' },
            { top: '40%', left: '48%' },
            { top: '35%', left: '45%' },
            { top: '32%', left: '40%' },
            { top: '25%', left: '44%' },
            { top: '50%', left: '70%' },
            { top: '28%', left: '42%' },
          ];
          const pos = positions[i] || { top: '50%', left: '50%' };
          return (
            <button
              key={farm.id}
              onClick={() => setSelectedFarm(farm)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
              style={{ top: pos.top, left: pos.left }}
            >
              <div className="relative">
                <MapPin className="w-6 h-6 text-gold drop-shadow-lg group-hover:text-gold-light group-hover:scale-125 transition-all" />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] text-champagne/70 bg-forest-deep/80 px-2 py-0.5 rounded">
                    {lang === 'ar' ? farm.nameAr : farm.nameEn}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Farm cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {farms.map(farm => {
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
              <iframe
                title="Farm Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${selectedFarm.lat},${selectedFarm.lng}&zoom=12`}
              />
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
