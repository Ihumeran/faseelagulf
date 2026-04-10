import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Coins } from 'lucide-react';

const CreditsButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed top-20 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-forest-deep font-cinzel text-sm font-bold shadow-lg hover:bg-gold-light transition-all"
      >
        <Coins className="w-4 h-4" />
        Credits
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-forest-deep border-gold/20 text-champagne max-w-xs">
          <DialogHeader>
            <DialogTitle className="text-center text-gold font-cinzel text-2xl">
              Credits: 20
            </DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreditsButton;
