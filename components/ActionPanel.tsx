import React from 'react';

interface ActionPanelProps {
  onGenerate: () => void;
  onDownload: () => void;
  isGenerating: boolean;
  hasStl: boolean;
  hasImage: boolean;
}

const ActionPanel: React.FC<ActionPanelProps> = ({ onGenerate, onDownload, isGenerating, hasStl, hasImage }) => {
  const baseButtonClasses = "w-full text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800";
  const generateButtonClasses = `${baseButtonClasses} bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 disabled:text-gray-400 disabled:cursor-not-allowed`;
  const downloadButtonClasses = `${baseButtonClasses} bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900 disabled:text-gray-400 disabled:cursor-not-allowed`;

  return (
    <div className="space-y-4">
      <button
        onClick={onGenerate}
        disabled={isGenerating || !hasImage}
        className={generateButtonClasses}
      >
        {isGenerating ? 'Generating...' : 'Generate 3D Model'}
      </button>
      <button
        onClick={onDownload}
        disabled={!hasStl || isGenerating}
        className={downloadButtonClasses}
      >
        Download .stl File
      </button>
    </div>
  );
};

export default ActionPanel;
