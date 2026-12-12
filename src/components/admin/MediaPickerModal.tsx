'use client';

import { useState } from 'react';
import { X, Upload, Search, Check, Loader2 } from 'lucide-react';
import type { MediaAsset } from '@/lib/cms/types';
import { getPublicMediaUrl } from '@/lib/supabase/public-media';

export function MediaPickerModal({
  open,
  mediaList,
  currentMediaId,
  onClose,
  onSelect,
  onUploaded,
}: {
  open: boolean;
  mediaList: MediaAsset[];
  currentMediaId?: string;
  onClose: () => void;
  onSelect: (mediaId: string) => void;
  onUploaded: (newAssets: MediaAsset[]) => void;
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'original' | 'placeholder' | 'ai_generated'>('all');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  if (!open) return null;

  const filtered = mediaList.filter((m) => {
    if (filter !== 'all' && m.sourceStatus !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      m.title.toLowerCase().includes(q) ||
      m.fileName.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q)
    );
  });

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError(null);
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append('files', f));
      const res = await fetch('/api/media/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || 'Upload failed');
        setUploading(false);
        return;
      }
      onUploaded(data.uploaded);
      if (data.uploaded[0]) {
        onSelect(data.uploaded[0].id);
      }
    } catch {
      setUploadError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#222222]/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-sm border border-[#494331]/25 bg-[#DCE0D9] text-[#222222] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#494331]/15 px-6 py-4 bg-[#EAECE7]">
          <div>
            <h3 className="font-display text-2xl text-[#494331]">Choose or Upload Photo</h3>
            <p className="text-xs text-[#878472]">
              Upload a real photograph from your device or choose one from your Media Library.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 flex items-center justify-center rounded-full border border-[#494331]/25 hover:bg-[#494331]/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 border-b border-[#494331]/15 flex flex-wrap items-center justify-between gap-3 bg-[#DCE0D9]">
          <label className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider cursor-pointer hover:bg-[#222222] transition">
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            <span>{uploading ? 'Uploading & Optimising...' : 'Upload New Photo'}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="hidden"
              onChange={(e) => handleUpload(e.target.files)}
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-[#878472] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search photos..."
                className="rounded-full border border-[#494331]/25 bg-[#EAECE7] pl-8 pr-3 py-1.5 text-xs focus:outline-none"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
              className="rounded-full border border-[#494331]/25 bg-[#EAECE7] px-3 py-1.5 text-xs"
            >
              <option value="all">All Photos</option>
              <option value="original">Original Photos</option>
              <option value="placeholder">Placeholders</option>
              <option value="ai_generated">AI Generated</option>
            </select>
          </div>
        </div>

        {uploadError && (
          <div className="mx-6 mt-3 rounded-sm bg-red-50 border border-red-300 px-3 py-2 text-xs text-red-900">
            {uploadError}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map((m) => {
            const selected = m.id === currentMediaId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelect(m.id)}
                className={`group text-left rounded-sm border overflow-hidden transition ${
                  selected
                    ? 'border-[#494331] ring-2 ring-[#494331]'
                    : 'border-[#494331]/15 hover:border-[#494331]/60'
                }`}
              >
                <div className="relative aspect-[4/3] bg-[#222222] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={getPublicMediaUrl(m.url)} alt={m.altText} className="h-full w-full object-cover" />
                  {selected && (
                    <span className="absolute top-2 right-2 h-6 w-6 rounded-full bg-[#494331] text-[#DCE0D9] flex items-center justify-center">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <span className="absolute bottom-1.5 left-1.5 rounded bg-[#222222]/80 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#DCE0D9]">
                    {m.sourceStatus === 'original' ? 'Original' : m.sourceStatus === 'ai_generated' ? 'AI' : 'Placeholder'}
                  </span>
                </div>
                <div className="p-2.5 bg-[#EAECE7]">
                  <p className="text-xs font-medium text-[#222222] truncate">{m.title}</p>
                  <p className="text-[10px] text-[#878472] truncate">{m.category}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
