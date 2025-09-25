import { useState } from 'react';
import { X, CreditCard, Zap } from 'lucide-react';
import { CTAButton } from './CTAButton';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const PaymentModal = ({ isOpen, onClose, onSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePurchase = async (type) => {
    setIsProcessing(true);
    try {
      await createSession();
      onSuccess(type);
      onClose();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-card max-w-md w-full p-6 relative animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-text-secondary hover:text-text-primary"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-heading text-text-primary mb-2">
            Unlock More Memes
          </h2>
          <p className="text-text-secondary">
            You've reached your daily limit. Choose a plan to continue creating!
          </p>
        </div>

        <div className="space-y-4">
          <div className="border border-bg rounded-lg p-4 hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CreditCard size={20} className="text-accent" />
                <span className="font-semibold">10 More Memes</span>
              </div>
              <span className="text-accent font-bold">$1</span>
            </div>
            <p className="text-sm text-text-secondary mb-4">
              Get 10 additional meme generations for today
            </p>
            <CTAButton
              variant="secondary"
              onClick={() => handlePurchase('pack')}
              loading={isProcessing}
              className="w-full"
            >
              Buy Pack
            </CTAButton>
          </div>

          <div className="border border-primary rounded-lg p-4 bg-primary/5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap size={20} className="text-primary" />
                <span className="font-semibold">Unlimited Daily</span>
              </div>
              <span className="text-primary font-bold">$5/month</span>
            </div>
            <p className="text-sm text-text-secondary mb-4">
              Unlimited meme generations every day + commercial usage rights
            </p>
            <CTAButton
              onClick={() => handlePurchase('subscription')}
              loading={isProcessing}
              className="w-full"
            >
              Go Premium
            </CTAButton>
          </div>
        </div>

        <p className="text-xs text-text-secondary text-center mt-4">
          Payments processed securely via crypto wallet
        </p>
      </div>
    </div>
  );
};