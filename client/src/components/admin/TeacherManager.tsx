'use client';

import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import type { TeacherProfile } from '@dance-academy/shared';
import { api } from '@/lib/api';
import { MediaUploader } from './MediaUploader';

interface TeacherManagerProps {
  token: string;
  teacher: TeacherProfile | null;
  onRefresh: () => Promise<void>;
}

export function TeacherManager({ token, teacher, onRefresh }: TeacherManagerProps) {
  const [form, setForm] = useState<TeacherProfile>({
    name: '',
    title: '',
    bio: '',
    image: '',
    experienceYears: 10,
    quote: '',
    achievements: [],
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (teacher) setForm(teacher);
  }, [teacher]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      await api.updateTeacher(token, form);
      setSavedMsg('Teacher profile saved!');
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-4 rounded-xl border border-white/10 bg-stage-card p-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-stage-gold">Teacher / Founder Profile</h3>
        {savedMsg && <span className="text-xs text-emerald-400">{savedMsg}</span>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-stage-muted mb-1">Teacher Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-stage-muted mb-1">Role / Title</label>
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2 space-y-2">
          <label className="block text-xs text-stage-muted">Portrait Photo URL</label>
          <input
            required
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
          <MediaUploader
            token={token}
            accept="image/*"
            label="Upload Teacher Photo"
            onUploaded={(url) => setForm((f) => ({ ...f, image: url }))}
          />
        </div>
        <div>
          <label className="block text-xs text-stage-muted mb-1">Years Experience</label>
          <input
            required
            type="number"
            value={form.experienceYears}
            onChange={(e) => setForm({ ...form, experienceYears: Number(e.target.value) })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-stage-muted mb-1">Signature Quote</label>
        <input
          required
          value={form.quote}
          onChange={(e) => setForm({ ...form, quote: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs text-stage-muted mb-1">Biography</label>
        <textarea
          required
          rows={4}
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
      </div>

      <button
        disabled={saving}
        type="submit"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-stage-gold text-stage-bg text-sm font-semibold hover:bg-stage-gold-light"
      >
        <Save className="w-4 h-4" />
        {saving ? 'Saving...' : 'Save Teacher Profile'}
      </button>
    </form>
  );
}
