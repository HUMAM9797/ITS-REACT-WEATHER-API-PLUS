// src/components/SuggestionsList.jsx
function SuggestionsList({ suggestions, loading, onSelect }) {
    if (loading) return null;
    if (!suggestions || suggestions.length === 0) return null;

    return (
        <div className="mb-4 rounded-xl bg-gray-50 border border-gray-300 max-h-56 overflow-y-auto">
            {suggestions.map((place) => (
                <button
                    key={
                        place.id ??
                        `${place.name}-${place.latitude}-${place.longitude}`
                    }
                    onClick={() => onSelect(place)}
                    className="w-full text-left px-3 py-2 border-b border-gray-200 last:border-b-0 hover:bg-blue-100 transition flex flex-col gap-0.5"
                >
                    <span className="text-sm text-gray-900">
                        {place.name}
                        {place.country ? `, ${place.country}` : ""}
                    </span>
                    <span className="text-[11px] text-gray-600">
                        {place.admin1 ? `${place.admin1} • ` : ""}
                        {place.timezone}
                    </span>
                </button>
            ))}
        </div>
    );
}

export default SuggestionsList;
