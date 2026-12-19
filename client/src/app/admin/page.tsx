'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  LogOut,
  ExternalLink,
  Mail,
  Music2,
  Image as ImageIcon,
  MapPin,
  User,
  Settings,
} from 'lucide-react';
import type {
  BranchItem,
  ClassTypeItem,
  EnquiryItem,
  GalleryItem,
  SiteSettingsData,
  TeacherProfile,
} from '@dance-academy/shared';
import { api } from '@/lib/api';
import { EnquiriesManager } from '@/components/admin/EnquiriesManager';
import { ClassesManager } from '@/components/admin/ClassesManager';
import { GalleryManager } from '@/components/admin/GalleryManager';
import { BranchesManager } from '@/components/admin/BranchesManager';
import { TeacherManager } from '@/components/admin/TeacherManager';
import { SettingsManager } from '@/components/admin/SettingsManager';

type TabKey = 'enquiries' | 'classes' | 'gallery' | 'branches' | 'teacher' | 'settings';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [tab, setTab] = useState<TabKey>('enquiries');
  const [loading, setLoading] = useState(true);

  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [classes, setClasses] = useState<ClassTypeItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [branches, setBranches] = useState<BranchItem[]>([]);
  const [teacher, setTeacher] = useState<TeacherProfile | null>(null);
  const [settings, setSettings] = useState<SiteSettingsData | null>(null);

  const loadAll = useCallback(
    async (authToken: string) => {
      try {
        const [enq, cls, gal, br, tch, set] = await Promise.all([
          api.getEnquiries(authToken),
          api.getClasses(),
          api.getGallery(),
          api.getBranches(),
          api.getTeacher(),
          api.getSettings(),
        ]);
        setEnquiries(enq);
        setClasses(cls);
        setGallery(gal);
        setBranches(br);
        setTeacher(tch);
        setSettings(set);
      } catch {
        localStorage.removeItem('academy_admin_token');
        router.replace('/admin/login');
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  useEffect(() => {
    const saved = localStorage.getItem('academy_admin_token');
    if (!saved) {
      router.replace('/admin/login');
      return;
    }
    setToken(saved);
    loadAll(saved);
  }, [router, loadAll]);

  function handleLogout() {
    localStorage.removeItem('academy_admin_token');
    router.push('/admin/login');
  }

  if (loading || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stage-bg text-stage-gold">
        Loading Studio Dashboard...
      </div>
    );
  }

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;

  const tabs: { key: TabKey; label: string; icon: React.ReactNode; badge?: number }[] = [
    { key: 'enquiries', label: 'Enquiries', icon: <Mail className="w-4 h-4" />, badge: newEnquiriesCount },
    { key: 'classes', label: 'Classes', icon: <Music2 className="w-4 h-4" /> },
    { key: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" /> },
    { key: 'branches', label: 'Branches', icon: <MapPin className="w-4 h-4" /> },
    { key: 'teacher', label: 'Teacher', icon: <User className="w-4 h-4" /> },
    { key: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-stage-bg text-stage-ivory">
      <header className="border-b border-white/10 bg-stage-surface/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-xl font-bold text-stage-gold">
              {settings?.academyName || 'Dance Academy'} — Admin
            </h1>
            <p className="text-xs text-stage-muted">Manage classes, media, branches, and student enquiries</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 text-xs text-stage-ivory hover:border-stage-gold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Live Site
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-xs hover:bg-rose-500/25"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-xl border border-white/10 bg-stage-card p-4">
            <div className="text-xs text-stage-muted">New Enquiries</div>
            <div className="font-display text-2xl text-stage-magenta mt-1">{newEnquiriesCount}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-stage-card p-4">
            <div className="text-xs text-stage-muted">Dance Styles</div>
            <div className="font-display text-2xl text-stage-gold mt-1">{classes.length}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-stage-card p-4">
            <div className="text-xs text-stage-muted">Gallery Media</div>
            <div className="font-display text-2xl text-stage-ivory mt-1">{gallery.length}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-stage-card p-4">
            <div className="text-xs text-stage-muted">Studio Branches</div>
            <div className="font-display text-2xl text-stage-ivory mt-1">{branches.length}</div>
          </div>
        </div>

        <nav className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                tab === t.key
                  ? 'bg-stage-gold text-stage-bg'
                  : 'bg-stage-card text-stage-muted hover:text-stage-ivory border border-white/10'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
              {typeof t.badge === 'number' && t.badge > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-stage-magenta text-white text-[10px]">
                  {t.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {tab === 'enquiries' && (
          <EnquiriesManager token={token} enquiries={enquiries} onRefresh={() => loadAll(token)} />
        )}
        {tab === 'classes' && (
          <ClassesManager token={token} classes={classes} onRefresh={() => loadAll(token)} />
        )}
        {tab === 'gallery' && (
          <GalleryManager token={token} items={gallery} onRefresh={() => loadAll(token)} />
        )}
        {tab === 'branches' && (
          <BranchesManager token={token} branches={branches} onRefresh={() => loadAll(token)} />
        )}
        {tab === 'teacher' && (
          <TeacherManager token={token} teacher={teacher} onRefresh={() => loadAll(token)} />
        )}
        {tab === 'settings' && (
          <SettingsManager token={token} settings={settings} onRefresh={() => loadAll(token)} />
        )}
      </main>
    </div>
  );
}
