export type ReadingStatus = 'to_read' | 'reading' | 'completed';

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  total_pages: number;
  published_year: number;
  isbn: string;
  status: ReadingStatus;
  rating: number;
  review: string;
  started_at: string;
  finished_at: string;
  created_at: string;
}

export interface BookStats {
  total_books: number;
  status_counts: Record<string, number>;
  average_rating: number;
  total_pages_read: number;
  most_read_genre: string;
}

export interface Note{
  id: number;
  content: string;
  created_at: string;
}
