// src/components/WeatherSummary.jsx
function WeatherSummary({ current, minTemp, maxTemp, formatTime }) {
    return (
        <div className="mt-3 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-gray-50 border border-gray-300 px-4 py-3 flex flex-col gap-1 transition-transform duration-300 hover:-translate-y-1 hover:border-blue-500">
                <span className="text-xs uppercase tracking-wide text-gray-600">
                    Current
                </span>
                <span className="text-lg font-semibold text-blue-700">
                    {current.temperature.toFixed(1)}°C
                </span>
                <span className="text-xs text-gray-600">
                    At {formatTime(current.time)}
                </span>
            </div>

            <div className="rounded-xl bg-gray-50 border border-gray-300 px-4 py-3 flex flex-col gap-1 transition-transform duration-300 hover:-translate-y-1 hover:border-green-500">
                <span className="text-xs uppercase tracking-wide text-gray-600">
                    Min (next 12h)
                </span>
                <span className="text-lg font-semibold text-green-700">
                    {minTemp.toFixed(1)}°C
                </span>
            </div>

            <div className="rounded-xl bg-gray-50 border border-gray-300 px-4 py-3 flex flex-col gap-1 transition-transform duration-300 hover:-translate-y-1 hover:border-orange-500">
                <span className="text-xs uppercase tracking-wide text-gray-600">
                    Max (next 12h)
                </span>
                <span className="text-lg font-semibold text-orange-700">
                    {maxTemp.toFixed(1)}°C
                </span>
            </div>
        </div>
    );
}

export default WeatherSummary;
