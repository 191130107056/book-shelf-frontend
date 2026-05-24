import React from 'react';
import { APP_STRINGS } from '../../constants/strings';
import { Filter, X, Star } from 'lucide-react';

interface FilterState {
  status: string;
  sort_by: string;
  min_rating: number;
}

interface Props {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  onClear: () => void;
}

export const FilterSidebar: React.FC<Props> = ({ filters, setFilters, onClear }) => {
  return (
    <div className="bg-card-bg border border-gray-200 dark:border-gray-800 rounded-3xl p-6 sticky top-24 h-fit space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-black uppercase tracking-tighter text-lg">
          <Filter size={18} className="text-brand-primary" />
          {APP_STRINGS.FILTERS.TITLE}
        </div>
        <button onClick={onClear} className="text-xs font-bold text-brand-primary hover:underline underline-offset-4">
          {APP_STRINGS.FILTERS.CLEAR}
        </button>
      </div>

      {/* 1. Status Filter */}
      <section className="space-y-3">
        <label className="text-xs font-black uppercase tracking-widest text-gray-400">
            {APP_STRINGS.FILTERS.STATUS}
        </label>
        <div className="flex flex-col gap-2">
          {['to_read', 'reading', 'completed'].map((s) => (
            <button
              key={s}
              onClick={() => setFilters({ ...filters, status: filters.status === s ? '' : s })}
              className={`text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                filters.status === s 
                ? 'bg-brand-primary text-white' 
                : 'bg-card-bg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {s.replace('_', ' ').toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      {/* 2. Rating Filter */}
      <section className="space-y-3">
        <label className="text-xs font-black uppercase tracking-widest text-gray-400">
            {APP_STRINGS.FILTERS.RATING}
        </label>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setFilters({ ...filters, min_rating: star })}
              className={`p-2 rounded-lg transition-all ${
                filters.min_rating >= star ? 'text-amber-500' : 'text-gray-300'
              }`}
            >
              <Star size={20} fill={filters.min_rating >= star ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
      </section>

      {/* 3. Sorting */}
      <section className="space-y-3">
        <label className="text-xs font-black uppercase tracking-widest text-gray-400">
            {APP_STRINGS.FILTERS.SORT}
        </label>
        <select 
          value={filters.sort_by}
          onChange={(e) => setFilters({ ...filters, sort_by: e.target.value })}
          className="w-full p-3 rounded-xl bg-card-bg border border-gray-200 dark:border-gray-800 text-sm font-bold outline-none focus:ring-2 ring-brand-primary/50"
        >
          {APP_STRINGS.FILTERS.SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </section>
    </div>
  );
};