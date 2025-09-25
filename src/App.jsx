import { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { MemeTemplateGrid } from './components/MemeTemplateGrid';
import { TextInputWithPreview } from './components/TextInputWithPreview';
import { CTAButton } from './components/CTAButton';
import { ImageDisplay } from './components/ImageDisplay';
import { DownloadButton } from './components/DownloadButton';
import { ShareButton } from './components/ShareButton';
import { PaymentModal } from './components/PaymentModal';
import { useMemeGenerator } from './hooks/useMemeGenerator';

function App() {
  // User state
  const [generationsRemaining, setGenerationsRemaining] = useState(5);
  const [subscriptionStatus, setSubscriptionStatus] = useState('free'); // 'free' | 'premium'
  
  // Meme creation state
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  // Meme generator hook
  const { 
    canvasRef, 
    generatedMemeUrl, 
    isGenerating, 
    generateMeme, 
    downloadMeme, 
    shareMeme 
  } = useMemeGenerator();

  // Load user data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('memeify-user-data');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        const today = new Date().toDateString();
        
        if (data.lastResetDate !== today) {
          // Reset daily generations
          setGenerationsRemaining(5);
          localStorage.setItem('memeify-user-data', JSON.stringify({
            ...data,
            generationsRemaining: 5,
            lastResetDate: today
          }));
        } else {
          setGenerationsRemaining(data.generationsRemaining || 5);
          setSubscriptionStatus(data.subscriptionStatus || 'free');
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    }
  }, []);

  // Save user data to localStorage
  const saveUserData = useCallback((data) => {
    const today = new Date().toDateString();
    const userData = {
      generationsRemaining: data.generationsRemaining ?? generationsRemaining,
      subscriptionStatus: data.subscriptionStatus ?? subscriptionStatus,
      lastResetDate: today
    };
    localStorage.setItem('memeify-user-data', JSON.stringify(userData));
    
    if (data.generationsRemaining !== undefined) {
      setGenerationsRemaining(data.generationsRemaining);
    }
    if (data.subscriptionStatus !== undefined) {
      setSubscriptionStatus(data.subscriptionStatus);
    }
  }, [generationsRemaining, subscriptionStatus]);

  const handleTemplateSelect = useCallback((template) => {
    setSelectedTemplate(template);
    setTopText(template.defaultTexts.top || '');
    setBottomText(template.defaultTexts.bottom || '');
  }, []);

  const handleTextChange = useCallback((newTopText, newBottomText) => {
    setTopText(newTopText);
    setBottomText(newBottomText);
  }, []);

  const handleGenerateMeme = useCallback(async () => {
    if (!selectedTemplate) return;
    
    // Check if user has generations remaining
    if (subscriptionStatus === 'free' && generationsRemaining <= 0) {
      setShowPaymentModal(true);
      return;
    }

    try {
      await generateMeme(selectedTemplate, topText, bottomText);
      
      // Decrease generations for free users
      if (subscriptionStatus === 'free') {
        const newCount = generationsRemaining - 1;
        saveUserData({ generationsRemaining: newCount });
      }
    } catch (error) {
      console.error('Failed to generate meme:', error);
      alert('Failed to generate meme. Please try again.');
    }
  }, [selectedTemplate, topText, bottomText, subscriptionStatus, generationsRemaining, generateMeme, saveUserData]);

  const handlePaymentSuccess = useCallback((type) => {
    if (type === 'pack') {
      // Add 10 more generations
      const newCount = generationsRemaining + 10;
      saveUserData({ generationsRemaining: newCount });
    } else if (type === 'subscription') {
      // Upgrade to premium
      saveUserData({ 
        subscriptionStatus: 'premium',
        generationsRemaining: 999 // Essentially unlimited
      });
    }
  }, [generationsRemaining, saveUserData]);

  const canGenerate = selectedTemplate && (topText || bottomText);
  const showGenerateButton = canGenerate && !generatedMemeUrl;
  const showActionButtons = generatedMemeUrl;

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        variant="solid"
        generationsRemaining={generationsRemaining}
        subscriptionStatus={subscriptionStatus}
      />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-display text-text-primary mb-4">
            Generate Meme
          </h1>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Craft viral memes in seconds, no design skills needed. Choose a template, add your text, and share with the world.
          </p>
        </div>

        {/* Template Selection */}
        <div className="mb-12">
          <MemeTemplateGrid 
            onTemplateSelect={handleTemplateSelect}
            selectedTemplate={selectedTemplate}
          />
        </div>

        {/* Text Input and Preview Section */}
        {selectedTemplate && (
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Text Input */}
            <div className="space-y-6">
              <TextInputWithPreview
                template={selectedTemplate}
                onTextChange={handleTextChange}
                topText={topText}
                bottomText={bottomText}
              />
              
              {/* Generate Button */}
              {showGenerateButton && (
                <div className="text-center">
                  <CTAButton
                    onClick={handleGenerateMeme}
                    loading={isGenerating}
                    disabled={!canGenerate}
                    className="w-full sm:w-auto"
                  >
                    {isGenerating ? 'Generating...' : 'Generate Meme'}
                  </CTAButton>
                </div>
              )}
            </div>

            {/* Meme Preview */}
            <div className="space-y-4">
              <ImageDisplay 
                src={generatedMemeUrl} 
                alt="Generated meme preview"
                className="w-full max-w-lg mx-auto"
              />
              
              {/* Action Buttons */}
              {showActionButtons && (
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <DownloadButton 
                    onDownload={downloadMeme}
                    disabled={!generatedMemeUrl}
                  />
                  <ShareButton 
                    onShare={shareMeme}
                    disabled={!generatedMemeUrl}
                  />
                  <CTAButton
                    variant="secondary"
                    onClick={() => {
                      setGeneratedMemeUrl(null);
                      setSelectedTemplate(null);
                      setTopText('');
                      setBottomText('');
                    }}
                  >
                    Create Another
                  </CTAButton>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Hidden Canvas for Meme Generation */}
        <canvas
          ref={canvasRef}
          style={{ display: 'none' }}
          aria-hidden="true"
        />
      </main>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

export default App;