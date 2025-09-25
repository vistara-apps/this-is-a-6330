import { ConnectButton } from '@rainbow-me/rainbowkit';

export const Header = ({ variant = 'solid', generationsRemaining, subscriptionStatus }) => {
  const baseClasses = "w-full border-b transition-all duration-200";
  const variantClasses = {
    transparent: "bg-transparent border-transparent",
    solid: "bg-surface border-bg shadow-sm"
  };

  return (
    <header className={`${baseClasses} ${variantClasses[variant]}`}>
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <h1 className="text-heading text-text-primary">
              Memeify Instant
            </h1>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span className="px-3 py-1 bg-accent/10 rounded-full">
                {subscriptionStatus === 'premium' 
                  ? '∞ Premium' 
                  : `${generationsRemaining} free left today`
                }
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};