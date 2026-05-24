export const APP_STRINGS = {
  NAV: {
    HOME: "Dashboard",
    COLLECTION: "My Library",
    STATS: "Analytics"
  },
  DASHBOARD: {
    TITLE: "Your Digital Bookshelf",
    SUBTITLE: "Track your reading journey and manage your collection.",
    SEARCH_PLACEHOLDER: "Search by title, author, or ISBN...",
    ADD_BUTTON: "Add New Book"
  },
  STATS_LABELS: {
    TOTAL: "Total Books",
    PAGES: "Pages Read",
    RATING: "Avg Rating",
    GENRE: "Top Genre"
  },
  FORM: {
    TITLE: "Add New Book",
    SUBTITLE: "Enter the details of the book you want to add to your collection.",
    LABEL_TITLE: "Book Title",
    LABEL_AUTHOR: "Author Name",
    LABEL_GENRE: "Genre",
    LABEL_PAGES: "Total Pages",
    LABEL_YEAR: "Published Year",
    LABEL_ISBN: "ISBN Number",
    SUBMIT: "Save Book",
    CANCEL: "Cancel"
  },
  BOOK_CARD: {
    PAGES: "pages",
    DELETE_CONFIRM: "Are you sure you want to delete this book?",
    STATUS_UPDATED: "Status updated successfully!",
    DELETE_SUCCESS: "Book removed from library"
  },
  STATUS_LABELS: {
    to_read: "To Read",
    reading: "Reading",
    completed: "Completed"
  },
  FILTERS: {
    TITLE: "Filter & Sort",
    STATUS: "Reading Status",
    SORT: "Sort By",
    RATING: "Min Rating",
    CLEAR: "Clear All",
    SORT_OPTIONS: [
      { label: "Date Added", value: "created_at" },
      { label: "Rating", value: "rating" },
      { label: "Title", value: "title" }
    ]
  },
   PAGINATION: {
    PREVIOUS: "Previous",
    NEXT: "Next",
    PAGE_OF: "Page {current} of {total}"
  },
  NOTES: {
    TITLE: "Book Notes",
    PLACEHOLDER: "Write a thought or a quote from this book...",
    EMPTY: "No notes yet. Start writing!",
    ADD_NOTE: "Add Note",
    SAVING: "Saving..."
  }
} as const; // 'as const' makes it read-only for safety