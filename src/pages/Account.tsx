import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AccountDetails from '@/components/AccountDetails';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Account() {
  const { isArabic } = useLanguage();
  return <div className="min-h-screen bg-background" dir={isArabic ? 'rtl' : 'ltr'}><Navbar /><main className="container mx-auto px-4 pt-32 pb-12"><AccountDetails /></main><Footer /></div>;
}