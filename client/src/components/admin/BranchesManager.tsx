'use client';

import React, { useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import type { BranchItem } from '@dance-academy/shared';
import { api } from '@/lib/api';

interface BranchesManagerProps {
  token: string;
  branches: BranchItem[];
  onRefresh: () => Promise<void>;
}

const EMPTY_BRANCH = {
  name: '',
  address: '',
  phone: '',
  mapLat: 12.9716,
  mapLng: 77.5946,
  imageUrl: '',
  videoUrl: '',
  timings: '',
  isMain: false,
};

export function BranchesManager({ token, branches, onRefresh }: BranchesManagerProps) {
  const [form, setForm] = useState(EMPTY_BRANCH);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: Omit<BranchItem, '_id'> = {
        name: form.name,
        address: form.address,
        phone: form.phone,
        mapLat: Number(form.mapLat),
        mapLng: Number(form.mapLng),
        images: [form.imageUrl],
        videoUrl: form.videoUrl || '',
        timings: form.timings,
        isMain: form.isMain,
      };
      if (editingId) {
        await api.updateBranch(token, editingId, payload);
      } else {
        await api.createBranch(token, payload);
      }
      setForm(EMPTY_BRANCH);
      setEditingId(null);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this branch?')) return;
    await api.deleteBranch(token, id);
    await onRefresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 space-y-3 rounded-xl border border-white/10 bg-stage-card p-5"
      >
        <h3 className="font-display text-lg text-stage-gold">
          {editingId ? 'Edit Branch' : 'Add Studio Branch'}
        </h3>

        <input
          required
          placeholder="Branch Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
        <textarea
          required
          rows={2}
          placeholder="Full Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Timings (e.g. Mon - Sun: 6:30 AM - 9:30 PM)"
          value={form.timings}
          onChange={(e) => setForm({ ...form, timings: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            required
            type="number"
            step="any"
            placeholder="Latitude"
            value={form.mapLat}
            onChange={(e) => setForm({ ...form, mapLat: Number(e.target.value) })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
          <input
            required
            type="number"
            step="any"
            placeholder="Longitude"
            value={form.mapLng}
            onChange={(e) => setForm({ ...form, mapLng: Number(e.target.value) })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <input
          required
          placeholder="Studio Image URL"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
        <input
          placeholder="Optional Studio Video URL"
          value={form.videoUrl}
          onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />

        <button
          disabled={saving}
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stage-gold text-stage-bg text-sm font-semibold hover:bg-stage-gold-light"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Saving...' : editingId ? 'Update Branch' : 'Add Branch'}
        </button>
      </form>

      <div className="lg:col-span-3 space-y-3">
        {branches.map((b) => (
          <div
            key={b._id}
            className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-stage-card p-4"
          >
            <div>
              <h4 className="font-semibold text-stage-ivory">{b.name}</h4>
              <p className="text-xs text-stage-muted mt-1">{b.address}</p>
              <p className="text-xs text-stage-gold mt-1">
                {b.phone} • {b.timings}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  setEditingId(b._id || null);
                  setForm({
                    name: b.name,
                    address: b.address,
                    phone: b.phone,
                    mapLat: b.mapLat,
                    mapLng: b.mapLng,
                    imageUrl: b.images[0] || '',
                    videoUrl: b.videoUrl || '',
                    timings: b.timings,
                    isMain: Boolean(b.isMain),
                  });
                }}
                className="p-2 rounded-lg bg-white/5 text-stage-ivory hover:bg-white/10"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => b._id && handleDelete(b._id)}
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
