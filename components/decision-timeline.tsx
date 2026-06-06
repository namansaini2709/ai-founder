import React from 'react';

export interface DecisionTimelineProps {
  decisions: any[];
}

export default function DecisionTimeline({ decisions }: DecisionTimelineProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Decision Timeline</h3>
      {decisions.length === 0 ? (
        <p className="text-sm text-muted-foreground">No decisions recorded yet.</p>
      ) : (
        <ul className="border-l pl-4 space-y-4">
          {decisions.map((d, i) => (
            <li key={i} className="relative">
              <span className="font-medium block">{d.decision}</span>
              <span className="text-xs text-muted-foreground">{d.category}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
