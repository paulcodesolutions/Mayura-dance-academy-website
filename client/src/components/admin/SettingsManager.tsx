'use client';

import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import type { SiteSettingsData } from '@dance-academy/shared';
import { api } from '@/lib/api';

interface SettingsManagerProps {
  token: string;
  settings: SiteSettingsData | null;
  onRefresh: () => Promise<void>;
}

export function SettingsManager({ token, settings, onRefresh }: SettingsManagerProps) {
  const [form, setForm] = useState<SiteSettingsData | null>(settings);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (settings) setForm(settings);
  }, [settings]);

  if (!form) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setSavedMsg('');
    try {
      await api.updateSettings(token, form);
      setSavedMsg('Site settings updated!');
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl space-y-5 rounded-xl border border-white/10 bg-stage-card p-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-stage-gold">Academy & Site Settings</h3>
        {savedMsg && <span className="text-xs text-emerald-400">{savedMsg}</span>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-stage-muted mb-1">Academy Name</label>
          <input
            required
            value={form.academyName}
            onChange={(e) => setForm({ ...form, academyName: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-stage-muted mb-1">Tagline</label>
          <input
            required
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-stage-muted mb-1">Phone</label>
          <input
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-stage-muted mb-1">WhatsApp Number</label>
          <input
            required
            value={form.whatsappNumber}
            onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-stage-muted mb-1">Contact Email</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-stage-muted mb-1">Instagram URL</label>
          <input
            value={form.socialLinks?.instagram || ''}
            onChange={(e) =>
              setForm({
                ...form,
                socialLinks: { ...form.socialLinks, instagram: e.target.value },
              })
            }
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-stage-muted mb-1">YouTube URL</label>
          <input
            value={form.socialLinks?.youtube || ''}
            onChange={(e) =>
              setForm({
                ...form,
                socialLinks: { ...form.socialLinks, youtube: e.target.value },
              })
            }
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-stage-muted mb-1">Facebook URL</label>
          <input
            value={form.socialLinks?.facebook || ''}
            onChange={(e) =>
              setForm({
                ...form,
                socialLinks: { ...form.socialLinks, facebook: e.target.value },
              })
            }
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-stage-muted mb-1">Academy Story</label>
        <textarea
          required
          rows={3}
          value={form.story}
          onChange={(e) => setForm({ ...form, story: e.target.value })}
          className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-stage-muted mb-1">Mission</label>
          <textarea
            required
            rows={2}
            value={form.mission}
            onChange={(e) => setForm({ ...form, mission: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-stage-muted mb-1">Vision</label>
          <textarea
            required
            rows={2}
            value={form.vision}
            onChange={(e) => setForm({ ...form, vision: e.target.value })}
            className="w-full rounded-lg bg-stage-bg border border-white/15 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <button
        disabled={saving}
        type="submit"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-stage-gold text-stage-bg text-sm font-semibold hover:bg-stage-gold-light"
      >
        <Save className="w-4 h-4" />
        {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </form>
  );
}
