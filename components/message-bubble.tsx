import React from 'react';

export interface MessageBubbleProps {
  role: 'founder' | 'agent' | 'system';
  agentName?: string;
  content: string;
  citations?: any[];
}

export default function MessageBubble({ role, agentName, content }: MessageBubbleProps) {
  return (
    <div className={`p-4 rounded-lg my-2 ${role === 'founder' ? 'bg-primary/10 ml-auto' : 'bg-muted'}`}>
      {agentName && <span className="font-bold block text-sm mb-1">{agentName}</span>}
      <p className="text-sm">{content}</p>
    </div>
  );
}
