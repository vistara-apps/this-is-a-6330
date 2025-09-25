import { Download } from 'lucide-react';

export const DownloadButton = ({ onDownload, disabled = false }) => {
  return (
    <button
      onClick={onDownload}
      disabled={disabled}
      className={`
        inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium
        transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
        ${disabled 
          ? 'bg-bg text-text-secondary cursor-not-allowed opacity-50' 
          : 'bg-accent text-white hover:bg-accent/90 focus:ring-accent/50 shadow-md hover:shadow-lg'
        }
      `}
    >
      <Download size={18} />
      Download
    </button>
  );
};