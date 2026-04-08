import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface FunFactsPopupProps {
  onClose: () => void;
}

const funFacts = [
  {
    categoryEn: '🌴 The Date Palm',
    categoryAr: '🌴 النخلة',
    factsEn: [
      'Date palms can live for over 100 years and grow up to 23 metres tall.',
      'A single date palm can produce 70–140 kg of dates per year.',
      'There are over 600 varieties of dates in the world — Oman grows over 200.',
      'The date palm is mentioned 23 times in the Holy Quran.',
    ],
    factsAr: [
      'يمكن أن تعيش النخلة أكثر من 100 عام وتنمو حتى 23 متراً.',
      'يمكن للنخلة الواحدة إنتاج 70-140 كجم من التمور سنوياً.',
      'هناك أكثر من 600 صنف من التمور في العالم — تزرع عُمان أكثر من 200 منها.',
      'ذُكرت النخلة 23 مرة في القرآن الكريم.',
    ],
  },
  {
    categoryEn: '🟤 The Date Fruit',
    categoryAr: '🟤 ثمرة التمر',
    factsEn: [
      'Dates are one of the oldest cultivated fruits — over 6,000 years old.',
      'Dates contain natural sugars (glucose, fructose, sucrose) for instant energy.',
      'They are rich in potassium, magnesium, iron, and Vitamin B6.',
      'Dates have a low glycemic index despite their sweetness.',
    ],
    factsAr: [
      'التمور من أقدم الفواكه المزروعة — عمرها أكثر من 6,000 سنة.',
      'تحتوي التمور على سكريات طبيعية (جلوكوز، فركتوز، سكروز) للطاقة الفورية.',
      'غنية بالبوتاسيوم والمغنيسيوم والحديد وفيتامين B6.',
      'التمور ذات مؤشر جلايسيمي منخفض رغم حلاوتها.',
    ],
  },
  {
    categoryEn: '🌱 The Date Seed',
    categoryAr: '🌱 بذرة التمر',
    factsEn: [
      'Date seeds make up 10–15% of the fruit weight and are rich in oil.',
      'Date seed oil is packed with oleic acid, antioxidants, and polyphenols.',
      'Ground date seeds are used as a caffeine-free coffee alternative.',
      'Faseela uses date seed powder to create biodegradable packaging.',
    ],
    factsAr: [
      'تشكل بذور التمر 10-15% من وزن الثمرة وهي غنية بالزيت.',
      'زيت بذور التمر غني بحمض الأوليك ومضادات الأكسدة والبوليفينول.',
      'تُستخدم بذور التمر المطحونة كبديل للقهوة خالٍ من الكافيين.',
      'تستخدم فصيلة مسحوق بذور التمر لصنع تغليف قابل للتحلل.',
    ],
  },
];

const FunFactsPopup = ({ onClose }: FunFactsPopupProps) => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [categoryIdx, setCategoryIdx] = useState(0);
  const [factIdx, setFactIdx] = useState(0);

  const cat = funFacts[categoryIdx];
  const facts = isAr ? cat.factsAr : cat.factsEn;

  useEffect(() => {
    setFactIdx(0);
  }, [categoryIdx]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="relative bg-gradient-card border border-gold/20 rounded-2xl max-w-md w-full p-8 shadow-card animate-fade-in-up"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-champagne/40 hover:text-champagne transition-colors">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-cinzel font-bold text-champagne text-center mb-2">
          {isAr ? '✨ هل تعلم؟' : '✨ Fun Facts'}
        </h3>

        {/* Category tabs */}
        <div className="flex justify-center gap-2 mb-6">
          {funFacts.map((c, i) => (
            <button
              key={i}
              onClick={() => setCategoryIdx(i)}
              className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                categoryIdx === i
                  ? 'bg-gold text-accent-foreground'
                  : 'border border-gold/20 text-champagne/60 hover:border-gold/40'
              }`}
            >
              {isAr ? c.categoryAr : c.categoryEn}
            </button>
          ))}
        </div>

        {/* Fact display */}
        <div className="min-h-[80px] flex items-center justify-center p-6 rounded-lg bg-forest-deep/50 border border-gold/10 mb-6">
          <p className="text-center text-champagne/80 font-cormorant text-lg leading-relaxed">
            {facts[factIdx]}
          </p>
        </div>

        {/* Nav */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setFactIdx(i => (i - 1 + facts.length) % facts.length)}
            className="text-champagne/40 hover:text-champagne transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs text-champagne/30">{factIdx + 1} / {facts.length}</span>
          <button
            onClick={() => setFactIdx(i => (i + 1) % facts.length)}
            className="text-champagne/40 hover:text-champagne transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FunFactsPopup;
