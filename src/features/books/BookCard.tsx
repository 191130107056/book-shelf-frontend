import React from 'react';
import { Badge } from '../../components/ui/Badge';
import { Trash2, Star, BookOpen, CheckCircle, PlayCircle } from 'lucide-react';
import { bookService } from '../../services/bookService';
import { APP_STRINGS } from '../../constants/strings';
import toast from 'react-hot-toast';
import type { Book, ReadingStatus } from '../../types';

interface BookCardProps {
  book: Book;
  onRefresh: () => void; // Function to refresh the dashboard list
}

export const BookCard: React.FC<BookCardProps> = ({ book, onRefresh }) => {
  
  // Handle Status Update
  const handleUpdateStatus = async (newStatus: ReadingStatus) => {
    try {
      await bookService.updateStatus(book.id, newStatus);
      toast.success(APP_STRINGS.BOOK_CARD.STATUS_UPDATED);
      onRefresh(); // Refresh the list
    } catch (error) { /* Axios interceptor handles this */ }
  };

  // Handle Delete
  const handleDelete = async () => {
    if (window.confirm(APP_STRINGS.BOOK_CARD.DELETE_CONFIRM)) {
      try {
        await bookService.deleteBook(book.id);
        toast.success(APP_STRINGS.BOOK_CARD.DELETE_SUCCESS);
        onRefresh();
      } catch (error) {}
    }
  };

  return (
    <div className="group bg-card-bg border border-gray-200 dark:border-gray-800 rounded-3xl p-6 hover:shadow-xl hover:shadow-brand-primary/5 transition-all duration-300">
      
      {/* 1. Header: Status and Delete */}
      <div className="flex justify-between items-start mb-4">
        <Badge status={book.status} />
        <button 
          onClick={handleDelete}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* 2. Content: Title and Author */}
      <div className="mb-6">
        <h3 className="text-xl font-black leading-tight line-clamp-2 mb-1 uppercase tracking-tighter">
          {book.title}
        </h3>
        <p className="text-gray-500 font-medium">by {book.author}</p>
      </div>

      {/* 3. Info: Pages and Rating */}
      <div className="flex items-center gap-4 mb-6 text-sm font-bold text-gray-400">
        <div className="flex items-center gap-1.5">
          <BookOpen size={16} className="text-brand-primary" />
          <span>{book.total_pages} {APP_STRINGS.BOOK_CARD.PAGES}</span>
        </div>
        {book.rating > 0 && (
          <div className="flex items-center gap-1.5 text-amber-500">
            <Star size={16} fill="currentColor" />
            <span>{book.rating}</span>
          </div>
        )}
      </div>

      {/* 4. Footer: Quick Status Actions */}
      <div className="pt-5 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2">
        {book.status !== 'reading' && (
          <ActionButton 
            onClick={() => handleUpdateStatus('reading')}
            icon={<PlayCircle size={16} />}
            label="Start"
          />
        )}
        {book.status !== 'completed' && (
          <ActionButton 
            onClick={() => handleUpdateStatus('completed')}
            icon={<CheckCircle size={16} />}
            label="Finish"
          />
        )}
      </div>
    </div>
  );
};

// Internal small button component
const ActionButton = ({ onClick, icon, label }: { onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-black uppercase tracking-widest bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-brand-primary hover:text-white transition-all cursor-pointer"
  >
    {icon} {label}
  </button>
);