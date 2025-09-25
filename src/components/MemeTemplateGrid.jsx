import { memeTemplates, generatePlaceholderImage } from '../data/templates';
import { useState, useEffect } from 'react';

export const MemeTemplateGrid = ({ onTemplateSelect, selectedTemplate }) => {
  const [templateImages, setTemplateImages] = useState({});

  useEffect(() => {
    // Generate placeholder images for all templates
    const images = {};
    memeTemplates.forEach(template => {
      images[template.templateId] = generatePlaceholderImage(template);
    });
    setTemplateImages(images);
  }, []);

  return (
    <div className="w-full">
      <h2 className="text-caption text-text-primary mb-6 text-center">
        Choose a Meme Template
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {memeTemplates.map((template) => (
          <button
            key={template.templateId}
            onClick={() => onTemplateSelect(template)}
            className={`
              group relative overflow-hidden rounded-lg border-2 transition-all duration-200
              hover:scale-105 hover:shadow-card focus:outline-none focus:ring-2 focus:ring-primary/50
              ${selectedTemplate?.templateId === template.templateId
                ? 'border-primary shadow-card'
                : 'border-bg hover:border-primary/50'
              }
            `}
          >
            <div className="aspect-square bg-bg overflow-hidden">
              {templateImages[template.templateId] && (
                <img
                  src={templateImages[template.templateId]}
                  alt={template.name}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <span className="text-white font-semibold text-sm px-3 py-1 bg-black/50 rounded-md">
                Select Template
              </span>
            </div>
            
            <div className="p-3 bg-surface">
              <h3 className="font-semibold text-text-primary text-sm">
                {template.name}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};