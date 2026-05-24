import React from 'react';
import type { ReadingStatus } from '../../types';

interface BadgeProps {
  status: ReadingStatus;
}

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  // Define colors in one place
  const styles = {
    to_read: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    reading: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    completed: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
  };

  const labels = {
    to_read: "To Read",
    reading: "Reading",
    completed: "Completed"
  };

  return (
    <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};