import React, { createContext, useContext, useState } from 'react';

interface PreviewContextType {
  isPreview: boolean;
  togglePreview: () => void;
}

const PreviewContext = createContext<PreviewContextType | undefined>(undefined);

export function PreviewProvider({ children }: { children: React.ReactNode }) {
  const [isPreview, setIsPreview] = useState(false);

  const togglePreview = () => setIsPreview(!isPreview);

  return (
    <PreviewContext.Provider value={{ isPreview, togglePreview }}>
      {children}
      {isPreview && (
        <div className="fixed bottom-4 left-4 right-4 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 p-4 rounded-lg shadow-lg z-50 flex justify-between items-center">
          <span>🔍 Preview Mode: Changes won't be saved</span>
          <button
            onClick={togglePreview}
            className="px-4 py-2 bg-yellow-200 dark:bg-yellow-800 rounded-lg hover:bg-yellow-300 dark:hover:bg-yellow-700 transition-colors"
          >
            Exit Preview
          </button>
        </div>
      )}
    </PreviewContext.Provider>
  );
}

export function usePreview() {
  const context = useContext(PreviewContext);
  if (context === undefined) {
    throw new Error('usePreview must be used within a PreviewProvider');
  }
  return context;
}