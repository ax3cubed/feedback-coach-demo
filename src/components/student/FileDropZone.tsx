"use client";

import { useState, useRef } from "react";

interface FileDropZoneProps {
  onUploadComplete: () => void;
}

export default function FileDropZone({ onUploadComplete }: FileDropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function startFakeUpload(name: string) {
    setUploadedFile(name);
    setUploading(true);
    setProgress(0);

    let pct = 0;
    const interval = setInterval(() => {
      pct += Math.random() * 18 + 5;
      if (pct >= 100) {
        pct = 100;
        clearInterval(interval);
        setProgress(100);
        setUploading(false);
        setTimeout(onUploadComplete, 400);
      } else {
        setProgress(Math.round(pct));
      }
    }, 200);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) startFakeUpload(file.name);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) startFakeUpload(file.name);
  }

  if (uploading || progress === 100) {
    return (
      <div className="border-2 border-coach-blue border-dashed rounded-xl p-8 text-center space-y-4 bg-coach-blue-light/30">
        <div className="flex items-center gap-3 justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b5bdb" strokeWidth="2">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14,2 14,8 20,8" />
          </svg>
          <span className="text-sm font-medium text-coach-blue truncate max-w-xs">{uploadedFile}</span>
        </div>
        <div className="w-full bg-coach-blue-light rounded-full h-2 overflow-hidden">
          <div
            className="h-2 bg-coach-blue rounded-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-coach-blue font-medium">
          {progress < 100 ? `Uploading… ${progress}%` : "Analysing your draft…"}
        </p>
      </div>
    );
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
        isDragging
          ? "border-coach-blue bg-coach-blue-light/50 scale-[1.01]"
          : "border-gray-300 hover:border-coach-blue hover:bg-coach-blue-light/20"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".docx,.pdf"
        className="hidden"
        onChange={handleFileChange}
      />
      <div className="flex flex-col items-center gap-3">
        <div className={`p-4 rounded-full ${isDragging ? "bg-coach-blue text-white" : "bg-gray-100 text-gray-400"} transition-colors`}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 16 12 12 8 16" />
            <line x1="12" y1="12" x2="12" y2="21" />
            <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-800">
            {isDragging ? "Drop your file here" : "Drag and drop your draft here"}
          </p>
          <p className="text-xs text-text-secondary mt-1">or click to browse — accepts .docx and .pdf</p>
        </div>
      </div>
    </div>
  );
}
