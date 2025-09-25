// Popular meme templates with embedded placeholder images
export const memeTemplates = [
  {
    templateId: 'drake',
    name: 'Drake Pointing',
    defaultTexts: { top: 'Bad thing', bottom: 'Good thing' },
    width: 400,
    height: 400,
    topTextPosition: { x: 200, y: 120, maxWidth: 180 },
    bottomTextPosition: { x: 200, y: 320, maxWidth: 180 }
  },
  {
    templateId: 'distracted-boyfriend',
    name: 'Distracted Boyfriend',
    defaultTexts: { top: 'Me', bottom: 'New shiny thing' },
    width: 400,
    height: 300,
    topTextPosition: { x: 200, y: 50, maxWidth: 380 },
    bottomTextPosition: { x: 200, y: 250, maxWidth: 380 }
  },
  {
    templateId: 'this-is-fine',
    name: 'This Is Fine',
    defaultTexts: { top: '', bottom: 'This is fine' },
    width: 400,
    height: 300,
    topTextPosition: { x: 200, y: 50, maxWidth: 380 },
    bottomTextPosition: { x: 200, y: 250, maxWidth: 380 }
  },
  {
    templateId: 'change-my-mind',
    name: 'Change My Mind',
    defaultTexts: { top: 'Your opinion here', bottom: 'Change my mind' },
    width: 400,
    height: 300,
    topTextPosition: { x: 200, y: 50, maxWidth: 380 },
    bottomTextPosition: { x: 200, y: 250, maxWidth: 380 }
  },
  {
    templateId: 'expanding-brain',
    name: 'Expanding Brain',
    defaultTexts: { top: 'Normal brain', bottom: 'Galaxy brain' },
    width: 400,
    height: 400,
    topTextPosition: { x: 200, y: 100, maxWidth: 380 },
    bottomTextPosition: { x: 200, y: 300, maxWidth: 380 }
  },
  {
    templateId: 'woman-yelling',
    name: 'Woman Yelling at Cat',
    defaultTexts: { top: 'Angry woman', bottom: 'Confused cat' },
    width: 400,
    height: 300,
    topTextPosition: { x: 200, y: 50, maxWidth: 380 },
    bottomTextPosition: { x: 200, y: 250, maxWidth: 380 }
  }
];

// Generate placeholder images for templates
export const generatePlaceholderImage = (template) => {
  const canvas = document.createElement('canvas');
  canvas.width = template.width;
  canvas.height = template.height;
  const ctx = canvas.getContext('2d');
  
  // Create gradient background
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#e5e7eb');
  gradient.addColorStop(1, '#9ca3af');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add template name
  ctx.fillStyle = '#374151';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(template.name, canvas.width / 2, canvas.height / 2);
  
  // Add smaller text
  ctx.font = '16px Arial';
  ctx.fillText('Template Placeholder', canvas.width / 2, canvas.height / 2 + 30);
  
  return canvas.toDataURL();
};