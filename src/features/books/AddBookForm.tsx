import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { bookService } from "../../services/bookService";
import { APP_STRINGS } from "../../constants/strings";

// 1. Define the Validation Rules (The "Security Guard")
const bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  genre: z.string().min(1, "Genre is required"),
  total_pages: z.number().min(1, "Must be at least 1 page"),
  published_year: z
    .number()
    .min(1000)
    .max(new Date().getFullYear() + 1),
  isbn: z.string().min(10, "ISBN is too short"),
});

type BookFormData = z.infer<typeof bookSchema>;

interface Props {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AddBookForm: React.FC<Props> = ({ onSuccess, onCancel }) => {
  // 2. Initialize the Form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      total_pages: 1,
      published_year: 2024,
    },
  });

  // 3. Handle Submit
  const onSubmit = async (data: BookFormData) => {
    try {
      await bookService.addBook(data);
      toast.success("Book added successfully!");
      onSuccess(); // Close modal and refresh list
    } catch (error) {
      // Errors are handled by our Axios Interceptor automatically!
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5">
        
        {/* Title Input */}
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-300">{APP_STRINGS.FORM.LABEL_TITLE}</label>
          <input 
            {...register("title")} 
            className={`w-full p-3 rounded-xl bg-card-bg border ${errors.title ? 'border-red-500' : 'border-gray-200 dark:border-gray-800'}`}
          />
          {errors.title && <p className="text-xs text-red-500 font-medium">{errors.title.message}</p>}
        </div>

        {/* Author Input */}
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-300">{APP_STRINGS.FORM.LABEL_AUTHOR}</label>
          <input {...register("author")} className="w-full p-3 rounded-xl bg-card-bg border border-gray-200 dark:border-gray-800" />
        </div>
         {errors.author && <p className="text-xs text-red-500 font-medium">{errors.author.message}</p>}
        {/* Pages and Year (Two columns) */}
        <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-500 dark:text-gray-300">{APP_STRINGS.FORM.LABEL_PAGES}</label>
                <input type="number" {...register("total_pages", { valueAsNumber: true })} className="w-full p-3 rounded-xl bg-card-bg border border-gray-200 dark:border-gray-800" />
            </div>
             {errors.total_pages && <p className="text-xs text-red-500 font-medium">{errors.total_pages.message}</p>}
            <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-500 dark:text-gray-300">{APP_STRINGS.FORM.LABEL_YEAR}</label>
                <input type="number" {...register("published_year", { valueAsNumber: true })} className="w-full p-3 rounded-xl bg-card-bg border border-gray-200 dark:border-gray-800" />
            </div>
             {errors.published_year && <p className="text-xs text-red-500 font-medium">{errors.published_year.message}</p>}        </div>

        {/* ISBN and Genre */}
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-300">{APP_STRINGS.FORM.LABEL_GENRE}</label>
          <input {...register("genre")} className="w-full p-3 rounded-xl bg-card-bg border border-gray-200 dark:border-gray-800" />
        </div>
         {errors.genre && <p className="text-xs text-red-500 font-medium">{errors.genre.message}</p>}
        
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-500 dark:text-gray-300">{APP_STRINGS.FORM.LABEL_ISBN}</label>
          <input {...register("isbn")} className="w-full p-3 rounded-xl bg-card-bg border border-gray-200 dark:border-gray-800" />
        </div>
         {errors.isbn && <p className="text-xs text-red-500 font-medium">{errors.isbn.message}</p>}

      </div>

      <div className="flex gap-3 pt-4">
        <button     
          type="button" 
          onClick={onCancel}
          className="flex-1 py-3.5 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer"
        >
          {APP_STRINGS.FORM.CANCEL}
        </button>
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="flex-1 py-3.5 rounded-2xl font-bold bg-brand-primary text-white shadow-lg shadow-brand-primary/20 hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer"
        >
          {isSubmitting ? "Saving..." : APP_STRINGS.FORM.SUBMIT}
        </button>
      </div>
    </form>
  );
};
