import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { farms } from '@/data/farms';
import { ArrowLeft, Globe, Plus, Edit, Trash2, MapPin, Package, TrendingUp, Users } from 'lucide-react';
import faseelaLogo from '@/assets/faseela-logo.jpg';

interface Listing {
  id: string;
  dateType: string;
  pricePerKg: number;
  stock: number;
  status: 'active' | 'sold_out';
}

const SellerDashboard = () => {
  const { t, lang, setLang, isArabic } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'listings' | 'farm'>('overview');
  const [selectedFarm] = useState(farms[0]);
  const [listings, setListings] = useState<Listing[]>([
    { id: '1', dateType: 'Khalas', pricePerKg: 4.0, stock: 500, status: 'active' },
    { id: '2', dateType: 'Fard', pricePerKg: 3.5, stock: 0, status: 'sold_out' },
    { id: '3', dateType: 'Naghal', pricePerKg: 3.8, stock: 200, status: 'active' },
  ]);
  const [showAddListing, setShowAddListing] = useState(false);

  const stats = [
    { icon: Package, labelEn: 'Active Listings', labelAr: 'القوائم النشطة', value: listings.filter(l => l.status === 'active').length },
    { icon: TrendingUp, labelEn: 'Total Sales', labelAr: 'إجمالي المبيعات', value: '245.500 OMR' },
    { icon: Users, labelEn: 'Buyers', labelAr: 'المشترون', value: 38 },
    { icon: MapPin, labelEn: 'Farm Region', labelAr: 'منطقة المزرعة', value: isArabic ? selectedFarm.regionAr : selectedFarm.regionEn },
  ];

  const tabs = [
    { key: 'overview' as const, en: 'Overview', ar: 'نظرة عامة' },
    { key: 'listings' as const, en: 'My Listings', ar: 'قوائمي' },
    { key: 'farm' as const, en: 'My Farm', ar: 'مزرعتي' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <nav className="sticky top-0 z-40 bg-forest-deep/80 backdrop-blur-lg border-b border-gold/10">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="text-champagne/40 hover:text-champagne transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <img src={faseelaLogo} alt="Faseela" className="w-9 h-9 rounded-full object-cover" />
            <h2 className="text-xl font-cinzel font-bold text-champagne tracking-widest">
              {isArabic ? 'لوحة البائع' : 'Seller Dashboard'}
            </h2>
          </div>
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 text-gold/70 hover:text-gold transition-colors text-sm"
          >
            <Globe className="w-4 h-4" />
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-cinzel tracking-wider transition-all duration-300 ${
                activeTab === tab.key
                  ? 'bg-gold text-accent-foreground shadow-gold'
                  : 'border border-gold/20 text-champagne/60 hover:border-gold/40 hover:text-champagne'
              }`}
            >
              {isArabic ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="rounded-xl bg-gradient-card border border-gold/10 p-6 hover:border-gold/30 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <s.icon className="w-5 h-5 text-gold" />
                    </div>
                    <p className="text-xs text-champagne/40 uppercase tracking-wider">
                      {isArabic ? s.labelAr : s.labelEn}
                    </p>
                  </div>
                  <p className="text-2xl font-cinzel font-bold text-champagne">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-gradient-card border border-gold/10 p-6">
              <h3 className="text-lg font-cinzel font-bold text-champagne mb-4">
                {isArabic ? 'الطلبات الأخيرة' : 'Recent Orders'}
              </h3>
              <div className="space-y-3">
                {[
                  { buyer: 'Ahmed Al-Balushi', type: 'Khalas', qty: '5 kg', total: '20.000 OMR', status: 'Delivered' },
                  { buyer: 'Sara Al-Rashdi', type: 'Fard', qty: '3 kg', total: '10.500 OMR', status: 'Shipped' },
                  { buyer: 'Mohammed Al-Habsi', type: 'Naghal', qty: '10 kg', total: '38.000 OMR', status: 'Processing' },
                ].map((order, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-forest-deep/50 border border-gold/10">
                    <div>
                      <p className="text-sm text-champagne font-cinzel">{order.buyer}</p>
                      <p className="text-xs text-champagne/40">{order.type} · {order.qty}</p>
                    </div>
                    <div className="text-end">
                      <p className="text-sm font-cinzel font-bold text-gold">{order.total}</p>
                      <p className={`text-xs ${order.status === 'Delivered' ? 'text-green-400' : order.status === 'Shipped' ? 'text-blue-400' : 'text-yellow-400'}`}>
                        {order.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Listings */}
        {activeTab === 'listings' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-cinzel font-bold text-champagne">
                {isArabic ? 'قوائم التمور' : 'Date Listings'}
              </h3>
              <button
                onClick={() => setShowAddListing(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gold text-accent-foreground font-cinzel text-sm hover:bg-gold-light transition-all shadow-gold"
              >
                <Plus className="w-4 h-4" />
                {isArabic ? 'إضافة قائمة' : 'Add Listing'}
              </button>
            </div>

            <div className="space-y-3">
              {listings.map(listing => (
                <div key={listing.id} className="flex items-center justify-between p-5 rounded-xl bg-gradient-card border border-gold/10 hover:border-gold/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-xl">🌴</div>
                    <div>
                      <h4 className="text-lg font-cinzel font-semibold text-champagne">{listing.dateType}</h4>
                      <p className="text-sm text-champagne/40">{listing.pricePerKg.toFixed(3)} OMR/kg · {listing.stock} kg {isArabic ? 'متاح' : 'available'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      listing.status === 'active' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {listing.status === 'active' ? (isArabic ? 'نشط' : 'Active') : (isArabic ? 'نفذ' : 'Sold Out')}
                    </span>
                    <button className="text-champagne/30 hover:text-champagne transition-colors"><Edit className="w-4 h-4" /></button>
                    <button
                      className="text-champagne/30 hover:text-red-400 transition-colors"
                      onClick={() => setListings(l => l.filter(x => x.id !== listing.id))}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add listing modal */}
            {showAddListing && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 backdrop-blur-sm p-4" onClick={() => setShowAddListing(false)}>
                <div className="bg-gradient-card border border-gold/20 rounded-2xl max-w-sm w-full p-8 shadow-card" onClick={e => e.stopPropagation()}>
                  <h3 className="text-xl font-cinzel font-bold text-champagne text-center mb-6">
                    {isArabic ? 'إضافة قائمة جديدة' : 'Add New Listing'}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gold/60 uppercase tracking-wider block mb-2">{isArabic ? 'نوع التمر' : 'Date Type'}</label>
                      <select className="w-full p-3 rounded-lg bg-forest-deep border border-gold/20 text-champagne text-sm focus:border-gold focus:outline-none">
                        <option>Khalas</option>
                        <option>Fard</option>
                        <option>Naghal</option>
                        <option>Khasab</option>
                        <option>Mabsali</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gold/60 uppercase tracking-wider block mb-2">{isArabic ? 'السعر (OMR/كجم)' : 'Price (OMR/kg)'}</label>
                      <input type="number" step="0.1" placeholder="3.500" className="w-full p-3 rounded-lg bg-forest-deep border border-gold/20 text-champagne text-sm focus:border-gold focus:outline-none" />
                    </div>
                    <div>
                      <label className="text-xs text-gold/60 uppercase tracking-wider block mb-2">{isArabic ? 'المخزون (كجم)' : 'Stock (kg)'}</label>
                      <input type="number" placeholder="100" className="w-full p-3 rounded-lg bg-forest-deep border border-gold/20 text-champagne text-sm focus:border-gold focus:outline-none" />
                    </div>
                    <button
                      onClick={() => setShowAddListing(false)}
                      className="w-full py-3 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold"
                    >
                      {isArabic ? 'إضافة' : 'Add Listing'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Farm */}
        {activeTab === 'farm' && (
          <div className="space-y-6">
            <div className="rounded-xl bg-gradient-card border border-gold/10 p-8">
              <div className="flex items-start gap-6 flex-wrap">
                <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center text-4xl">🌴</div>
                <div className="flex-1 min-w-[200px]">
                  <h3 className="text-2xl font-cinzel font-bold text-champagne">
                    {isArabic ? selectedFarm.nameAr : selectedFarm.nameEn}
                  </h3>
                  <p className="text-sm text-gold/60 mt-1">{isArabic ? selectedFarm.regionAr : selectedFarm.regionEn}</p>
                  <p className="text-sm text-champagne/50 font-cormorant mt-3">
                    {isArabic ? selectedFarm.descAr : selectedFarm.descEn}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {selectedFarm.dateTypes.map(dt => (
                      <span key={dt.nameEn} className="px-3 py-1.5 rounded-full bg-gold/10 text-gold/80 text-sm border border-gold/20">
                        {dt.emoji} {isArabic ? dt.nameAr : dt.nameEn}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Farm map */}
            <div className="rounded-xl overflow-hidden border border-gold/20 h-64">
              <iframe
                title="Farm Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${selectedFarm.lat},${selectedFarm.lng}&zoom=12`}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;
