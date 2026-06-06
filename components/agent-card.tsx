import React from 'react';

export interface AgentCardProps {
  name: string;
  role: string;
  personality: string;
  avatarUrl?: string;
}

export default function AgentCard({ name, role, personality }: AgentCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold text-lg">{name}</h3>
      <span className="text-sm font-medium text-primary">{role}</span>
      <p className="text-sm text-muted-foreground mt-2">{personality}</p>
    </div>
  );
}
