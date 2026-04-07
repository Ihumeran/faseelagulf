import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Farm, dateFlavours, packagingOptions } from '@/data/farms';
import { X, ChevronRight, ChevronLeft, CreditCard, Phone } from 'lucide-react';

interface DateBuyingFlowProps {
  farm: Farm;
  onClose: () => void;
}

const DateBuyingFlow = ({ farm, onClose }: DateBuyingFlowProps) => {
  const { lang, t } = useLanguage();
  const [step, setStep] = useState(1);
  const [selectedFlavour, setSelectedFlavour] = useState('');
  const [selectedPackaging, setSelectedPackaging] = useState('');
  const [weight, setWeight] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const farmName = lang === 'ar' ? farm.nameAr : farm.nameEn;
  const total = parseFloat(weight || '0') * farm.pricePerKg;

  const canNext = () => {
    if (step === 1) return !!selectedFlavour;
    if (step === 2) return !!selectedPackaging;
    if (step === 3) return parseFloat(weight) > 0;
    return true;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="relative bg-gradient-card border border-gold/20 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-card" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-champagne/40 hover:text-champagne transition-colors">
          <X className="w-5 h-5" />
        </button>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`w-8 h-1 rounded-full transition-all ${s <= step ? 'bg-gold' : 'bg-gold/20'}`} />
          ))}
        </div>

        <h3 className="text-xl font-cinzel font-bold text-champagne text-center mb-1">{farmName}</h3>
        <p className="text-xs text-champagne/40 text-center mb-6">
          {t('dates.step')} {step} / 4
        </p>

        {/* Step 1: Flavour */}
        {step === 1 && (
          <div className="space-y-3">
            <h4 className="text-sm text-gold uppercase tracking-wider font-cinzel mb-4">{t('dates.choose_flavour')}</h4>
            <div className="grid grid-cols-2 gap-2">
              {dateFlavours.map(f => (
                <button
                  key={f.id}
                  onClick={() => setSelectedFlavour(f.id)}
                  className={`flex items-center gap-2 p-3 rounded-lg border text-sm transition-all text-start ${
                    selectedFlavour === f.id
                      ? 'border-gold bg-gold/10 text-champagne'
                      : 'border-gold/10 text-champagne/60 hover:border-gold/30'
                  }`}
                >
                  <span>{f.emoji}</span>
                  <span className="text-xs">{lang === 'ar' ? f.nameAr : f.nameEn}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Packaging */}
        {step === 2 && (
          <div className="space-y-3">
            <h4 className="text-sm text-gold uppercase tracking-wider font-cinzel mb-4">{t('dates.choose_packaging')}</h4>
            <div className="space-y-3">
              {packagingOptions.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPackaging(p.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-lg border transition-all text-start ${
                    selectedPackaging === p.id
                      ? 'border-gold bg-gold/10 text-champagne'
                      : 'border-gold/10 text-champagne/60 hover:border-gold/30'
                  }`}
                >
                  <span className="text-3xl">{p.emoji}</span>
                  <span className="font-cinzel">{lang === 'ar' ? p.nameAr : p.nameEn}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Weight */}
        {step === 3 && (
          <div className="space-y-4">
            <h4 className="text-sm text-gold uppercase tracking-wider font-cinzel mb-4">{t('dates.enter_weight')}</h4>
            <div className="space-y-3">
              <label className="text-sm text-champagne/60">{t('dates.weight_kg')}</label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={weight}
                onChange={e => setWeight(e.target.value)}
                placeholder="e.g. 2"
                className="w-full p-4 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne text-lg font-cinzel focus:border-gold focus:outline-none transition-colors"
              />
              <div className="p-4 rounded-lg bg-forest-deep/70 border border-gold/10">
                <p className="text-xs text-champagne/40 mb-1">{t('dates.price_per_kg')}: {farm.pricePerKg.toFixed(3)} OMR</p>
                <p className="text-2xl font-cinzel font-bold text-gold">
                  {t('dates.estimated_total')}: {total.toFixed(3)} OMR
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Payment */}
        {step === 4 && (
          <div className="space-y-4">
            <h4 className="text-sm text-gold uppercase tracking-wider font-cinzel mb-4">{t('payment.title')}</h4>
            
            <div className="p-4 rounded-lg bg-forest-deep/50 border border-gold/10 space-y-2">
              <p className="text-sm text-champagne/60">{farmName}</p>
              <p className="text-sm text-champagne/60">
                {dateFlavours.find(f => f.id === selectedFlavour)?.[lang === 'ar' ? 'nameAr' : 'nameEn']} · {weight} kg
              </p>
              <p className="text-2xl font-cinzel font-bold text-gold">{total.toFixed(3)} OMR</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-champagne/40 uppercase tracking-wider">{t('payment.method')}</p>
              <button
                onClick={() => setPaymentMethod('card')}
                className={`w-full flex items-center gap-3 p-4 rounded-lg border transition-all ${
                  paymentMethod === 'card' ? 'border-gold bg-gold/10' : 'border-gold/10 hover:border-gold/30'
                }`}
              >
                <CreditCard className="w-5 h-5 text-gold" />
                <span className="text-sm text-champagne">{t('payment.card')}</span>
              </button>
              <button
                onClick={() => setPaymentMethod('mobile')}
                className={`w-full flex items-center gap-3 p-4 rounded-lg border transition-all ${
                  paymentMethod === 'mobile' ? 'border-gold bg-gold/10' : 'border-gold/10 hover:border-gold/30'
                }`}
              >
                <Phone className="w-5 h-5 text-gold" />
                <span className="text-sm text-champagne">{t('payment.mobile')}</span>
              </button>
            </div>

            <button className="w-full py-4 mt-4 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold">
              {t('payment.pay_now')} — {total.toFixed(3)} OMR
            </button>
          </div>
        )}

        {/* Navigation */}
        {step < 4 && (
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setStep(s => Math.max(1, s - 1))}
              disabled={step === 1}
              className="flex items-center gap-1 text-sm text-champagne/40 hover:text-champagne disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              {t('nav.back')}
            </button>
            <button
              onClick={() => setStep(s => s + 1)}
              disabled={!canNext()}
              className="flex items-center gap-1 px-6 py-2 rounded-lg bg-gold text-accent-foreground font-cinzel text-sm hover:bg-gold-light disabled:opacity-30 transition-all"
            >
              {t('nav.next')}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DateBuyingFlow;
