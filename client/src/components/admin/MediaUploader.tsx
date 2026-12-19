'use client';

import React, { useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

interface MediaUploaderProps {
  token: string;
  accept?: string;
  label?: string;
  onUploaded: (url: string, type: string) => void;
}

export function MediaUploader({
  token,
  accept = 'image/*,video/*',
  label = 'Upload to Cloudinary',
  onUploaded,
}: MediaUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const result = await api.uploadMedia(token, file);
      onUploaded(result.url, result.type);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-1">
      <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-stage-gold/15 border border-stage-gold/40 text-stage-gold hover:bg-stage-gold/25 text-xs font-medium cursor-pointer transition">
        {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
        <span>{uploading ? 'Uploading...' : label}</span>
        <input type="file" accept={accept} onChange={handleFileChange} className="hidden" />
      </label>
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}
