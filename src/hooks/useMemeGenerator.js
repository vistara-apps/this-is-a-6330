import { useState, useCallback, useRef } from 'react';

export const useMemeGenerator = () => {
  const canvasRef = useRef(null);
  const [generatedMemeUrl, setGeneratedMemeUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateMeme = useCallback(async (template, topText, bottomText) => {
    if (!template || !canvasRef.current) return;

    setIsGenerating(true);
    
    try {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      // Set canvas size
      canvas.width = template.width;
      canvas.height = template.height;
      
      // Create background with gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#f3f4f6');
      gradient.addColorStop(1, '#d1d5db');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add template name as background text
      ctx.fillStyle = '#6b7280';
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(template.name, canvas.width / 2, canvas.height / 2);
      
      // Function to wrap and draw text
      const drawText = (text, x, y, maxWidth, fontSize = 32) => {
        if (!text) return;
        
        ctx.font = `bold ${fontSize}px Impact, Arial Black, sans-serif`;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 3;
        ctx.textAlign = 'center';
        
        const words = text.toUpperCase().split(' ');
        const lines = [];
        let currentLine = words[0] || '';

        for (let i = 1; i < words.length; i++) {
          const word = words[i];
          const width = ctx.measureText(currentLine + ' ' + word).width;
          if (width < maxWidth) {
            currentLine += ' ' + word;
          } else {
            lines.push(currentLine);
            currentLine = word;
          }
        }
        lines.push(currentLine);

        const lineHeight = fontSize * 1.2;
        const startY = y - (lines.length - 1) * lineHeight / 2;

        lines.forEach((line, index) => {
          const lineY = startY + index * lineHeight;
          ctx.strokeText(line, x, lineY);
          ctx.fillText(line, x, lineY);
        });
      };

      // Draw top text
      if (topText) {
        drawText(
          topText,
          template.topTextPosition.x,
          template.topTextPosition.y,
          template.topTextPosition.maxWidth
        );
      }

      // Draw bottom text
      if (bottomText) {
        drawText(
          bottomText,
          template.bottomTextPosition.x,
          template.bottomTextPosition.y,
          template.bottomTextPosition.maxWidth
        );
      }

      // Convert to data URL
      const dataUrl = canvas.toDataURL('image/png');
      setGeneratedMemeUrl(dataUrl);
      
      return dataUrl;
    } catch (error) {
      console.error('Error generating meme:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const downloadMeme = useCallback(() => {
    if (!generatedMemeUrl) return;

    const link = document.createElement('a');
    link.download = `meme-${Date.now()}.png`;
    link.href = generatedMemeUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [generatedMemeUrl]);

  const shareMeme = useCallback(async (platform) => {
    if (!generatedMemeUrl) return;

    const shareText = "Check out this meme I made with Memeify Instant!";
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Meme',
          text: shareText,
          url: generatedMemeUrl
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback for platforms without native sharing
      const urls = {
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(window.location.href)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
        reddit: `https://reddit.com/submit?title=${encodeURIComponent(shareText)}&url=${encodeURIComponent(window.location.href)}`
      };
      
      if (urls[platform]) {
        window.open(urls[platform], '_blank', 'width=600,height=400');
      }
    }
  }, [generatedMemeUrl]);

  return {
    canvasRef,
    generatedMemeUrl,
    isGenerating,
    generateMeme,
    downloadMeme,
    shareMeme
  };
};