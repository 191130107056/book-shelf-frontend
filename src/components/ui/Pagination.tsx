import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { APP_STRINGS } from '../../constants/strings';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalItems, limit, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / limit);

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between py-6 border-t border-gray-100 dark:border-gray-800 mt-10">
      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
        {APP_STRINGS.PAGINATION.PAGE_OF.replace('{current}', String(currentPage)).replace('{total}', String(totalPages))}
      </p>
      
      <div className="flex gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="p-3 rounded-xl bg-card-bg border border-gray-200 dark:border-gray-800 disabled:opacity-30 transition-all hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="p-3 rounded-xl bg-card-bg border border-gray-200 dark:border-gray-800 disabled:opacity-30 transition-all hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};