import React from 'react';

export default function MeetingDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Meeting Detail: {params.id}</h1>
      <p className="text-muted-foreground mt-2">Placeholder page for viewing transcript details of meeting {params.id}. To be implemented by Developer 1.</p>
    </div>
  );
}
