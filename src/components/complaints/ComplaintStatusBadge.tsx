"use client";

type StatusType = 'Open' | 'In Progress' | 'Resolved' | 'Escalated';

export function ComplaintStatusBadge({ status }: { status: StatusType | string }) {
  const styles = {
    'Open': 'bg-blue-50 text-blue-700',
    'In Progress': 'bg-amber-100 text-amber-700',
    'Resolved': 'bg-green-100 text-green-700',
    'Escalated': 'bg-error-container text-error'
  };

  const currentStyle = styles[status as StatusType] || 'bg-slate-100 text-slate-700';

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${currentStyle}`}>
      {status}
    </span>
  );
}
