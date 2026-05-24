import React, { useEffect, useState } from 'react';
import { bookService } from '../../services/bookService';
import { APP_STRINGS } from '../../constants/strings';
import { X, Send, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import type { Book, Note } from '../../types';

interface Props {
  book: Book | null;
  onClose: () => void;
}

export const BookDetailsDrawer: React.FC<Props> = ({ book, onClose }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (book) {
      bookService.getNotes(book.id).then(setNotes);
    }
  }, [book]);

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!book || !newNote.trim()) return;

    try {
      setIsSaving(true);
      const savedNote = await bookService.addNote(book.id, newNote);
      setNotes([savedNote, ...notes]);
      setNewNote('');
    } finally {
      setIsSaving(false);
    }
  };

  if (!book) return null;

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-card-bg h-full shadow-2xl border-l border-gray-200 dark:border-gray-800 flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-black uppercase tracking-tighter">Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl"><X size={20} /></button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tighter">{book.title}</h3>
            <p className="text-gray-500 font-bold">by {book.author}</p>
          </div>

          {/* Notes Section */}
          <section className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">{APP_STRINGS.NOTES.TITLE}</h4>
            
            <form onSubmit={handleAddNote} className="relative">
              <textarea 
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder={APP_STRINGS.NOTES.PLACEHOLDER}
                className="w-full p-4 rounded-2xl bg-card-bg border border-gray-200 dark:border-gray-800 outline-none focus:ring-2 ring-brand-primary/30 min-h-[100px] text-sm"
              />
              <button 
                disabled={isSaving}
                className="absolute bottom-3 right-3 p-2 bg-brand-primary text-white rounded-lg hover:opacity-90 disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </form>

            <div className="space-y-4 pt-4">
              {notes.length > 0 ? notes.map(note => (
                <div key={note.id} className="p-4 rounded-2xl bg-card-bg border border-gray-100 dark:border-gray-800">
                  <p className="text-sm leading-relaxed">{note.content}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">
                    <Calendar size={12} />
                    {format(new Date(note.created_at), 'MMM dd, yyyy')}
                  </div>
                </div>
              )) : (
                <p className="text-center text-sm text-gray-400 py-10">{APP_STRINGS.NOTES.EMPTY}</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};