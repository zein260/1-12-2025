import React from 'react';
import { Eye } from 'lucide-react';
import { usePreview } from '../../contexts/PreviewContext';

export const PreviewToggle = () => {
  const { isPreview, togglePreview } = usePreview();

  return (
    <button
      onClick={togglePreview}
      className={`p-2 rounded-full transition-colors ${
        isPreview 
          ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200' 
          : 'hover:bg-gray-200 dark:hover:bg-gray-700'
      }`}
      aria-label="Toggle preview mode"
    >
      <Eye className="h-5 w-5" />
    </button>
  );
}