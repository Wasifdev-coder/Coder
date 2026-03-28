import React, { useEffect, useState } from 'react';
import { CloudSun, CloudRain, Thermometer, Wind, AlertCircle } from 'lucide-react';

export default function WeatherDashboard() {
  const [weather, setWeather] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    // Mocking weather data and alerts
    setWeather({
      temp: 28,
      condition: 'Partly Cloudy',
      humidity: 65,
      wind: 12,
    });

    setAlerts([
      { id: 1, type: 'Warning', message: 'Heavy rain expected tomorrow. Avoid spraying pesticides.' },
      { id: 2, type: 'Info', message: 'Temperatures ideal for wheat sowing this week.' }
    ]);
  }, []);

  if (!weather) return <div>Loading...</div>;

  return (
    <div className="flex flex-col gap-6 p-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl text-white shadow-2xl w-full max-w-lg">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-5xl font-extrabold flex items-center gap-2 tracking-tight">
            {weather.temp}°C <Thermometer className="w-10 h-10" />
          </h1>
          <p className="text-2xl font-semibold opacity-90">{weather.condition}</p>
        </div>
        <CloudSun className="w-24 h-24" />
      </div>

      <div className="grid grid-cols-2 gap-4 bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <CloudRain className="w-6 h-6" />
          <div>
            <p className="text-xs uppercase font-bold opacity-75">Humidity</p>
            <p className="font-bold text-xl">{weather.humidity}%</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Wind className="w-6 h-6" />
          <div>
            <p className="text-xs uppercase font-bold opacity-75">Wind Speed</p>
            <p className="font-bold text-xl">{weather.wind} km/h</p>
          </div>
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="font-bold text-lg uppercase flex items-center gap-2">
            <AlertCircle className="w-6 h-6" /> Crop Alerts
          </h3>
          {alerts.map((alert) => (
            <div key={alert.id} className="bg-yellow-400 text-black p-4 rounded-xl font-bold border-l-8 border-yellow-700 shadow-lg">
              <span className="text-sm uppercase opacity-75">[{alert.type}]</span>
              <p className="text-lg leading-tight">{alert.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
