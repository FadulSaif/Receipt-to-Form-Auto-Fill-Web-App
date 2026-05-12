"use client";

import { useState, useCallback } from "react";
import { UploadCloud, Image as ImageIcon, X } from "lucide-react";

export default function ReceiptUploader({ onFileSelect, selectedFile, onClear }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        onFileSelect(file);
      } else {
        alert("Please upload an image file.");
      }
    }
  }, [onFileSelect]);

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  if (selectedFile) {
    const previewUrl = URL.createObjectURL(selectedFile);
    return (
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-2">
        <button 
          onClick={onClear}
          className="absolute top-4 right-4 p-1.5 bg-slate-900/50 hover:bg-slate-900/80 text-white rounded-full backdrop-blur-sm transition-colors z-10"
          aria-label="Remove image"
        >
          <X size={16} />
        </button>
        <div className="relative h-64 w-full rounded-xl overflow-hidden flex items-center justify-center bg-slate-100 dark:bg-slate-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={previewUrl} 
            alt="Receipt preview" 
            className="max-h-full max-w-full object-contain"
          />
        </div>
        <div className="mt-3 flex items-center justify-between px-2 pb-1 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center space-x-2 truncate">
            <ImageIcon size={16} />
            <span className="truncate max-w-[200px]">{selectedFile.name}</span>
          </div>
          <span>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center transition-all duration-200
        ${isDragging 
          ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10" 
          : "border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 bg-slate-50 dark:bg-slate-800/50"}
      `}
    >
      <div className={`p-4 rounded-full mb-4 ${isDragging ? "bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
        <UploadCloud size={32} />
      </div>
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-1">
        Upload Receipt
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-xs">
        Drag and drop your receipt image here, or click to browse files.
      </p>
      
      <label className="relative cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-5 rounded-lg transition-colors">
        <span>Browse Files</span>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </label>
    </div>
  );
}
