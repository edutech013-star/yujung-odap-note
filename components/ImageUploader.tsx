'use client';

import { useRef } from 'react';

interface ImageUploaderProps {
  image: string | null;
  onUpload: (base64: string) => void;
}

/** 문제 사진 업로드 컴포넌트 */
export default function ImageUploader({ image, onUpload }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) onUpload(e.target.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleFile(file);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => inputRef.current?.click()}
      className="relative border-3 border-dashed border-amber-400 rounded-2xl bg-amber-50 hover:bg-amber-100 transition-colors cursor-pointer flex flex-col items-center justify-center min-h-[220px] p-4"
      style={{ borderWidth: 3 }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      {image ? (
        <div className="relative w-full flex flex-col items-center gap-2">
          <img src={image} alt="업로드된 문제" className="max-h-64 rounded-xl object-contain shadow" />
          <span className="text-xs text-gray-500">클릭하여 다시 업로드</span>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 text-amber-600">
          <span className="text-5xl">📷</span>
          <p className="font-bold text-lg">문제 사진을 업로드하세요</p>
          <p className="text-sm text-gray-500">클릭하거나 사진을 드래그해 주세요</p>
        </div>
      )}
    </div>
  );
}
