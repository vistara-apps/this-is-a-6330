import { Share2, Twitter, Facebook } from 'lucide-react';
import { useState } from 'react';

export const ShareButton = ({ onShare, disabled = false, variant = 'social-icon' }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleShare = (platform) => {
    onShare(platform);
    setShowDropdown(false);
  };

  if (variant === 'social-icon') {
    return (
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          disabled={disabled}
          className={`
            inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium
            transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
            ${disabled 
              ? 'bg-bg text-text-secondary cursor-not-allowed opacity-50' 
              : 'bg-primary text-white hover:bg-primary/90 focus:ring-primary/50 shadow-md hover:shadow-lg'
            }
          `}
        >
          <Share2 size={18} />
          Share
        </button>

        {showDropdown && !disabled && (
          <div className="absolute top-full left-0 mt-2 bg-surface rounded-lg shadow-card border border-bg py-2 z-10">
            <button
              onClick={() => handleShare('twitter')}
              className="flex items-center gap-3 w-full px-4 py-2 text-left hover:bg-bg transition-colors"
            >
              <Twitter size={16} />
              Twitter
            </button>
            <button
              onClick={() => handleShare('facebook')}
              className="flex items-center gap-3 w-full px-4 py-2 text-left hover:bg-bg transition-colors"
            >
              <Facebook size={16} />
              Facebook
            </button>
            <button
              onClick={() => handleShare('reddit')}
              className="flex items-center gap-3 w-full px-4 py-2 text-left hover:bg-bg transition-colors"
            >
              <Share2 size={16} />
              Reddit
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      onClick={() => handleShare('native')}
      disabled={disabled}
      className={`
        inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium
        transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
        ${disabled 
          ? 'bg-bg text-text-secondary cursor-not-allowed opacity-50' 
          : 'bg-primary text-white hover:bg-primary/90 focus:ring-primary/50'
        }
      `}
    >
      <Share2 size={18} />
      Share
    </button>
  );
};