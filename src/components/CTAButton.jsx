export const CTAButton = ({ 
  variant = 'primary', 
  children, 
  onClick, 
  disabled = false,
  loading = false,
  className = '',
  ...props 
}) => {
  const baseClasses = `
    inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold
    transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variantClasses = {
    primary: `
      bg-primary text-white hover:bg-primary/90 focus:ring-primary/50
      shadow-md hover:shadow-lg transform hover:-translate-y-0.5
    `,
    secondary: `
      bg-surface text-text-primary border border-bg hover:border-primary/50
      hover:bg-bg focus:ring-primary/50
    `
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span>Processing...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};