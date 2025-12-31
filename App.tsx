import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ModelViewer from './components/ModelViewer';
import ActionPanel from './components/ActionPanel';
import { fileToBase64 } from './utils/fileUtils';
import { generateStlFromImage } from './services/geminiService';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<string>('Upload a blueprint to begin.');
  const [stlContent, setStlContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (file: File) => {
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
    setStlContent('');
    setError(null);
    setStatus('Image selected. Ready to generate 3D model.');
  };

  const handleGenerateClick = useCallback(async () => {
    if (!imageFile) {
      setError('Please select an image file first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setStlContent('');
    setStatus('Analyzing blueprint...');

    try {
      const { data: base64Data, mimeType } = await fileToBase64(imageFile);
      setStatus('Generating 3D model... This may take a moment.');
      
      const generatedStl = await generateStlFromImage(base64Data, mimeType);
      
      if (!generatedStl.trim().startsWith('solid')) {
        throw new Error('AI failed to generate a valid STL model. Please try a different image or prompt.');
      }

      setStlContent(generatedStl);
      setStatus('Success! 3D model generated.');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(errorMessage);
      setError(`Generation failed: ${errorMessage}`);
      setStatus('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  const handleDownloadClick = useCallback(() => {
    if (!stlContent) return;

    const blob = new Blob([stlContent], { type: 'application/vnd.ms-pki.stl' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'model.stl';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [stlContent]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
            <Header />
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <FileUpload onFileSelect={handleFileChange} imageUrl={imageUrl} />
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <ActionPanel
                onGenerate={handleGenerateClick}
                onDownload={handleDownloadClick}
                isGenerating={isLoading}
                hasStl={!!stlContent}
                hasImage={!!imageFile}
              />
            </div>
             <div className="bg-gray-800 p-4 rounded-lg shadow-lg text-center">
                <p className="text-sm text-gray-400">Status</p>
                <p className="font-medium mt-1">{status}</p>
                {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
             </div>
          </div>
          <div className="md:col-span-2 bg-gray-800 rounded-lg shadow-lg min-h-[400px] md:min-h-0 aspect-square md:aspect-auto">
            <ModelViewer stlContent={stlContent} isLoading={isLoading} />
          </div>
        </div>
        <footer className="text-center text-gray-500 mt-12">
            <p>Powered by React, Tailwind CSS, Three.js, and Gemini API</p>
            <p className="text-xs mt-1">Note: AI model generation works best with simple, clear blueprints.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;