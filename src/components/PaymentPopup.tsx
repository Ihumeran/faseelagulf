import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { X, CreditCard, Phone } from 'lucide-react';

interface PaymentPopupProps {
  productName: string;
  quantity: string;
  total: number;
  onClose: () => void;
}

const PaymentPopup = ({ productName, quantity, total, onClose }: PaymentPopupProps) => {
  const { t } = useLanguage();
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-deep/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="relative bg-gradient-card border border-gold/20 rounded-2xl max-w-sm w-full p-8 shadow-card" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-champagne/40 hover:text-champagne">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-cinzel font-bold text-champagne text-center mb-6">{t('payment.title')}</h3>

        <div className="p-4 rounded-lg bg-forest-deep/50 border border-gold/10 mb-6 space-y-1">
          <p className="text-sm text-champagne/70">{productName}</p>
          <p className="text-xs text-champagne/40">{quantity}</p>
          <p className="text-2xl font-cinzel font-bold text-gold">{total.toFixed(3)} OMR</p>
        </div>

        <div className="space-y-2 mb-6">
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

        <button className="w-full py-4 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold">
          {t('payment.pay_now')} — {total.toFixed(3)} OMR
        </button>
      </div>
    </div>
  );
};

export default PaymentPopup;
