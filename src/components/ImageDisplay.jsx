export const ImageDisplay = ({ src, alt = "Generated meme", className = "" }) => {
  if (!src) {
    return (
      <div className={`
        aspect-square bg-bg rounded-lg border-2 border-dashed border-gray-300 
        flex items-center justify-center ${className}
      `}>
        <div className="text-center text-text-secondary">
          <div className="w-16 h-16 mx-auto mb-4 opacity-50">
            <svg fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
          </div>
          <p>Your meme will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-surface rounded-lg shadow-card overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-auto max-w-full"
        style={{ maxHeight: '500px', objectFit: 'contain' }}
      />
    </div>
  );
};