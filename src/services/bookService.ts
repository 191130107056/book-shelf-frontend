import apiClient from '../api/client';
import { type Book, type BookStats, type Note } from '../types';

export const bookService = {
  // 1. Get a list of books (supports filtering/pagination)
  getAllBooks : async (params={}) =>{
    const response = await apiClient.get<{books:Book[]; total:number}>('/books/',{params});
    return response.data;
  },

  searchBooks: async (q: string) => {
    const response = await apiClient.get<Book[]>('/books/search', { params: { q } });
    return response.data; // This returns the array directly
  },

    // 2. Get high-level stats (Total books, Avg rating, etc.)

  getStats:async () =>{
    const response = await apiClient.get<BookStats>('/stats/');
    return response.data;
  },

  // 3. Delete a book
  deleteBook: async (id:number) =>{
    await apiClient.delete(`/books/${id}`);
  },

  // 4. Add Book
  addBook: async(bookData: Omit<Book, 'id' | 'status' | 'rating' | 'review' | 'started_at' | 'finished_at' | 'created_at'>) => {
    const response = await apiClient.post<Book>('/books/', bookData);
    return response.data;
  },

  // Add these methods inside the bookService object
updateStatus: async (id: number, status: string) => {
  const response = await apiClient.patch<Book>(`/books/${id}/status`, { status });
  return response.data;
},

rateBook: async (id: number, rating: number, review: string) => {
  const response = await apiClient.post<Book>(`/books/${id}/rate`, { rating, review });
  return response.data;
},

getNotes: async (bookId: number) => {
  const response = await apiClient.get<Note[]>(`/books/${bookId}/notes`);
  return response.data;
},

addNote: async (bookId: number, content: string) => {
  const response = await apiClient.post<Note>(`/books/${bookId}/notes`, { content });
  return response.data;
}

};