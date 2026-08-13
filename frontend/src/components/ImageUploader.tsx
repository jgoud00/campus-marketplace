import React, { useState } from 'react';
import { Upload, X, Image as ImageIcon, Link as LinkIcon, Plus } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  onChange,
  maxImages = 5
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [showUrlField, setShowUrlField] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setError(null);
    const newImages: string[] = [];

    Array.from(files).forEach((file: File) => {
      if (!file.type.startsWith('image/')) {
        setError('Only image files (JPG, PNG, WEBP) are allowed.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be under 5MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const result = event.target.result as string;
          onChange([...images, result].slice(0, maxImages));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    if (!urlInput.startsWith('http://') && !urlInput.startsWith('https://') && !urlInput.startsWith('data:image')) {
      setError('Please enter a valid image URL (e.g. starting with https://)');
      return;
    }

    setError(null);
    onChange([...images, urlInput.trim()].slice(0, maxImages));
    setUrlInput('');
    setShowUrlField(false);
  };

  const handleRemove = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
          Item Images ({images.length}/{maxImages}) <span className="text-rose-500">*</span>
        </label>
        <button
          type="button"
          onClick={() => setShowUrlField(!showUrlField)}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline"
        >
          <LinkIcon className="w-3.5 h-3.5" />
          <span>{showUrlField ? 'Upload File' : 'Add Image URL'}</span>
        </button>
      </div>

      {error && (
        <p className="text-xs font-medium text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-200">
          {error}
        </p>
      )}

      {/* Image Preview Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {images.map((imgUrl, index) => (
          <div
            key={index}
            className="relative aspect-square rounded-2xl border border-slate-200 overflow-hidden group bg-slate-100 shadow-2xs"
          >
            <img
              src={imgUrl}
              alt={`Preview ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="absolute top-2 right-2 p-1 bg-slate-900/80 hover:bg-rose-600 text-white rounded-full transition-colors shadow-md"
              title="Remove image"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            {index === 0 && (
              <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 text-[10px] font-extrabold bg-emerald-500 text-slate-950 rounded-md shadow">
                Cover Photo
              </span>
            )}
          </div>
        ))}

        {/* Upload Button Box if under maxImages */}
        {images.length < maxImages && (
          <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50/80 hover:bg-emerald-50/30 transition-all flex flex-col items-center justify-center p-3 cursor-pointer text-slate-500 hover:text-emerald-600 group">
            <Upload className="w-6 h-6 mb-1 text-slate-400 group-hover:text-emerald-500 group-hover:scale-110 transition-all" />
            <span className="text-xs font-bold text-center">Upload Photo</span>
            <span className="text-[10px] text-slate-400 text-center mt-0.5">JPG, PNG under 5MB</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        )}
      </div>

      {/* Direct URL Input Modal/Box */}
      {showUrlField && (
        <form onSubmit={handleAddUrl} className="flex gap-2 pt-1">
          <input
            type="url"
            placeholder="Paste public image link (https://...)"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </form>
      )}
    </div>
  );
};
