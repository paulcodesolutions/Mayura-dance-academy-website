'use client';

import React, { useState } from 'react';
import { CheckCircle2, Download, Trash2, Archive } from 'lucide-react';
import type { EnquiryItem, EnquiryStatus } from '@dance-academy/shared';
import { api } from '@/lib/api';
import { formatCsvCell } from '@/lib/utils';

interface EnquiriesManagerProps {
  token: string;
  enquiries: EnquiryItem[];
  onRefresh: () => Promise<void>;
}

export function EnquiriesManager({ token, enquiries, onRefresh }: EnquiriesManagerProps) {
  const [filter, setFilter] = useState<'all' | EnquiryStatus>('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  const visible = enquiries.filter((e) => (filter === 'all' ? true : e.status === filter));

  async function handleStatus(id: string, status: EnquiryStatus) {
    setBusyId(id);
    try {
      await api.updateEnquiryStatus(token, id, status);
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this enquiry permanently?')) return;
    setBusyId(id);
    try {
      await api.deleteEnquiry(token, id);
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  }

  function handleExportCsv() {
    const headers = ['Name', 'Phone', 'Email', 'Class Interest', 'Branch', 'Message', 'Status', 'Created At'];
    const rows = visible.map((e) =>
      [
        formatCsvCell(e.name),
        formatCsvCell(e.phone),
        formatCsvCell(e.email),
        formatCsvCell(e.classInterest),
        formatCsvCell(e.branch),
        formatCsvCell(e.message),
        formatCsvCell(e.status),
        formatCsvCell(e.createdAt ? new Date(e.createdAt).toISOString() : ''),
      ].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['all', 'new', 'contacted', 'archived'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
                filter === status
                  ? 'bg-stage-gold text-stage-bg'
                  : 'bg-stage-card text-stage-muted hover:text-stage-ivory border border-white/10'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stage-gold text-stage-bg text-xs font-semibold hover:bg-stage-gold-light transition"
        >
          <Download className="w-4 h-4" />
          Export CSV ({visible.length})
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-stage-card">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase text-stage-muted">
            <tr>
              <th className="px-4 py-3">Student / Parent</th>
              <th className="px-4 py-3">Class & Branch</th>
              <th className="px-4 py-3">Message</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-stage-muted">
                  No enquiries found in this view.
                </td>
              </tr>
            ) : (
              visible.map((item) => (
                <tr key={item._id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-stage-ivory">{item.name}</div>
                    <div className="text-xs text-stage-muted">{item.phone}</div>
                    <div className="text-xs text-stage-muted">{item.email}</div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="text-stage-gold font-medium">{item.classInterest}</div>
                    <div className="text-xs text-stage-muted">{item.branch}</div>
                  </td>
                  <td className="px-4 py-3 align-top max-w-xs text-xs text-stage-ivory/90">
                    {item.message}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                        item.status === 'new'
                          ? 'bg-stage-magenta/20 text-pink-300 border border-stage-magenta/40'
                          : item.status === 'contacted'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-white/10 text-stage-muted'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top text-right">
                    <div className="inline-flex items-center gap-2">
                      {item.status !== 'contacted' && (
                        <button
                          disabled={busyId === item._id}
                          onClick={() => item._id && handleStatus(item._id, 'contacted')}
                          title="Mark as Contacted"
                          className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 disabled:opacity-50"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                      {item.status !== 'archived' && (
                        <button
                          disabled={busyId === item._id}
                          onClick={() => item._id && handleStatus(item._id, 'archived')}
                          title="Archive"
                          className="p-1.5 rounded-lg bg-white/5 text-stage-muted hover:text-stage-ivory disabled:opacity-50"
                        >
                          <Archive className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        disabled={busyId === item._id}
                        onClick={() => item._id && handleDelete(item._id)}
                        title="Delete"
                        className="p-1.5 rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
