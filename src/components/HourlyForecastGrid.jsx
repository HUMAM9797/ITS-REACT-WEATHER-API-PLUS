// src/components/HourlyForecastGrid.jsx
function HourlyForecastGrid({ forecast, formatTime }) {
    return (
        <div className="rounded-2xl bg-gray-50 border border-gray-300 px-4 py-4">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-gray-900">
                    Next 12 hours
                </h2>
                <span className="text-[11px] text-gray-600">
                    Hourly temperature
                </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {forecast.map((item) => (
                    <div
                        key={item.time}
                        className="rounded-xl bg-white border border-gray-300 px-3 py-2.5 flex flex-col items-center gap-1 text-center text-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-100"
                    >
                        <span className="font-mono text-[11px] text-gray-700">
                            {formatTime(item.time)}
                        </span>
                        <span className="text-sm font-semibold text-blue-700">
                            {item.temperature.toFixed(1)}°C
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default HourlyForecastGrid;
