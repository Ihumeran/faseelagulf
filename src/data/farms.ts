export interface Farm {
  id: string;
  nameEn: string;
  nameAr: string;
  regionEn: string;
  regionAr: string;
  descEn: string;
  descAr: string;
  lat: number;
  lng: number;
  dateTypes: { nameEn: string; nameAr: string; emoji: string }[];
  pricePerKg: number;
}

export const farms: Farm[] = [
  {
    id: 'mudayrib',
    nameEn: 'Al Mudayrib Farm',
    nameAr: 'مزرعة المضيرب',
    regionEn: 'Sharqiyah',
    regionAr: 'الشرقية',
    descEn: 'Known for Fard and Khasab dates, nestled in the historic village of Al Mudayrib.',
    descAr: 'تشتهر بتمور الفرض والخصب، تقع في قرية المضيرب التاريخية.',
    lat: 22.5833,
    lng: 58.1167,
    dateTypes: [
      { nameEn: 'Fard', nameAr: 'فرض', emoji: '🟤' },
      { nameEn: 'Khasab', nameAr: 'خصب', emoji: '🟡' },
    ],
    pricePerKg: 3.5,
  },
  {
    id: 'nizwa',
    nameEn: 'Nizwa Date Market',
    nameAr: 'سوق تمور نزوى',
    regionEn: 'Ad Dakhiliyah',
    regionAr: 'الداخلية',
    descEn: 'Famous for Khalas and Naghal dates — the heart of Omani date trade.',
    descAr: 'تشتهر بتمور الخلاص والنغال — قلب تجارة التمور العُمانية.',
    lat: 22.9333,
    lng: 57.5333,
    dateTypes: [
      { nameEn: 'Khalas', nameAr: 'خلاص', emoji: '🟡' },
      { nameEn: 'Naghal', nameAr: 'نغال', emoji: '🟠' },
    ],
    pricePerKg: 4.0,
  },
  {
    id: 'birkat',
    nameEn: 'Birkat Al Mawz Farms',
    nameAr: 'مزارع بركة الموز',
    regionEn: 'Al Dakhiliyah',
    regionAr: 'الداخلية',
    descEn: 'Ancient falaj irrigation farms at the foot of Al Jabal Al Akhdar.',
    descAr: 'مزارع الأفلاج القديمة عند سفح الجبل الأخضر.',
    lat: 23.0667,
    lng: 57.4833,
    dateTypes: [
      { nameEn: 'Khalas', nameAr: 'خلاص', emoji: '🟡' },
      { nameEn: 'Mabsali', nameAr: 'مبسلي', emoji: '🟤' },
    ],
    pricePerKg: 3.8,
  },
  {
    id: 'hamra',
    nameEn: 'Al Hamra Heritage Farms',
    nameAr: 'مزارع الحمراء التراثية',
    regionEn: 'Al Dakhiliyah',
    regionAr: 'الداخلية',
    descEn: 'Historic date cultivation in one of Oman\'s oldest towns.',
    descAr: 'زراعة تمور تاريخية في واحدة من أقدم مدن عُمان.',
    lat: 23.1167,
    lng: 57.2833,
    dateTypes: [
      { nameEn: 'Naghal', nameAr: 'نغال', emoji: '🟠' },
      { nameEn: 'Fard', nameAr: 'فرض', emoji: '🟤' },
    ],
    pricePerKg: 3.5,
  },
  {
    id: 'suwaiq',
    nameEn: 'Suwaiq Farms',
    nameAr: 'مزارع السويق',
    regionEn: 'Al Batinah',
    regionAr: 'الباطنة',
    descEn: 'One of Oman\'s top date-producing regions with vast palm groves.',
    descAr: 'واحدة من أهم مناطق إنتاج التمور في عُمان مع بساتين نخيل شاسعة.',
    lat: 23.85,
    lng: 57.4333,
    dateTypes: [
      { nameEn: 'Khalas', nameAr: 'خلاص', emoji: '🟡' },
      { nameEn: 'Khasab', nameAr: 'خصب', emoji: '🟡' },
    ],
    pricePerKg: 3.2,
  },
  {
    id: 'ibra',
    nameEn: 'Ibra Date Farms',
    nameAr: 'مزارع تمور إبراء',
    regionEn: 'Sharqiyah',
    regionAr: 'الشرقية',
    descEn: 'Known for soft, premium varieties grown in the eastern highlands.',
    descAr: 'تشتهر بالأصناف الطرية والفاخرة المزروعة في المرتفعات الشرقية.',
    lat: 22.6833,
    lng: 58.5333,
    dateTypes: [
      { nameEn: 'Fard', nameAr: 'فرض', emoji: '🟤' },
      { nameEn: 'Khalas', nameAr: 'خلاص', emoji: '🟡' },
    ],
    pricePerKg: 4.2,
  },
  {
    id: 'rustaq',
    nameEn: 'Rustaq Farms',
    nameAr: 'مزارع الرستاق',
    regionEn: 'Al Batinah',
    regionAr: 'الباطنة',
    descEn: 'Known for Mabsali and Khasab dates from the historic Rustaq area.',
    descAr: 'تشتهر بتمور المبسلي والخصب من منطقة الرستاق التاريخية.',
    lat: 23.3907,
    lng: 57.4254,
    dateTypes: [
      { nameEn: 'Mabsali', nameAr: 'مبسلي', emoji: '🟤' },
      { nameEn: 'Khasab', nameAr: 'خصب', emoji: '🟡' },
    ],
    pricePerKg: 3.6,
  },
];

export const dateFlavours = [
  { id: 'kunafa', nameEn: 'Kunafa Pistachio', nameAr: 'كنافة بالفستق', color: '#4CAF50', emoji: '🟢' },
  { id: 'biscoff', nameEn: 'Biscoff Caramel', nameAr: 'بيسكوف كراميل', color: '#FFD700', emoji: '🟡' },
  { id: 'saffron', nameEn: 'Saffron Rose', nameAr: 'زعفران وورد', color: '#E53935', emoji: '🔴' },
  { id: 'dark-choc', nameEn: 'Dark Chocolate Sea Salt', nameAr: 'شوكولاتة داكنة بملح البحر', color: '#3E2723', emoji: '⚫' },
  { id: 'matcha', nameEn: 'Matcha White Chocolate', nameAr: 'ماتشا بالشوكولاتة البيضاء', color: '#81C784', emoji: '🟢' },
  { id: 'cardamom', nameEn: 'Cardamom Caramel', nameAr: 'كراميل بالهيل', color: '#FF9800', emoji: '🟠' },
  { id: 'mango', nameEn: 'Mango Chili Tajin', nameAr: 'مانجو بالفلفل الحار', color: '#E53935', emoji: '🔴' },
  { id: 'blueberry-cheese', nameEn: 'Blueberry Cheesecake', nameAr: 'تشيزكيك التوت الأزرق', color: '#5C6BC0', emoji: '🫐' },
  { id: 'blueberry-lavender', nameEn: 'Blueberry Lavender', nameAr: 'توت أزرق بالخزامى', color: '#7E57C2', emoji: '🫐' },
  { id: 'classic', nameEn: 'Classic (No Flavour)', nameAr: 'كلاسيكي (بدون نكهة)', color: '#8D6E63', emoji: '🌰' },
];

export const packagingOptions = [
  { id: 'palm-basket', nameEn: 'Palm Leaf Basket', nameAr: 'سلة سعف النخيل', emoji: '🧺' },
  { id: 'clay-pot', nameEn: 'Earthen Clay Pot', nameAr: 'وعاء طيني', emoji: '🏺' },
  { id: 'bio-box', nameEn: 'Faseela Biodegradable Box', nameAr: 'صندوق فصيلة القابل للتحلل', emoji: '📦' },
];
