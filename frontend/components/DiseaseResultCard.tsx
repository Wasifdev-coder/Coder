import React from 'react';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface Result {
  disease_name: string;
  confidence: number;
  treatment: string;
}

export default function DiseaseResultCard({ result }: { result: Result }) {
  if (!result) return null;

  return (
    <div className="bg-white rounded-xl shadow-xl p-6 border-l-8 border-green-500 max-w-md w-full animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <CheckCircle className="text-green-500 w-10 h-10" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{result.disease_name}</h2>
          <p className="text-sm font-semibold text-green-600">Confidence: {result.confidence}%</p>
        </div>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="text-yellow-600 w-6 h-6" />
          <h3 className="font-bold text-yellow-800 uppercase tracking-wide">Recommended Treatment</h3>
        </div>
        <p className="text-gray-700 leading-relaxed text-lg">{result.treatment}</p>
      </div>

      <button
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95"
        onClick={() => window.location.href = '/chat'}
      >
        <Info className="w-6 h-6" />
        Ask an Expert
      </button>
    </div>
  );
}
