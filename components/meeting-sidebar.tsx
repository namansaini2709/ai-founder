import React from 'react';

export interface MeetingSidebarProps {
  meetings: any[];
  activeMeetingId?: string;
  onSelectMeeting?: (id: string) => void;
}

export default function MeetingSidebar({ meetings, activeMeetingId, onSelectMeeting }: MeetingSidebarProps) {
  return (
    <div className="w-64 border-r p-4 h-full">
      <h3 className="font-semibold mb-4 text-lg font-bold">Meetings</h3>
      <ul className="space-y-2">
        {meetings.map((m) => (
          <li key={m.id}>
            <button 
              onClick={() => onSelectMeeting?.(m.id)}
              className={`w-full text-left p-2 rounded text-sm ${activeMeetingId === m.id ? 'bg-primary text-primary-foreground font-semibold' : 'hover:bg-muted'}`}
            >
              {m.title || `Meeting #${m.meetingNumber}`}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
