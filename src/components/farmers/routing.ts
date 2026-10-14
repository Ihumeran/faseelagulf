import type { Grade, Variety } from './dateClassifier';

type Bi = { en: string; ar: string };

// Official GCC / Omani grading benchmarks (farmer's brief wording).
export const STANDARDS: Record<Grade, { title: Bi; text: Bi }> = {
  premium: {
    title: { en: 'Class 1 (Premium / Extra)', ar: 'الدرجة الأولى (ممتاز / إكسترا)' },
    text: {
      en: 'Superior quality, characteristic of the variety, uniform in size and color, free from defects (blemishes, skin damage, or excessive dryness), proper moisture levels, and clean of foreign matter.',
      ar: 'جودة فائقة، مميزة للصنف، متجانسة في الحجم واللون، خالية من العيوب (البقع أو تلف القشرة أو الجفاف المفرط)، برطوبة مناسبة، ونظيفة من المواد الغريبة.',
    },
  },
  standard: {
    title: { en: 'Class 2 (Standard Market Grade)', ar: 'الدرجة الثانية (درجة السوق القياسية)' },
    text: {
      en: 'Good quality fruit with minor variations in color or shape and slight skin defects, remaining entirely wholesome for consumption.',
      ar: 'ثمار جيدة الجودة مع اختلافات طفيفة في اللون أو الشكل وعيوب بسيطة في القشرة، وتبقى صالحة تماماً للاستهلاك.',
    },
  },
  low: {
    title: { en: 'Low-Grade / Defective / Spoiled (>30-40% of typical harvests)', ar: 'درجة منخفضة / معيبة / تالفة (أكثر من 30-40% من المحصول المعتاد)' },
    text: {
      en: 'Fruit exhibiting insect damage, souring, mold, or heavy fermentation, which cannot be sold for direct fresh consumption.',
      ar: 'ثمار بها ضرر حشري أو حموضة أو عفن أو تخمر شديد، ولا يمكن بيعها للاستهلاك الطازج المباشر.',
    },
  },
};

export type Route = { key: string; title: Bi; traits: Bi; destination: Bi; productLine: Bi; rate: string };

// Commercial routing matrix. Estimated OMR rates are indicative placeholders.
export const ROUTES: Record<Grade | 'pits', Route> = {
  premium: {
    key: 'premium',
    title: { en: 'Class 1 Jumbo / Large (e.g., Khalas, Khasab)', ar: 'الدرجة الأولى كبيرة / جامبو (مثل الخلاص والخصاب)' },
    traits: { en: 'Plump, unbroken skin, rich natural moisture.', ar: 'ممتلئة، قشرة سليمة، رطوبة طبيعية غنية.' },
    destination: { en: 'Sold directly on the Faseela e-commerce market as table dates or used for luxury Stuffed Dates (Biscoff, Pistachio Kunafa).', ar: 'تُباع مباشرة في متجر فصيلة الإلكتروني كتمور مائدة أو تُستخدم للتمور المحشوة الفاخرة (بسكوف، كنافة بالفستق).' },
    productLine: { en: 'premium table dates & luxury Stuffed Dates (Biscoff, Pistachio Kunafa)', ar: 'تمور مائدة فاخرة وتمور محشوة (بسكوف، كنافة بالفستق)' },
    rate: '2.500 – 4.000 OMR/kg',
  },
  standard: {
    key: 'standard',
    title: { en: 'Class 2 Medium (Standard Market Grade)', ar: 'الدرجة الثانية متوسطة (درجة السوق القياسية)' },
    traits: { en: 'Drier skin, minor wrinkles.', ar: 'قشرة أجف، تجاعيد بسيطة.' },
    destination: { en: 'Processed into culinary date sugar, syrup, biscuits, and granola bars.', ar: 'تُصنَّع إلى سكر التمر ودبس التمر والبسكويت وألواح الجرانولا.' },
    productLine: { en: 'date sugar, date syrup, biscuits & granola bars', ar: 'سكر التمر ودبس التمر والبسكويت وألواح الجرانولا' },
    rate: '0.900 – 1.500 OMR/kg',
  },
  low: {
    key: 'low',
    title: { en: 'Low-Grade / Spoiled Fruit (30-40% harvest waste)', ar: 'ثمار منخفضة الدرجة / تالفة (30-40% من هدر المحصول)' },
    traits: { en: 'Fermented or overripe flesh.', ar: 'لب متخمر أو مفرط النضج.' },
    destination: { en: 'Diverted to industrial clean-tech facilities for conversion into Renewable Bioethanol (calorific value ~30 MJ/kg).', ar: 'تُحوَّل إلى منشآت التقنية النظيفة لإنتاج الإيثانول الحيوي المتجدد (قيمة حرارية ~30 ميجاجول/كجم).' },
    productLine: { en: 'Renewable Bioethanol', ar: 'الإيثانول الحيوي المتجدد' },
    rate: '0.100 – 0.250 OMR/kg',
  },
  pits: {
    key: 'pits',
    title: { en: 'Discarded Pits / Seeds (10-15% weight)', ar: 'النوى / البذور المهملة (10-15% من الوزن)' },
    traits: { en: 'Hard organic kernels.', ar: 'نوى عضوية صلبة.' },
    destination: { en: 'Cold-pressed into Date Seed Oil for cosmetics/skincare serums or ground into pulp for 180-day compostable bioplastic coffee cups and packaging.', ar: 'تُعصر على البارد لإنتاج زيت نوى التمر لمستحضرات التجميل والسيروم، أو تُطحن لصنع أكواب قهوة وتغليف من بلاستيك حيوي قابل للتحلل خلال 180 يوماً.' },
    productLine: { en: 'Date Seed Oil & compostable packaging', ar: 'زيت نوى التمر وتغليف قابل للتحلل' },
    rate: '0.300 – 0.600 OMR/kg',
  },
};

export const routeFor = (grade: Grade) => ROUTES[grade];

export const suggestion = (variety: Variety, grade: Grade, ar: boolean) => {
  const r = ROUTES[grade];
  const cls = STANDARDS[grade].title[ar ? 'ar' : 'en'];
  return ar
    ? `بناءً على صنف تمرك [${variety}] ودرجته [${cls}]، يمكنك بيع هذا المحصول عبر فصيلة. يمكن لفصيلة تحويل هذا المنتج إلى [${r.productLine.ar}] بمعدل عائد تقديري [${r.rate}]. ستوفر فصيلة دعماً كاملاً في الخدمات اللوجستية والمعالجة والتسويق.`
    : `Based on your date type [${variety}] and grade [${cls}], you can sell this harvest through Faseela. Faseela can transform this product into [${r.productLine.en}] at an estimated return rate of [${r.rate}]. Faseela will provide complete logistics, processing, and marketing support.`;
};
