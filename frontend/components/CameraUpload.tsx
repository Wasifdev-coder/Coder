import React, { useState } from 'react';
import { Camera, Upload, Loader2 } from 'lucide-react';

export default function CameraUpload({ onResult }: { onResult: (res: any) => void }) {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/detect-disease`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      onResult(data);
    } catch (err) {
      console.error(err);
      alert("Error identifying disease. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-xl shadow-lg w-full max-w-md">
      {preview ? (
        <img src={preview} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
      ) : (
        <div className="w-full h-64 bg-gray-100 flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300">
          <Camera className="w-16 h-16 text-gray-400" />
        </div>
      )}

      <label className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-full flex items-center justify-center gap-3 cursor-pointer text-xl transition-all active:scale-95 shadow-md">
        {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Upload className="w-8 h-8" />}
        {loading ? 'Analyzing...' : 'Identify Disease'}
        <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />
      </label>
      <p className="text-gray-500 text-sm">Take a photo of the infected plant part</p>
    </div>
  );
}
