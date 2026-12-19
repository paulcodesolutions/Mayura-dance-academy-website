'use client';

import React, { useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import type { ClassCategory, ClassTypeItem } from '@dance-academy/shared';
import { api } from '@/lib/api';
import { MediaUploader } from './MediaUploader';

interface ClassesManagerProps {
  token: string;
  classes: ClassTypeItem[];
  onRefresh: () => Promise<void>;
}

const ALL_CATEGORIES: ClassCategory[] = ['Kids', 'Adults', 'Beginner', 'Advanced'];

const EMPTY_FORM: Omit<ClassTypeItem, '_id'> = {
  title: '',
  slug: '',
  description: '',
  image: '',
  videoUrl: '',
  ageGroup: '',
  schedule: '',
  fee: '',
  category: ['Beginner'],
  featured: false,
  order: 0,
};

export function ClassesManager({ token, classes, onRefresh }: ClassesManagerProps) {
  const [form, setForm] = useState<Omit<ClassTypeItem, '_id'>>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  function toggleCategory(cat: ClassCategory) {
    setForm((prev) => {
      const exists = prev.category.includes(cat);
      const next = exists ? prev.category.filter((c) => c !== cat) : [...prev.category, cat];
      return { ...prev, category: next.length ? next : ['Beginner'] };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      if (editingId) {
        await api.updateClass(token, editingId, form);
        setMessage('Class updated!');
      } else {
        await api.createClass(token, form);
        setMessage('Class created!');
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this class?')) return;
    await api.deleteClass(token, id);
    await onRefresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 space-y-4 rounded-xl border border-white/10 bg-stage-card p-5"
      >
        <h3 className="font-display text-lg text-stage-gold">
          {editingId ? 'Edit Dance Class' : 'Add New Dance Class'}
        </h3>
        {message && <p className="text-xs text-stage-gold-light">{message}</p>}

        <input
          required
          placeholder="Class Title (e.g., Kathak Classical)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
        <textarea
          required
          rows={3}
          placeholder="Short description..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
        <div className="space-y-2">
          <input
            required
            placeholder="Cover Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
          <MediaUploader
            token={token}
            accept="image/*"
            label="Upload Cover Image"
            onUploaded={(url) => setForm((f) => ({ ...f, image: url }))}
          />
        </div>
        <div className="space-y-2">
          <input
            placeholder="Preview Video URL (optional MP4)"
            value={form.videoUrl || ''}
            onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
          <MediaUploader
            token={token}
            accept="video/*"
            label="Upload Preview Video"
            onUploaded={(url) => setForm((f) => ({ ...f, videoUrl: url }))}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input
            required
            placeholder="Age Group (e.g. 6-40 yrs)"
            value={form.ageGroup}
            onChange={(e) => setForm({ ...form, ageGroup: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
          <input
            placeholder="Fee (e.g. ₹2,500/mo)"
            value={form.fee || ''}
            onChange={(e) => setForm({ ...form, fee: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <input
          required
          placeholder="Schedule (e.g. Tue, Thu • 6:00 PM)"
          value={form.schedule}
          onChange={(e) => setForm({ ...form, schedule: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />

        <div>
          <span className="block text-xs text-stage-muted mb-2">Categories</span>
          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                  form.category.includes(cat)
                    ? 'bg-stage-gold text-stage-bg'
                    : 'bg-stage-bg text-stage-muted border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            disabled={saving}
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stage-gold text-stage-bg text-sm font-semibold hover:bg-stage-gold-light disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            {saving ? 'Saving...' : editingId ? 'Update Class' : 'Add Class'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
              }}
              className="px-3 py-2 rounded-lg border border-white/15 text-xs text-stage-muted hover:text-stage-ivory"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="lg:col-span-3 space-y-3">
        {classes.map((cls) => (
          <div
            key={cls._id}
            className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-stage-card p-4"
          >
            <div>
              <h4 className="font-semibold text-stage-ivory">{cls.title}</h4>
              <p className="text-xs text-stage-muted mt-1">{cls.schedule} • {cls.ageGroup}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {cls.category.map((c) => (
                  <span key={c} className="px-2 py-0.5 rounded bg-white/5 text-[11px] text-stage-gold">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  setEditingId(cls._id || null);
                  setForm({
                    title: cls.title,
                    slug: cls.slug,
                    description: cls.description,
                    image: cls.image,
                    videoUrl: cls.videoUrl || '',
                    ageGroup: cls.ageGroup,
                    schedule: cls.schedule,
                    fee: cls.fee || '',
                    category: cls.category,
                    featured: cls.featured,
                    order: cls.order || 0,
                  });
                }}
                className="p-2 rounded-lg bg-white/5 text-stage-ivory hover:bg-white/10"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => cls._id && handleDelete(cls._id)}
                className="p-2 rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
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
