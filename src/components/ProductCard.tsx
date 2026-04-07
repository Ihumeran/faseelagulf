import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Product } from '@/data/products';
import { productImages } from '@/data/productImages';
import { X, CreditCard, Phone } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { lang, t } = useLanguage();
  const [showPopup, setShowPopup] = useState(false);
  const [selectedQuantity, setSelectedQuantity] = useState<number | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const name = lang === 'ar' ? product.nameAr : product.nameEn;
  const desc = lang === 'ar' ? product.descAr : product.descEn;
  const ingredients = lang === 'ar' ? product.ingredientsAr : product.ingredientsEn;
  const benefits = lang === 'ar' ? product.benefitsAr : product.benefitsEn;

  const liquidOptions = [
    { label: '100 ml', multiplier: 1 },
    { label: '250 ml', multiplier: 2 },
    { label: '500 ml', multiplier: 3.5 },
  ];
  const solidOptions = [
    { label: '250g', multiplier: 1 },
    { label: '500g', multiplier: 1.8 },
    { label: '1 kg', multiplier: 3 },
  ];

  const quantityOptions = product.quantityType === 'liquid' ? liquidOptions : solidOptions;

  const selectedOpt = selectedQuantity !== null ? quantityOptions[selectedQuantity] : null;
  const totalPrice = selectedOpt ? product.price * selectedOpt.multiplier : 0;

  return (
    <>
      <div
        onClick={() => setShowPopup(true)}
        className="group cursor-pointer rounded-xl bg-gradient-card border border-gold/10 overflow-hidden hover:border-gold/30 hover:shadow-gold transition-all duration-500"
      >
        {/* Image area */}
        <div className="relative h-48 bg-forest-deep flex items-center justify-center overflow-hidden">
          {productImages[product.id] ? (
            <img
              src={productImages[product.id]}
              alt={name}
              loading="lazy"
              width={512}
              height={512}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{product.emoji}</span>
          )}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-card to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <h3 className="text-lg font-cinzel font-semibold text-champagne group-hover:text-gold transition-colors">
            {name}
          </h3>
          <p className="text-sm text-champagne/50 font-cormorant leading-relaxed line-clamp-3">
            {desc}
          </p>
          <div className="flex items-center justify-between pt-2 border-t border-gold/10">
            <span className="text-xs text-champagne/40 tracking-wider uppercase">{t('products.starting_at')}</span>
            <span className="text-lg font-cinzel font-bold text-gold">{product.price.toFixed(3)} OMR</span>
          </div>
        </div>
      </div>

      {/* Detail Popup */}
      {showPopup && !showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 backdrop-blur-sm p-4" onClick={() => { setShowPopup(false); setSelectedQuantity(null); }}>
          <div
            className="relative bg-gradient-card border border-gold/20 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-8 shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => { setShowPopup(false); setSelectedQuantity(null); }} className="absolute top-4 right-4 text-champagne/40 hover:text-champagne transition-colors">
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <span className="text-5xl">{product.emoji}</span>
              <h3 className="text-2xl font-cinzel font-bold text-champagne mt-4">{name}</h3>
              <p className="text-sm text-champagne/50 font-cormorant mt-2">{desc}</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-forest-deep/50 border border-gold/10">
                <p className="text-xs text-gold/60 uppercase tracking-wider mb-1">{t('products.ingredients')}</p>
                <p className="text-sm text-champagne/70 font-cormorant">{ingredients}</p>
              </div>
              <div className="p-4 rounded-lg bg-forest-deep/50 border border-gold/10">
                <p className="text-xs text-gold/60 uppercase tracking-wider mb-1">{t('products.benefits')}</p>
                <p className="text-sm text-champagne/70 font-cormorant">{benefits}</p>
              </div>

              <div>
                <p className="text-xs text-gold/60 uppercase tracking-wider mb-3">{t('products.select_quantity')}</p>
                <div className="space-y-2">
                  {quantityOptions.map((opt, idx) => (
                    <button
                      key={opt.label}
                      onClick={() => setSelectedQuantity(idx)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all text-sm ${
                        selectedQuantity === idx
                          ? 'border-gold bg-gold/10 text-champagne'
                          : 'border-gold/10 hover:border-gold/40 hover:bg-gold/5 text-champagne/80'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="font-cinzel font-bold text-gold">
                        {(product.price * opt.multiplier).toFixed(3)} OMR
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => { if (selectedQuantity !== null) setShowPayment(true); }}
                disabled={selectedQuantity === null}
                className="w-full py-3 mt-2 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold disabled:opacity-30"
              >
                {t('products.add_to_cart')} {selectedOpt ? `— ${totalPrice.toFixed(3)} OMR` : ''}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Popup */}
      {showPayment && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-deep/80 backdrop-blur-sm p-4" onClick={() => setShowPayment(false)}>
          <div className="relative bg-gradient-card border border-gold/20 rounded-2xl max-w-sm w-full p-8 shadow-card" onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowPayment(false)} className="absolute top-4 right-4 text-champagne/40 hover:text-champagne">
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-cinzel font-bold text-champagne text-center mb-6">{t('payment.title')}</h3>

            <div className="p-4 rounded-lg bg-forest-deep/50 border border-gold/10 mb-6 space-y-1">
              <p className="text-sm text-champagne/70">{name}</p>
              <p className="text-xs text-champagne/40">{selectedOpt?.label}</p>
              <p className="text-2xl font-cinzel font-bold text-gold">{totalPrice.toFixed(3)} OMR</p>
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
              {t('payment.pay_now')} — {totalPrice.toFixed(3)} OMR
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
