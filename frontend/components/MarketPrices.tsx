import React, { useEffect, useState } from 'react';
import { TrendingUp, MapPin, Search, Mic } from 'lucide-react';

export default function MarketPrices() {
  const [prices, setPrices] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Fetch mock prices from API
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/market-prices`)
      .then(res => res.json())
      .then(data => setPrices(data));
  }, []);

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.onresult = (event: any) => {
        setSearchTerm(event.results[0][0].transcript);
      };
      recognition.start();
    } else {
      alert("Voice recognition not supported in this browser.");
    }
  };

  const filteredPrices = prices.filter(p => p.crop.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-3xl shadow-xl w-full max-w-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-extrabold text-gray-800">Market Prices</h2>
        <TrendingUp className="text-green-500 w-10 h-10" />
      </div>

      <div className="relative group">
        <input
          type="text"
          placeholder="Search for a crop..."
          className="w-full bg-gray-100 p-5 rounded-2xl border-2 border-transparent focus:border-green-500 transition-all text-xl pr-16 shadow-inner"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
          <button
            onClick={handleVoiceInput}
            className="p-3 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 active:scale-90 transition-all shadow-sm"
          >
            <Mic className="w-8 h-8" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto max-h-96 pr-2">
        {filteredPrices.map((price, idx) => (
          <div key={idx} className="flex justify-between items-center p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-900">{price.crop}</span>
              <span className="text-sm text-gray-500 flex items-center gap-1">
                <MapPin className="w-4 h-4" /> {price.location}
              </span>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-green-600">₹{price.price}</span>
              <p className={`text-sm font-bold ${price.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                {price.trend} today
              </p>
            </div>
          </div>
        ))}
        {filteredPrices.length === 0 && <p className="text-center text-gray-500 p-10 font-medium">No prices found for "{searchTerm}"</p>}
      </div>
    </div>
  );
}
