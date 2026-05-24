import { Loader2 } from 'lucide-react';

export const Loader = () => (
  <div className="flex flex-col items-center justify-center py-20 gap-4">
    <Loader2 className="animate-spin text-brand-primary" size={40} />
    <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Loading your collection...</p>
  </div>
);