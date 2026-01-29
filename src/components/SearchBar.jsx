// src/components/SearchBar.jsx
function SearchBar({ query, onQueryChange, onSubmit }) {
    return (
        <form
            onSubmit={onSubmit}
            className="mb-3 flex flex-col sm:flex-row gap-3 items-stretch"
        >
            <input
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search city (e.g. Baghdad, London, Paris France)"
                className="flex-1 rounded-xl bg-gray-50 border border-gray-400 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition"
            />
            <button
                type="submit"
                className="sm:w-32 rounded-xl bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white text-sm font-medium px-4 py-2 flex items-center justify-center gap-2 transition"
            >
                <span>Search</span>
            </button>
        </form>
    );
}

export default SearchBar;
