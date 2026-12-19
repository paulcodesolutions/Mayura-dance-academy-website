'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { GalleryItem } from '@dance-academy/shared';
import { api } from '@/lib/api';
import { MediaUploader } from './MediaUploader';

interface GalleryManagerProps {
  token: string;
  items: GalleryItem[];
  onRefresh: () => Promise<void>;
}

export function GalleryManager({ token, items, onRefresh }: GalleryManagerProps) {
  const [type, setType] = useState<'image' | 'video'>('image');
  const [url, setUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [category, setCategory] = useState('Stage Shows');
  const [caption, setCaption] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.createGalleryItem(token, { type, url, thumbnailUrl, category, caption });
      setUrl('');
      setThumbnailUrl('');
      setCaption('');
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Remove this item from the gallery?')) return;
    await api.deleteGalleryItem(token, id);
    await onRefresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 space-y-4 rounded-xl border border-white/10 bg-stage-card p-5"
      >
        <h3 className="font-display text-lg text-stage-gold">Add Gallery Media</h3>

        <div className="flex gap-2">
          {(['image', 'video'] as const).map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize ${
                type === t
                  ? 'bg-stage-gold text-stage-bg'
                  : 'bg-stage-bg text-stage-muted border border-white/10'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <input
            required
            placeholder="Media URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
          <MediaUploader
            token={token}
            accept={type === 'video' ? 'video/*' : 'image/*'}
            label={`Upload ${type}`}
            onUploaded={(uploadedUrl) => setUrl(uploadedUrl)}
          />
        </div>

        {type === 'video' && (
          <input
            placeholder="Optional Thumbnail URL"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        )}

        <input
          required
          placeholder="Category (e.g. Classical, Stage Shows, Rehearsals)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />

        <button
          disabled={saving}
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stage-gold text-stage-bg text-sm font-semibold hover:bg-stage-gold-light"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Adding...' : 'Add to Gallery'}
        </button>
      </form>

      <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item._id}
            className="rounded-xl border border-white/10 bg-stage-card overflow-hidden flex flex-col"
          >
            <div className="aspect-video bg-black relative">
              {item.type === 'video' ? (
                <video src={item.url} poster={item.thumbnailUrl} className="w-full h-full object-cover" muted />
              ) : (
                <img src={item.url} alt={item.caption} className="w-full h-full object-cover" />
              )}
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] uppercase text-stage-gold">
                {item.type} • {item.category}
              </span>
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <p className="text-xs text-stage-ivory line-clamp-2">{item.caption}</p>
              <button
                onClick={() => item._id && handleDelete(item._id)}
                className="p-1.5 rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
