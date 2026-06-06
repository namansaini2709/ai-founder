import React from 'react';

export interface CitationChipProps {
  label: string;
  onClick?: () => void;
}

export default function CitationChip({ label, onClick }: CitationChipProps) {
  return (
    <button 
      onClick={onClick}
      className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded bg-accent text-accent-foreground hover:bg-accent/80"
    >
      {label}
    </button>
  );
}
