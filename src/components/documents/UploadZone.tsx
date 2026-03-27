"use client";

import { useState, useCallback, useRef } from "react";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
}

export function UploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback(async (files: File[]) => {
    const validFiles = files.filter(f => 
      f.type === "application/pdf" || 
      f.type.includes("text") || 
      f.name.endsWith(".docx") ||
      f.name.endsWith(".md") ||
      f.name.endsWith(".csv")
    );

    if (validFiles.length === 0) return;

    setIsUploading(true);
    for (const file of validFiles) {
      setUploadedFiles(prev => [...prev, { name: file.name, size: file.size, type: file.type }]);
    }
    setIsUploading(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, [processFiles]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
  };

  return (
    <section className="w-full space-y-4">
      <div
        className={`bg-white border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer shadow-sm
          ${isDragging ? "border-primary bg-primary/5 scale-[1.01]" : "border-slate-200 hover:border-primary/40"}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.txt,.md,.csv,.docx"
          className="hidden"
          onChange={handleInputChange}
        />
        <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${isDragging ? "bg-primary/20" : "bg-surface-container-low"}`}>
          <span className={`material-symbols-outlined text-3xl transition-colors ${isDragging ? "text-primary" : "text-primary/60"}`}>
            {isUploading ? "hourglass_top" : "cloud_upload"}
          </span>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-on-surface">
            {isUploading ? "Processing..." : isDragging ? "Release to upload" : "Drop files here or click to upload"}
          </p>
          <p className="text-sm text-slate-400 mt-1">Support for PDF, DOCX, TXT, CSV (Max 50MB)</p>
        </div>
      </div>

      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          {uploadedFiles.map((file, i) => (
            <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
              <span className="material-symbols-outlined text-primary">description</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-on-surface truncate">{file.name}</p>
                <p className="text-[10px] text-slate-400 font-medium">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Uploaded</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
