import React, { useEffect, useState } from "react";
import { bookService } from "../services/bookService";
import { APP_STRINGS } from "../constants/strings";
import { StatCard } from "../components/ui/StatCard";
import { Loader } from "../components/ui/Loader";
import { BookOpen, Star, Layers, Trophy, Search, Plus } from "lucide-react";
import type { Book, BookStats } from "../types";
import { Modal } from "../components/ui/Modal";
import { AddBookForm } from "../features/books/AddBookForm";
import { BookCard } from "../features/books/BookCard";
import { useDebounce } from "../hooks/useDebounce";
import { FilterSidebar } from "../features/books/FilterSidebar";
import { Pagination } from "../components/ui/Pagination";
import { BookDetailsDrawer } from "../features/books/BookDetailsDrawer";

const Dashboard: React.FC = () => {
  // 1. Local State (Think of these as "Variables" that React watches)
  const [books, setBooks] = useState<Book[]>([]);
  const [stats, setStats] = useState<BookStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    status: "",
    sort_by: "created_at",
    min_rating: 0,
  });
  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 10; // Number of items per page

  // 2. Selected Book State (for Note Drawer)
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // 1. Debounce the search term
  const debouncedSearch = useDebounce(searchTerm, 500);

  // 2. Load Data function to accept parameters
 const loadData = async () => {
  try {
    setIsLoading(true);

    // 1. Always fetch stats (good practice to keep them synced)
    const statsData = await bookService.getStats();
    setStats(statsData);

    // 2. Determine which API to call
    if (debouncedSearch) {
      // --- SEARCH MODE ---
      // The API returns a flat array: [Book, Book, ...]
      const searchResults = await bookService.searchBooks(debouncedSearch);
      
      setBooks(searchResults); 
      setTotalItems(searchResults.length); // Set total to array length
      
    } else {
      // --- BROWSE/FILTER MODE ---
      // The API returns an object: { books: [], total: 0 }
      const paginatedData = await bookService.getAllBooks({
        status: filters.status || undefined,
        sort_by: filters.sort_by,
        min_rating: filters.min_rating || undefined,
        page: page,
        limit: limit,
      });

      setBooks(paginatedData.books);
      setTotalItems(paginatedData.total);
    }
  } catch (error) {
    console.error("Failed to load dashboard data", error);
    // Note: Axios interceptor will show the toast notification for us
  } finally {
    setIsLoading(false);
  }
};

  // 3. Trigger reload when debounced search or filters change
  useEffect(() => {
    loadData();
  }, [page, debouncedSearch, filters]);

  if (isLoading) return <Loader />;

  return (
    <>
    {/* // <div className="space-y-10 animate-in fade-in duration-700"> */}
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar - Left Side */}
      <aside className="lg:col-span-1">
        <FilterSidebar
          filters={filters}
          setFilters={setFilters}
          onClear={() =>
            setFilters({ status: "", sort_by: "created_at", min_rating: 0 })
          }
        />
      </aside>

      {/* Main Content - Right Side */}
      <div className="lg:col-span-3 space-y-10">
        {/* WELCOME & SEARCH & STATS... existing code goes here */}

        {/* Welcome Header */}
        <section>
          <h1 className="text-4xl font-black tracking-tight">
            {APP_STRINGS.DASHBOARD.TITLE}
          </h1>
          <p className="text-gray-500 mt-2 text-lg">
            {APP_STRINGS.DASHBOARD.SUBTITLE}
          </p>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            label={APP_STRINGS.STATS_LABELS.TOTAL}
            value={stats?.total_books}
            icon={<Layers size={24} />}
          />
          <StatCard
            label={APP_STRINGS.STATS_LABELS.PAGES}
            value={stats?.total_pages_read}
            icon={<BookOpen size={24} />}
          />
          <StatCard
            label={APP_STRINGS.STATS_LABELS.RATING}
            value={stats?.average_rating?.toFixed(1)}
            icon={<Star size={24} />}
          />
          <StatCard
            label={APP_STRINGS.STATS_LABELS.GENRE}
            value={stats?.most_read_genre}
            icon={<Trophy size={24} />}
          />
        </section>

        {/* Actions (Search and Add) */}
        <section className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-3.5 text-gray-400"
              size={20}
            />
            {/* Search Input should update searchTerm state */}
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
              placeholder={APP_STRINGS.DASHBOARD.SEARCH_PLACEHOLDER}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-card-bg border border-gray-200 dark:border-gray-800 outline-none focus:ring-2 ring-brand-primary/50 transition-all"
            />
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-3.5 rounded-2xl font-bold hover:opacity-90 transition-all cursor-pointer shadow-lg shadow-brand-primary/20"
          >
            <Plus size={20} /> {APP_STRINGS.DASHBOARD.ADD_BUTTON}
          </button>
        </section>

        {/* Book List Placeholder */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Recent Additions</h2>
          {books.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => (
                <div key={book.id} onClick={() => setSelectedBook(book)} className="cursor-pointer">
                <BookCard
                  key={book.id}
                  book={book}
                  onRefresh={loadData} // We pass the loadData function to refresh the UI after actions
                />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800">
              <p className="text-gray-500 font-medium">
                Your library is empty. Add your first book!
              </p>
            </div>
          )}
        </section>

        {/* Add Pagination under the Book Grid */}
        <div className="lg:col-span-3 lg:col-start-2">
            <Pagination 
                currentPage={page} 
                totalItems={totalItems} 
                limit={limit} 
                onPageChange={setPage} 
            />
        </div>

        {/* Add Book Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={APP_STRINGS.FORM.TITLE}
        >
          <AddBookForm
            onSuccess={() => {
              setIsModalOpen(false);
              loadData(); // This refreshes the book list automatically!
            }}
            onCancel={() => setIsModalOpen(false)}
          />
        </Modal>
      </div>
      
    </div>
    {/* Book Details Drawer */}
      <BookDetailsDrawer 
        book={selectedBook} 
        onClose={() => setSelectedBook(null)} 
      />
    </>
  );
};

export default Dashboard;
