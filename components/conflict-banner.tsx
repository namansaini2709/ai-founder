import React from 'react';

export interface ConflictBannerProps {
  reason: string;
  citations: any[];
}

export default function ConflictBanner({ reason }: ConflictBannerProps) {
  return (
    <div className="border border-destructive bg-destructive/10 text-destructive p-4 rounded-lg">
      <h4 className="font-semibold">Contradiction Detected</h4>
      <p className="text-sm mt-1">{reason}</p>
    </div>
  );
}
