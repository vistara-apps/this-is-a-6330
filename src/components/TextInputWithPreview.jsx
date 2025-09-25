import { useState, useEffect } from 'react';

export const TextInputWithPreview = ({ 
  template, 
  onTextChange, 
  topText, 
  bottomText 
}) => {
  const [localTopText, setLocalTopText] = useState(topText || '');
  const [localBottomText, setLocalBottomText] = useState(bottomText || '');

  useEffect(() => {
    if (template) {
      setLocalTopText(template.defaultTexts.top || '');
      setLocalBottomText(template.defaultTexts.bottom || '');
    }
  }, [template]);

  useEffect(() => {
    onTextChange(localTopText, localBottomText);
  }, [localTopText, localBottomText, onTextChange]);

  if (!template) {
    return (
      <div className="text-center py-8">
        <p className="text-text-secondary">Select a template to start creating your meme</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <div>
        <label htmlFor="topText" className="block text-sm font-medium text-text-primary mb-2">
          Top Text
        </label>
        <input
          id="topText"
          type="text"
          value={localTopText}
          onChange={(e) => setLocalTopText(e.target.value)}
          placeholder="Enter top text..."
          className="w-full px-4 py-3 rounded-lg border border-bg bg-surface text-text-primary 
                   placeholder-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20 
                   focus:outline-none transition-all duration-200"
          maxLength={100}
        />
      </div>

      <div>
        <label htmlFor="bottomText" className="block text-sm font-medium text-text-primary mb-2">
          Bottom Text
        </label>
        <input
          id="bottomText"
          type="text"
          value={localBottomText}
          onChange={(e) => setLocalBottomText(e.target.value)}
          placeholder="Enter bottom text..."
          className="w-full px-4 py-3 rounded-lg border border-bg bg-surface text-text-primary 
                   placeholder-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20 
                   focus:outline-none transition-all duration-200"
          maxLength={100}
        />
      </div>

      <div className="text-xs text-text-secondary text-center">
        Tip: Keep text short and punchy for maximum impact!
      </div>
    </div>
  );
};