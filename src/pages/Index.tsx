import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSession } from '@/hooks/useSession';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductSection from '@/components/ProductSection';
import Footer from '@/components/Footer';

const Index = () => {
  const { hash } = useLocation();
  const session = useSession();
  const navigate = useNavigate();
  useEffect(() => {
    const destination = sessionStorage.getItem('faseela-auth-return');
    if (session && (destination === '/farmers' || destination === '/dashboard')) {
      sessionStorage.removeItem('faseela-auth-return'); navigate(destination);
    }
  }, [session, navigate]);
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 100);
    return () => window.clearTimeout(timer);
  }, [hash]);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProductSection />
      <Footer />
    </div>
  );
};

export default Index;
