'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Suggestion {
  id: string;
  category: 'title' | 'subtitle' | 'cta' | 'service' | 'feature';
  text: string;
  explanation: string;
}

interface AISuggestionsProps {
  onApplySuggestion: (category: string, text: string) => void;
}

const AISuggestions = ({ onApplySuggestion }: AISuggestionsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  const generateSuggestions = () => {
    setIsGenerating(true);
    
    // Simulated AI suggestions (in real app, this would call an AI API)
    setTimeout(() => {
      const newSuggestions: Suggestion[] = [
        {
          id: '1',
          category: 'title',
          text: 'Transform Your Business with Cutting-Edge Solutions',
          explanation: 'Action-oriented title that emphasizes transformation and innovation',
        },
        {
          id: '2',
          category: 'subtitle',
          text: 'Streamline operations, boost productivity, and drive growth with our proven platform',
          explanation: 'Highlights key benefits: efficiency, productivity, and business growth',
        },
        {
          id: '3',
          category: 'cta',
          text: 'Start Your Free Trial',
          explanation: 'Creates urgency with "Start" and removes risk with "Free Trial"',
        },
        {
          id: '4',
          category: 'feature',
          text: 'Advanced analytics dashboard with real-time insights',
          explanation: 'Emphasizes modern technology and immediate value',
        },
        {
          id: '5',
          category: 'service',
          text: '24/7 Priority Support',
          explanation: 'Builds trust by highlighting always-available assistance',
        },
      ];
      
      setSuggestions(newSuggestions);
      setIsGenerating(false);
    }, 2000);
  };

  const handleApply = (suggestion: Suggestion) => {
    onApplySuggestion(suggestion.category, suggestion.text);
    
    // Remove applied suggestion
    setSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
  };

  return (
    <div className="relative" data-tour="ai-suggestions">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        <Icon name="SparklesIcon" size={20} />
        <span className="font-medium">AI Suggestions</span>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-fade-in-down">
          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-b border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-lg text-heading flex items-center gap-2">
                <Icon name="SparklesIcon" size={20} className="text-purple-600" />
                AI-Powered Suggestions
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <Icon name="XMarkIcon" size={20} />
              </button>
            </div>
            <p className="text-sm text-body-foreground">
              Get intelligent content recommendations to improve your landing page
            </p>
          </div>

          <div className="max-h-96 overflow-y-auto p-4">
            {suggestions.length === 0 ? (
              <div className="text-center py-8">
                <Icon name="LightBulbIcon" size={48} className="mx-auto text-gray-300 mb-3" />
                <p className="text-body-foreground mb-4">
                  No suggestions yet. Click below to generate AI-powered recommendations.
                </p>
                <button
                  onClick={generateSuggestions}
                  disabled={isGenerating}
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <span className="flex items-center gap-2">
                      <Icon name="ArrowPathIcon" size={16} className="animate-spin" />
                      Generating...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Icon name="SparklesIcon" size={16} />
                      Generate Suggestions
                    </span>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {suggestions.map((suggestion, index) => (
                  <div
                    key={suggestion.id}
                    className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-purple-300 transition-all animate-slide-in-left"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-purple-600 uppercase">
                        {suggestion.category}
                      </span>
                      <button
                        onClick={() => handleApply(suggestion)}
                        className="text-xs bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    <p className="font-medium text-heading mb-1 text-sm">
                      {suggestion.text}
                    </p>
                    <p className="text-xs text-body-foreground">
                      {suggestion.explanation}
                    </p>
                  </div>
                ))}
                
                <button
                  onClick={generateSuggestions}
                  disabled={isGenerating}
                  className="w-full mt-3 px-4 py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-purple-400 hover:text-purple-600 transition-all"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Icon name="ArrowPathIcon" size={16} />
                    Regenerate Suggestions
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AISuggestions;