import { CATEGORIES } from "../utils/status";
import { CloseIcon, SearchIcon } from "./Icons";

export default function FilterBar({ filters, onChange }) {
  const setField = (field) => (e) =>
    onChange({ ...filters, [field]: e.target.value });

  const hasSearchOrCategory = Boolean(filters.category || filters.search);

  return (
    <div className="space-y-2 md:space-y-0 md:grid md:grid-cols-12 md:gap-3">
      <div className="md:col-span-9 relative">
        <label htmlFor="search-books" className="sr-only">
          Cari judul buku atau penulis
        </label>
        <SearchIcon className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id="search-books"
          type="text"
          placeholder="Cari judul buku atau penulis..."
          value={filters.search}
          onChange={setField("search")}
          className="w-full rounded-md bg-surface-container border border-outline-variant pl-9 pr-9 py-2 text-[14px] leading-[20px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {filters.search && (
          <button
            type="button"
            onClick={() => onChange({ ...filters, search: "" })}
            aria-label="Hapus pencarian"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
          >
            <CloseIcon className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="md:col-span-3 flex items-center gap-2">
        <label htmlFor="genre-filter" className="sr-only">
          Filter genre
        </label>
        <select
          id="genre-filter"
          value={filters.category}
          onChange={setField("category")}
          className="w-full rounded-md bg-surface-container border border-outline-variant px-3 py-2 text-[14px] leading-[20px] text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
        >
          <option value="">Semua genre</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {hasSearchOrCategory && (
          <button
            type="button"
            onClick={() => onChange({ status: "", category: "", search: "" })}
            className="shrink-0 px-3 py-2 rounded-md bg-surface-container border border-outline-variant text-[13px] leading-[18px] font-medium text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle transition-colors cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
