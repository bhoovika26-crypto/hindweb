'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FileEdit,
  Home,
  Package,
  Images,
  Film,
  BookOpen,
  HelpCircle,
  MessageSquareQuote,
  Inbox,
  Search as SearchIcon,
  Building2,
  Palette,
  UserCog,
  ExternalLink,
  LogOut,
  Upload,
  Eye,
  EyeOff,
  Check,
  Trash2,
  Download,
  Monitor,
  Smartphone,
  RotateCcw,
  Plus,
  ArrowUp,
  ArrowDown,
  Phone,
  MessageCircle,
  Menu,
  X,
} from 'lucide-react';
import type {
  BlogArticle,
  CmsStore,
  EnquiryStatus,
  FaqItem,
  MediaAsset,
  PageSection,
  ProductItem,
  TestimonialItem,
} from '@/lib/cms/types';
import type { MediaUsageItem } from '@/lib/cms/store';
import { getSectionPhotoIds } from '@/lib/cms/section-photos';
import { getPublicMediaUrl } from '@/lib/supabase/public-media';
import { MediaPickerModal } from './MediaPickerModal';
import { TiptapEditor } from './TiptapEditor';

type AdminTab =
  | 'dashboard'
  | 'pages'
  | 'homepage'
  | 'products'
  | 'media'
  | 'animations'
  | 'blog'
  | 'faqs'
  | 'reviews'
  | 'enquiries'
  | 'seo'
  | 'business'
  | 'appearance'
  | 'account';

const SIDEBAR_ITEMS: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pages', label: 'Website Pages', icon: FileEdit },
  { id: 'homepage', label: 'Homepage', icon: Home },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'media', label: 'Photo Gallery & Media', icon: Images },
  { id: 'animations', label: 'Animations & Hero Media', icon: Film },
  { id: 'blog', label: 'Blog Articles', icon: BookOpen },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'reviews', label: 'Customer Reviews', icon: MessageSquareQuote },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'seo', label: 'SEO Settings', icon: SearchIcon },
  { id: 'business', label: 'Business Details', icon: Building2 },
  { id: 'appearance', label: 'Website Appearance', icon: Palette },
  { id: 'account', label: 'Account Settings', icon: UserCog },
];

export function AdminDashboardClient({
  initialStore,
  initialUsage,
  adminUser,
}: {
  initialStore: CmsStore;
  initialUsage: Record<string, MediaUsageItem[]>;
  adminUser: { email: string; fullName: string; role: string };
}) {
  const router = useRouter();
  const [store, setStore] = useState<CmsStore>(initialStore);
  const [usage, setUsage] = useState<Record<string, MediaUsageItem[]>>(initialUsage);
  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const draggedPhoto = useRef<{ itemId: string; photoId: string; x: number; y: number } | null>(null);
  const [draggingPhotoId, setDraggingPhotoId] = useState<string | null>(null);

  // Media Picker Modal state
  const [pickerState, setPickerState] = useState<{
    open: boolean;
    currentId?: string;
    onSelect: (id: string) => void;
  }>({ open: false, onSelect: () => {} });

  // Visual Page Editor state
  const [selectedPageId, setSelectedPageId] = useState('home');
  const [selectedSectionId, setSelectedSectionId] = useState('home-hero');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  // Product Editor state
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);

  // Media Library state
  const [mediaFilter, setMediaFilter] = useState<'all' | 'original' | 'ai_generated' | 'placeholder' | 'used' | 'unused'>('all');
  const [mediaView, setMediaView] = useState<'grid' | 'list'>('grid');
  const [mediaSearch, setMediaSearch] = useState('');
  const [selectedMediaId, setSelectedMediaId] = useState<string>(initialStore.media[0]?.id || '');
  const [replaceTargetId, setReplaceTargetId] = useState<string>('');

  // Blog Editor state
  const [editingArticle, setEditingArticle] = useState<BlogArticle | null>(initialStore.articles[0] || null);

  // Enquiries state
  const [enquiryFilter, setEnquiryFilter] = useState<string>('all');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string>(initialStore.enquiries[0]?.id || '');

  // Account password state
  const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '' });

  const showToast = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const refreshFromServer = async () => {
    const res = await fetch('/api/cms');
    if (res.ok) {
      const data = await res.json();
      setStore(data.store);
      setUsage(data.mediaUsage);
    }
  };

  const cmsAction = async (payload: Record<string, unknown>, successMessage: string) => {
    setSaving(true);
    try {
      const res = await fetch('/api/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'Could not save changes');
        return false;
      }
      await refreshFromServer();
      showToast('ok', successMessage);
      return true;
    } catch {
      showToast('err', 'Network error while saving');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const getMediaUrlById = (id?: string) =>
    getPublicMediaUrl(store.media.find((m) => m.id === id)?.url || '/media/hero/hero-main.webp');

  const openPhotoPicker = (currentId: string | undefined, onSelect: (id: string) => void) => {
    setPickerState({ open: true, currentId, onSelect });
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    router.push('/admin/login/');
    router.refresh();
  };

  // Counts for Overview
  const newEnquiriesCount = store.enquiries.filter((e) => e.status === 'New').length;
  const pendingEnquiriesCount = store.enquiries.filter(
    (e) => e.status === 'New' || e.status === 'Contacted' || e.status === 'Quotation Sent'
  ).length;
  const publishedArticlesCount = store.articles.filter((a) => a.status === 'published').length;
  const originalPhotosCount = store.media.filter((m) => m.sourceStatus === 'original').length;

  // Current section for Visual Editor
  const pageSections = store.sections
    .filter((s) => s.pageId === selectedPageId)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const activeSection: PageSection | undefined =
    pageSections.find((s) => s.id === selectedSectionId) || pageSections[0];

  const updateLocalSection = (next: PageSection) => {
    setStore((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === next.id ? next : s)),
    }));
  };

  // Bulk Media Upload
  const handleMediaUpload = async (files: FileList | null, replaceMediaId?: string) => {
    if (!files || files.length === 0) return;
    setSaving(true);
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append('files', f));
      if (replaceMediaId) fd.append('replaceMediaId', replaceMediaId);
      const res = await fetch('/api/media/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'Upload failed');
        return;
      }
      await refreshFromServer();
      showToast('ok', replaceMediaId ? 'Photo replaced and optimised' : `Uploaded ${data.uploaded.length} photo(s)`);
    } catch {
      showToast('err', 'Upload failed');
    } finally {
      setSaving(false);
    }
  };

  const filteredMedia = store.media.filter((m) => {
    const u = usage[m.id] || [];
    if (mediaFilter === 'original' && m.sourceStatus !== 'original') return false;
    if (mediaFilter === 'ai_generated' && m.sourceStatus !== 'ai_generated') return false;
    if (mediaFilter === 'placeholder' && m.sourceStatus !== 'placeholder') return false;
    if (mediaFilter === 'used' && u.length === 0) return false;
    if (mediaFilter === 'unused' && u.length > 0) return false;
    if (mediaSearch.trim()) {
      const q = mediaSearch.toLowerCase();
      return (
        m.title.toLowerCase().includes(q) ||
        m.fileName.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const selectedMedia = store.media.find((m) => m.id === selectedMediaId) || store.media[0];

  // Enquiries helpers
  const filteredEnquiries = store.enquiries.filter((e) => {
    if (enquiryFilter !== 'all' && e.status !== enquiryFilter) return false;
    if (enquirySearch.trim()) {
      const q = enquirySearch.toLowerCase();
      return (
        e.fullName.toLowerCase().includes(q) ||
        e.mobile.toLowerCase().includes(q) ||
        e.productCategory.toLowerCase().includes(q) ||
        e.deliveryLocation.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeEnquiry =
    filteredEnquiries.find((e) => e.id === selectedEnquiryId) || filteredEnquiries[0];

  const exportEnquiriesCsv = () => {
    const headers = ['Date', 'Name', 'Mobile', 'Email', 'Category', 'Product', 'Quantity', 'Location', 'Status', 'Message', 'Notes'];
    const rows = store.enquiries.map((e) =>
      [e.createdAt, e.fullName, e.mobile, e.email, e.productCategory, e.specificProduct, e.quantity, e.deliveryLocation, e.status, e.message, e.internalNotes]
        .map((v) => `"${String(v || '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hindustan-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#DCE0D9] text-[#222222] flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between bg-[#222222] text-[#DCE0D9] px-4 py-3.5">
        <div>
          <p className="font-display text-lg">Hindustan CMS</p>
          <p className="text-[10px] uppercase tracking-widest text-[#878472]">{adminUser.email}</p>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          className="p-2 rounded border border-[#DCE0D9]/25"
        >
          {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          mobileNavOpen ? 'block' : 'hidden'
        } lg:block w-full lg:w-64 shrink-0 bg-[#222222] text-[#DCE0D9] flex flex-col justify-between border-r border-[#494331]/40`}
      >
        <div className="p-5">
          <div className="hidden lg:flex items-center gap-3 pb-5 mb-5 border-b border-[#DCE0D9]/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/monogram-light.png"
              alt=""
              className="h-10 w-auto object-contain shrink-0"
            />
            <div>
              <p className="font-display text-xl text-[#DCE0D9] leading-none">Hindustan</p>
              <p className="text-[9px] uppercase tracking-[0.18em] text-[#878472] mt-1">
                Website &amp; Photo Manager
              </p>
            </div>
          </div>

          <nav className="space-y-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'homepage') {
                      setTab('pages');
                      setSelectedPageId('home');
                      setSelectedSectionId('home-hero');
                    } else {
                      setTab(item.id);
                    }
                    setMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-sm px-3 py-2.5 text-xs font-medium transition text-left ${
                    active
                      ? 'bg-[#494331] text-[#DCE0D9]'
                      : 'text-[#C1BCAC] hover:bg-[#DCE0D9]/10 hover:text-[#DCE0D9]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.id === 'enquiries' && newEnquiriesCount > 0 && (
                    <span className="ml-auto rounded-full bg-[#DCE0D9] text-[#222222] px-2 py-0.5 text-[10px] font-bold">
                      {newEnquiriesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-[#DCE0D9]/15 space-y-2">
          <a
            href="/timber-suppliers-mysuru/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 rounded-full border border-[#DCE0D9]/30 py-2 text-xs font-semibold uppercase tracking-wider text-[#DCE0D9] hover:bg-[#DCE0D9]/10"
          >
            <ExternalLink className="h-3.5 w-3.5" /> View Website
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-full py-2 text-xs text-[#C1BCAC] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 overflow-y-auto">
        {toast && (
          <div
            className={`fixed top-5 right-5 z-50 rounded-sm px-5 py-3 text-xs font-semibold shadow-lg border ${
              toast.type === 'ok'
                ? 'bg-[#494331] text-[#DCE0D9] border-[#222222]'
                : 'bg-red-800 text-white border-red-950'
            }`}
          >
            {toast.text}
          </div>
        )}

        {/* TAB 1: DASHBOARD OVERVIEW */}
        {tab === 'dashboard' && (
          <div className="space-y-8 max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#878472]">Welcome back, {adminUser.fullName}</p>
                <h1 className="font-display text-4xl text-[#494331] mt-1">Dashboard Overview</h1>
              </div>
              {saving && <span className="text-xs text-[#494331]">Saving...</span>}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Website Pages', val: store.pages.length },
                { label: 'Products', val: store.products.length },
                { label: 'Total Photos', val: store.media.length },
                { label: 'Original Photos', val: originalPhotosCount },
                { label: 'Published Articles', val: publishedArticlesCount },
                { label: 'Pending Enquiries', val: pendingEnquiriesCount },
              ].map((stat) => (
                <div key={stat.label} className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#878472]">{stat.label}</p>
                  <p className="font-display text-4xl text-[#494331] mt-2">{stat.val}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-display text-2xl text-[#494331] mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: 'Upload Photos', desc: 'Add real sawmill & timber photos', action: () => setTab('media') },
                  { label: 'Replace Website Photo', desc: 'Swap any placeholder photo in 1 click', action: () => setTab('media') },
                  { label: 'Edit Homepage', desc: 'Change hero, headings & sections', action: () => { setTab('pages'); setSelectedPageId('home'); } },
                  { label: 'Add Product', desc: 'Manage timber, planks & plywood', action: () => setTab('products') },
                  { label: 'Write Article', desc: 'Create or edit timber guides', action: () => setTab('blog') },
                  { label: 'View Enquiries', desc: `${newEnquiriesCount} new quote request(s)`, action: () => setTab('enquiries') },
                ].map((qa) => (
                  <button
                    key={qa.label}
                    type="button"
                    onClick={qa.action}
                    className="text-left rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-5 hover:border-[#494331] transition"
                  >
                    <p className="font-display text-2xl text-[#494331]">{qa.label}</p>
                    <p className="text-xs text-[#222222]/75 mt-1">{qa.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {store.revisions.length > 0 && (
              <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6">
                <h2 className="font-display text-2xl text-[#494331] mb-4">Recent Content Revisions</h2>
                <div className="divide-y divide-[#494331]/12">
                  {store.revisions.slice(0, 6).map((rev) => (
                    <div key={rev.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <p className="font-semibold text-[#222222]">{rev.label}</p>
                        <p className="text-[#878472]">{new Date(rev.createdAt).toLocaleString()}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => cmsAction({ action: 'restore-revision', revisionId: rev.id }, 'Previous version restored')}
                        className="inline-flex items-center gap-1 rounded-full border border-[#494331]/30 px-3 py-1.5 text-[#494331] hover:bg-[#494331] hover:text-[#DCE0D9]"
                      >
                        <RotateCcw className="h-3 w-3" /> Restore
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: VISUAL WEBSITE PAGE EDITOR */}
        {tab === 'pages' && (
          <div className="space-y-6 max-w-7xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-4xl text-[#494331]">Visual Page Editor</h1>
                <p className="text-xs text-[#878472] mt-1">
                  Select a page section, change its photo or text, preview desktop &amp; mobile, and publish live.
                </p>
              </div>
              <select
                value={selectedPageId}
                onChange={(e) => {
                  setSelectedPageId(e.target.value);
                  const first = store.sections.find((s) => s.pageId === e.target.value);
                  if (first) setSelectedSectionId(first.id);
                }}
                className="rounded-sm border border-[#494331]/25 bg-[#EAECE7] px-4 py-2 text-sm font-medium"
              >
                {store.pages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.slug})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Sections List */}
              <div className="lg:col-span-3 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#878472] mb-2">
                  Page Sections
                </p>
                {pageSections.map((sec, idx) => (
                  <div
                    key={sec.id}
                    className={`rounded-sm border p-3 flex items-center justify-between gap-2 transition ${
                      activeSection?.id === sec.id
                        ? 'border-[#494331] bg-[#EAECE7]'
                        : 'border-[#494331]/15 bg-[#EAECE7]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSectionId(sec.id)}
                      className="text-left flex-1 min-w-0"
                    >
                      <p className="text-xs font-semibold text-[#494331] truncate">{sec.label}</p>
                      <p className="text-[10px] text-[#878472]">
                        {sec.isVisible ? 'Visible on site' : 'Hidden'}
                      </p>
                    </button>
                    <button
                      type="button"
                      title={sec.isVisible ? 'Hide section' : 'Show section'}
                      onClick={() => {
                        const next = { ...sec, isVisible: !sec.isVisible };
                        updateLocalSection(next);
                        cmsAction(
                          { action: 'publish-section', sectionId: sec.id, isVisible: next.isVisible },
                          next.isVisible ? 'Section shown' : 'Section hidden'
                        );
                      }}
                      className="p-1.5 rounded hover:bg-[#DCE0D9]"
                    >
                      {sec.isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5 text-[#878472]" />}
                    </button>
                    {idx > 0 && (
                      <button
                        type="button"
                        title="Move up"
                        onClick={() => {
                          const prev = pageSections[idx - 1];
                          cmsAction(
                            { action: 'save-section-draft', sectionId: sec.id, displayOrder: prev.displayOrder },
                            'Section reordered'
                          );
                        }}
                        className="p-1 rounded hover:bg-[#DCE0D9]"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Section Settings & Live Preview */}
              {activeSection && (
                <div className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {/* Editor Controls */}
                  <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6 space-y-5">
                    <div className="flex items-center justify-between border-b border-[#494331]/12 pb-3">
                      <h2 className="font-display text-2xl text-[#494331]">Section Settings</h2>
                      <select
                        value={activeSection.backgroundToken}
                        onChange={(e) =>
                          updateLocalSection({
                            ...activeSection,
                            backgroundToken: e.target.value as PageSection['backgroundToken'],
                          })
                        }
                        className="rounded border border-[#494331]/25 bg-[#DCE0D9] px-2.5 py-1 text-xs"
                      >
                        <option value="sage-mist">Sage Mist</option>
                        <option value="pebble-beige">Pebble Beige</option>
                        <option value="deep-charcoal">Deep Charcoal</option>
                        <option value="earth-brown">Earth Brown</option>
                      </select>
                    </div>

                    {/* Current Photo Preview */}
                    {activeSection.draft.mediaId !== undefined && (
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-2">
                          Current Photo
                        </label>
                        <div className="flex items-center gap-4">
                          <div className="h-24 w-36 overflow-hidden rounded-sm border border-[#494331]/20 bg-[#222222] shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getMediaUrlById(activeSection.draft.mediaId)}
                              alt="Current section"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              openPhotoPicker(activeSection.draft.mediaId, (newId) =>
                                updateLocalSection({
                                  ...activeSection,
                                  draft: { ...activeSection.draft, mediaId: newId },
                                })
                              )
                            }
                            className="rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-[#222222]"
                          >
                            Change Photo
                          </button>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1">
                        Heading
                      </label>
                      <input
                        type="text"
                        value={activeSection.draft.heading || ''}
                        onChange={(e) =>
                          updateLocalSection({
                            ...activeSection,
                            draft: { ...activeSection.draft, heading: e.target.value },
                          })
                        }
                        className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3 py-2 text-sm"
                      />
                    </div>

                    {activeSection.draft.subheading !== undefined && (
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1">
                          Supporting Description
                        </label>
                        <textarea
                          rows={2}
                          value={activeSection.draft.subheading || ''}
                          onChange={(e) =>
                            updateLocalSection({
                              ...activeSection,
                              draft: { ...activeSection.draft, subheading: e.target.value },
                            })
                          }
                          className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3 py-2 text-sm"
                        />
                      </div>
                    )}

                    {activeSection.draft.body !== undefined && (
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1">
                          Body Copy
                        </label>
                        <textarea
                          rows={4}
                          value={activeSection.draft.body || ''}
                          onChange={(e) =>
                            updateLocalSection({
                              ...activeSection,
                              draft: { ...activeSection.draft, body: e.target.value },
                            })
                          }
                          className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3 py-2 text-sm"
                        />
                      </div>
                    )}

                    {/* Section Items (e.g. Get Inspired / Our Products / Why Choose Us) */}
                    {activeSection.draft.items && (
                      <div className="space-y-3 border-t border-[#494331]/12 pt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#878472]">
                          Section Items
                        </p>
                        {activeSection.draft.items.map((item, idx) => (
                          <div key={item.id} className="rounded-sm border border-[#494331]/15 bg-[#DCE0D9]/50 p-3 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#878472]">{item.isVisible === false ? 'Hidden from visitors' : 'Visible to visitors'}</span>
                              <div className="flex gap-1">
                                <button type="button" aria-label={`Move ${item.title} up`} disabled={idx === 0} onClick={() => {
                                  const items = [...(activeSection.draft.items || [])];
                                  [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
                                  updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                }} className="rounded border border-[#494331]/25 p-1.5 disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                                <button type="button" aria-label={`Move ${item.title} down`} disabled={idx === (activeSection.draft.items?.length || 0) - 1} onClick={() => {
                                  const items = [...(activeSection.draft.items || [])];
                                  [items[idx], items[idx + 1]] = [items[idx + 1], items[idx]];
                                  updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                }} className="rounded border border-[#494331]/25 p-1.5 disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
                                <button type="button" aria-label={`${item.isVisible === false ? 'Show' : 'Hide'} ${item.title}`} onClick={() => {
                                  const items = [...(activeSection.draft.items || [])];
                                  items[idx] = { ...item, isVisible: item.isVisible === false };
                                  updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                }} className="rounded border border-[#494331]/25 p-1.5">{item.isVisible === false ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}</button>
                              </div>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <input
                                type="text"
                                value={item.title}
                                onChange={(e) => {
                                  const items = [...(activeSection.draft.items || [])];
                                  items[idx] = { ...item, title: e.target.value };
                                  updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                }}
                                className="flex-1 rounded border border-[#494331]/20 bg-white px-2.5 py-1 text-xs font-semibold"
                              />
                              {item.mediaId !== undefined && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openPhotoPicker(item.mediaId, (newId) => {
                                      const items = [...(activeSection.draft.items || [])];
                                      items[idx] = {
                                        ...item,
                                        mediaId: newId,
                                        galleryMediaIds: item.galleryMediaIds?.map((id) => id === item.mediaId ? newId : id),
                                        hiddenGalleryMediaIds: item.hiddenGalleryMediaIds?.map((id) => id === item.mediaId ? newId : id),
                                      };
                                      updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                    })
                                  }
                                  className="rounded bg-[#494331] text-[#DCE0D9] px-2.5 py-1 text-[11px]"
                                >
                                  Change Photo
                                </button>
                              )}
                            </div>
                            <input
                              type="text"
                              value={item.description}
                              onChange={(e) => {
                                const items = [...(activeSection.draft.items || [])];
                                items[idx] = { ...item, description: e.target.value };
                                updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                              }}
                              className="w-full rounded border border-[#494331]/20 bg-white px-2.5 py-1 text-xs"
                            />
                            {activeSection.sectionKey === 'best-products' && (
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  aria-label={`Link for ${item.title}`}
                                  placeholder="Product page link, e.g. /products/timber-round-logs/"
                                  value={item.href || ''}
                                  onChange={(e) => {
                                    const items = [...(activeSection.draft.items || [])];
                                    items[idx] = { ...item, href: e.target.value };
                                    updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                  }}
                                  className="flex-1 min-w-0 rounded border border-[#494331]/20 bg-white px-2.5 py-1 text-xs"
                                />
                                <button type="button" onClick={() => {
                                  const items = (activeSection.draft.items || []).filter((entry) => entry.id !== item.id);
                                  updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                }} className="rounded border border-red-700/30 px-2 py-1 text-xs text-red-700">Remove</button>
                              </div>
                            )}
                            {item.mediaId !== undefined && activeSection.sectionKey === 'get-inspired' && (
                              <div className="pt-2 border-t border-[#494331]/10 space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#878472]">
                                    Collection Photos ({getSectionPhotoIds(item).length}) · first visible photo is the cover
                                  </span>
                                  <div className="flex flex-wrap gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openPhotoPicker(undefined, (newId) => {
                                          const items = [...(activeSection.draft.items || [])];
                                          const nextGallery = Array.from(new Set([...getSectionPhotoIds(item), newId]));
                                          items[idx] = { ...item, galleryMediaIds: nextGallery };
                                          updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                        })
                                      }
                                      className="rounded border border-[#494331] text-[#494331] px-2 py-0.5 text-[10px] font-semibold"
                                    >
                                      + Add Photo
                                    </button>
                                    <label className="rounded bg-[#494331] text-[#DCE0D9] px-2 py-0.5 text-[10px] font-semibold cursor-pointer">
                                      + Upload Multiple
                                      <input
                                        type="file"
                                        multiple
                                        accept="image/jpeg,image/png,image/webp,image/avif"
                                        className="hidden"
                                        onChange={async (e) => {
                                          const files = e.target.files;
                                          if (!files || files.length === 0) return;
                                          setSaving(true);
                                          try {
                                            const fd = new FormData();
                                            Array.from(files).forEach((f) => fd.append('files', f));
                                            fd.append('category', 'spaces');
                                            const res = await fetch('/api/media/upload', { method: 'POST', body: fd });
                                            const data = await res.json();
                                            if (!res.ok) {
                                              showToast('err', data.error || 'Upload failed');
                                              return;
                                            }
                                            const newIds = (data.uploaded as MediaAsset[]).map((u) => u.id);
                                            setStore((prev) => ({
                                              ...prev,
                                              media: [...data.uploaded, ...prev.media],
                                            }));
                                            const items = [...(activeSection.draft.items || [])];
                                            const nextGallery = Array.from(new Set([...getSectionPhotoIds(item), ...newIds]));
                                            items[idx] = { ...item, galleryMediaIds: nextGallery };
                                            updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                            showToast('ok', `Added ${newIds.length} photo(s) to ${item.title}`);
                                          } catch {
                                            showToast('err', 'Upload failed');
                                          } finally {
                                            setSaving(false);
                                          }
                                        }}
                                      />
                                    </label>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {getSectionPhotoIds(item).map((gId, photoIndex, photos) => {
                                    const hidden = item.hiddenGalleryMediaIds?.includes(gId) || false;
                                    const updatePhotoItem = (changes: Partial<typeof item>) => {
                                      const items = [...(activeSection.draft.items || [])];
                                      items[idx] = { ...item, ...changes };
                                      updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                                    };
                                    return (
                                    <div key={gId} data-photo-id={gId} data-photo-item={item.id} className={`w-28 rounded border border-[#494331]/20 bg-white p-1.5 space-y-1 ${draggingPhotoId === gId ? 'opacity-50 ring-2 ring-[#B87333]' : ''}`}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                          src={getMediaUrlById(gId)}
                                          alt=""
                                          draggable={false}
                                          title="Drag to reorder"
                                          onPointerDown={(event) => {
                                            if (event.button !== 0) return;
                                            draggedPhoto.current = { itemId: item.id, photoId: gId, x: event.clientX, y: event.clientY };
                                            event.currentTarget.setPointerCapture(event.pointerId);
                                          }}
                                          onPointerMove={(event) => {
                                            const drag = draggedPhoto.current;
                                            if (drag && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 5) setDraggingPhotoId(drag.photoId);
                                          }}
                                          onPointerUp={(event) => {
                                            const drag = draggedPhoto.current;
                                            const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-photo-id]');
                                            if (drag && drag.itemId === item.id && target?.dataset.photoItem === item.id && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 5) {
                                              const reordered = [...photos];
                                              const from = reordered.indexOf(drag.photoId);
                                              const to = reordered.indexOf(target.dataset.photoId || '');
                                              if (from !== -1 && to !== -1 && from !== to) {
                                                reordered.splice(to, 0, reordered.splice(from, 1)[0]);
                                                updatePhotoItem({ galleryMediaIds: reordered });
                                              }
                                            }
                                            draggedPhoto.current = null;
                                            setDraggingPhotoId(null);
                                          }}
                                          onPointerCancel={() => { draggedPhoto.current = null; setDraggingPhotoId(null); }}
                                          className={`h-16 w-full touch-none cursor-grab rounded object-cover active:cursor-grabbing ${hidden ? 'opacity-40' : ''}`}
                                        />
                                        <p className="text-[10px] text-[#494331]">{hidden ? 'Hidden' : 'Visible'}</p>
                                        <div className="flex justify-between gap-1">
                                          <button type="button" aria-label={`Move photo ${photoIndex + 1} left`} disabled={photoIndex === 0} onClick={() => {
                                            const reordered = [...photos];
                                            [reordered[photoIndex - 1], reordered[photoIndex]] = [reordered[photoIndex], reordered[photoIndex - 1]];
                                            updatePhotoItem({ galleryMediaIds: reordered });
                                          }} className="rounded border p-1 disabled:opacity-30"><ArrowUp className="h-3 w-3 -rotate-90" /></button>
                                          <button type="button" aria-label={`Move photo ${photoIndex + 1} right`} disabled={photoIndex === photos.length - 1} onClick={() => {
                                            const reordered = [...photos];
                                            [reordered[photoIndex], reordered[photoIndex + 1]] = [reordered[photoIndex + 1], reordered[photoIndex]];
                                            updatePhotoItem({ galleryMediaIds: reordered });
                                          }} className="rounded border p-1 disabled:opacity-30"><ArrowUp className="h-3 w-3 rotate-90" /></button>
                                          <button type="button" aria-label={`${hidden ? 'Show' : 'Hide'} photo ${photoIndex + 1}`} onClick={() => {
                                            const hiddenIds = item.hiddenGalleryMediaIds || [];
                                            updatePhotoItem({ hiddenGalleryMediaIds: hidden ? hiddenIds.filter((id) => id !== gId) : [...hiddenIds, gId] });
                                          }} className="rounded border p-1">{hidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}</button>
                                          {gId !== item.mediaId && <button type="button" aria-label={`Remove photo ${photoIndex + 1}`} onClick={() => updatePhotoItem({ galleryMediaIds: photos.filter((id) => id !== gId), hiddenGalleryMediaIds: (item.hiddenGalleryMediaIds || []).filter((id) => id !== gId) })} className="rounded border p-1"><Trash2 className="h-3 w-3" /></button>}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                        {activeSection.sectionKey === 'best-products' && (
                          <button type="button" onClick={() => {
                            const items = [...(activeSection.draft.items || []), {
                              id: `best-product-${crypto.randomUUID()}`,
                              title: 'New product', description: '', mediaId: '', href: '/products/timber-plywood/',
                            }];
                            updateLocalSection({ ...activeSection, draft: { ...activeSection.draft, items } });
                          }} className="rounded border border-[#494331] px-3 py-2 text-xs font-semibold text-[#494331]">+ Add product</button>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          cmsAction(
                            {
                              action: 'save-section-draft',
                              sectionId: activeSection.id,
                              draft: activeSection.draft,
                              backgroundToken: activeSection.backgroundToken,
                            },
                            'Draft saved'
                          )
                        }
                        className="rounded-full border border-[#494331] text-[#494331] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#494331]/10"
                      >
                        Save Draft
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          cmsAction(
                            {
                              action: 'publish-section',
                              sectionId: activeSection.id,
                              draft: activeSection.draft,
                              backgroundToken: activeSection.backgroundToken,
                            },
                            'Published live to website'
                          )
                        }
                        className="rounded-full bg-[#494331] text-[#DCE0D9] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#222222]"
                      >
                        Publish Changes
                      </button>
                    </div>
                  </div>

                  {/* Live Preview Panel */}
                  <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-5 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#878472]">
                        Live Section Preview
                      </span>
                      <div className="flex items-center gap-1 rounded-full border border-[#494331]/20 bg-[#DCE0D9] p-1">
                        <button
                          type="button"
                          onClick={() => setPreviewDevice('desktop')}
                          className={`p-1.5 rounded-full ${previewDevice === 'desktop' ? 'bg-[#494331] text-[#DCE0D9]' : ''}`}
                          title="Desktop Preview"
                        >
                          <Monitor className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewDevice('mobile')}
                          className={`p-1.5 rounded-full ${previewDevice === 'mobile' ? 'bg-[#494331] text-[#DCE0D9]' : ''}`}
                          title="Mobile Preview"
                        >
                          <Smartphone className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div
                      className={`mx-auto w-full rounded-sm border border-[#494331]/20 overflow-hidden transition-all ${
                        previewDevice === 'mobile' ? 'max-w-[340px]' : ''
                      } ${
                        activeSection.backgroundToken === 'deep-charcoal'
                          ? 'bg-[#222222] text-[#DCE0D9]'
                          : activeSection.backgroundToken === 'earth-brown'
                          ? 'bg-[#494331] text-[#DCE0D9]'
                          : activeSection.backgroundToken === 'pebble-beige'
                          ? 'bg-[#C1BCAC] text-[#222222]'
                          : 'bg-[#DCE0D9] text-[#222222]'
                      }`}
                    >
                      {activeSection.draft.mediaId && (
                        <div className="aspect-[16/9] overflow-hidden bg-black/20">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={getMediaUrlById(activeSection.draft.mediaId)}
                            alt="Preview"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        {activeSection.draft.eyebrow && (
                          <p className="text-[10px] uppercase tracking-[0.2em] opacity-70">
                            {activeSection.draft.eyebrow}
                          </p>
                        )}
                        <h3 className="font-display text-3xl mt-1">
                          {activeSection.draft.heading}
                        </h3>
                        {(activeSection.draft.subheading || activeSection.draft.body) && (
                          <p className="mt-2 text-xs opacity-85 leading-relaxed">
                            {activeSection.draft.subheading || activeSection.draft.body}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PHOTO GALLERY & MEDIA LIBRARY */}
        {tab === 'media' && (
          <div className="space-y-6 max-w-7xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-4xl text-[#494331]">Media Library</h1>
                <p className="text-xs text-[#878472] mt-1">
                  Upload real photographs, replace placeholders, or swap images across sections.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-6 py-3 text-xs font-semibold uppercase tracking-wider cursor-pointer hover:bg-[#222222]">
                <Upload className="h-4 w-4" />
                <span>Upload Photos (Bulk Supported)</span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="hidden"
                  onChange={(e) => handleMediaUpload(e.target.files)}
                />
              </label>
            </div>

            {/* Filters & View */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#EAECE7] p-4 rounded-sm border border-[#494331]/15">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All Photos' },
                  { id: 'original', label: 'Original Photos' },
                  { id: 'placeholder', label: 'Placeholders' },
                  { id: 'ai_generated', label: 'AI Generated' },
                  { id: 'used', label: 'Currently Used' },
                  { id: 'unused', label: 'Unused Photos' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setMediaFilter(f.id as typeof mediaFilter)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      mediaFilter === f.id
                        ? 'bg-[#494331] text-[#DCE0D9]'
                        : 'bg-[#DCE0D9] text-[#494331]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="search"
                  value={mediaSearch}
                  onChange={(e) => setMediaSearch(e.target.value)}
                  placeholder="Search media..."
                  className="rounded-full border border-[#494331]/20 bg-[#DCE0D9] px-3.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setMediaView(mediaView === 'grid' ? 'list' : 'grid')}
                  className="rounded-full border border-[#494331]/25 px-3 py-1.5 text-xs"
                >
                  {mediaView === 'grid' ? 'List View' : 'Grid View'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className={`lg:col-span-8 ${mediaView === 'grid' ? 'grid grid-cols-2 sm:grid-cols-3 gap-4' : 'space-y-2'}`}>
                {filteredMedia.map((m) => {
                  const u = usage[m.id] || [];
                  const active = selectedMedia?.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMediaId(m.id)}
                      className={`text-left rounded-sm border overflow-hidden transition bg-[#EAECE7] ${
                        mediaView === 'list' ? 'flex items-center gap-4 p-2 w-full' : ''
                      } ${active ? 'border-[#494331] ring-2 ring-[#494331]' : 'border-[#494331]/15'}`}
                    >
                      <div className={`${mediaView === 'list' ? 'h-16 w-24 shrink-0' : 'aspect-[4/3]'} bg-[#222222] relative overflow-hidden`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={getPublicMediaUrl(m.url)} alt={m.altText} className="h-full w-full object-cover" />
                        <span className="absolute bottom-1.5 left-1.5 rounded bg-[#222222]/85 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#DCE0D9]">
                          {m.sourceStatus === 'original' ? 'Original' : m.sourceStatus === 'ai_generated' ? 'AI' : 'Placeholder'}
                        </span>
                      </div>
                      <div className="p-2.5 min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#222222] truncate">{m.title}</p>
                        <p className="text-[10px] text-[#878472]">
                          Used in {u.length} place(s) · {m.width}×{m.height}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Media Inspector */}
              {selectedMedia && (
                <div className="lg:col-span-4 rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-5 space-y-4 h-fit">
                  <div className="aspect-[16/10] overflow-hidden rounded-sm bg-[#222222]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={getPublicMediaUrl(selectedMedia.url)} alt={selectedMedia.altText} className="h-full w-full object-cover" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <label className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#494331] text-[#DCE0D9] py-2 text-xs font-semibold cursor-pointer hover:bg-[#222222]">
                      <Upload className="h-3.5 w-3.5" /> Replace with Real Photo
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="hidden"
                        onChange={(e) => handleMediaUpload(e.target.files, selectedMedia.id)}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => cmsAction({ action: 'delete-media', mediaId: selectedMedia.id }, 'Photo deleted')}
                      className="rounded-full border border-red-800/30 text-red-800 px-3 py-2 text-xs hover:bg-red-50"
                      title="Delete photo"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="font-semibold text-[#494331]">Title</label>
                      <input
                        type="text"
                        value={selectedMedia.title}
                        onChange={(e) =>
                          setStore((prev) => ({
                            ...prev,
                            media: prev.media.map((m) => (m.id === selectedMedia.id ? { ...m, title: e.target.value } : m)),
                          }))
                        }
                        className="mt-1 w-full rounded border border-[#494331]/25 bg-white px-2.5 py-1.5"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#494331]">Alt Text (SEO)</label>
                      <input
                        type="text"
                        value={selectedMedia.altText}
                        onChange={(e) =>
                          setStore((prev) => ({
                            ...prev,
                            media: prev.media.map((m) => (m.id === selectedMedia.id ? { ...m, altText: e.target.value } : m)),
                          }))
                        }
                        className="mt-1 w-full rounded border border-[#494331]/25 bg-white px-2.5 py-1.5"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#494331]">Caption</label>
                      <input
                        type="text"
                        value={selectedMedia.caption}
                        onChange={(e) =>
                          setStore((prev) => ({
                            ...prev,
                            media: prev.media.map((m) => (m.id === selectedMedia.id ? { ...m, caption: e.target.value } : m)),
                          }))
                        }
                        className="mt-1 w-full rounded border border-[#494331]/25 bg-white px-2.5 py-1.5"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        cmsAction(
                          {
                            action: 'update-media-meta',
                            mediaId: selectedMedia.id,
                            title: selectedMedia.title,
                            altText: selectedMedia.altText,
                            caption: selectedMedia.caption,
                          },
                          'Photo details saved'
                        )
                      }
                      className="w-full rounded-full bg-[#222222] text-[#DCE0D9] py-2 font-semibold uppercase tracking-wider"
                    >
                      Save Changes
                    </button>
                  </div>

                  {/* Global Replace */}
                  <div className="border-t border-[#494331]/15 pt-3 text-xs space-y-2">
                    <p className="font-semibold text-[#494331]">Replace Everywhere Used</p>
                    <div className="flex gap-2">
                      <select
                        value={replaceTargetId}
                        onChange={(e) => setReplaceTargetId(e.target.value)}
                        className="flex-1 rounded border border-[#494331]/25 bg-white px-2 py-1.5 text-xs"
                      >
                        <option value="">Choose replacement...</option>
                        {store.media
                          .filter((m) => m.id !== selectedMedia.id)
                          .map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.title}
                            </option>
                          ))}
                      </select>
                      <button
                        type="button"
                        disabled={!replaceTargetId}
                        onClick={() =>
                          cmsAction(
                            { action: 'replace-media-everywhere', oldMediaId: selectedMedia.id, newMediaId: replaceTargetId },
                            'Replaced across all pages & products'
                          )
                        }
                        className="rounded bg-[#494331] text-[#DCE0D9] px-3 py-1.5 disabled:opacity-50"
                      >
                        Apply
                      </button>
                    </div>
                  </div>

                  {/* Usage & Version History */}
                  <div className="border-t border-[#494331]/15 pt-3 text-xs space-y-1">
                    <p className="font-semibold text-[#878472]">Where This Photo Is Used:</p>
                    {(usage[selectedMedia.id] || []).length === 0 ? (
                      <p className="text-[#878472]">Not currently used on published pages.</p>
                    ) : (
                      (usage[selectedMedia.id] || []).map((u, i) => (
                        <p key={i} className="text-[#222222]/80">• {u.label}</p>
                      ))
                    )}
                  </div>

                  {selectedMedia.versions && selectedMedia.versions.length > 0 && (
                    <div className="border-t border-[#494331]/15 pt-3 text-xs space-y-2">
                      <p className="font-semibold text-[#878472]">Previous Versions</p>
                      {selectedMedia.versions.map((v, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <span className="truncate text-[#878472]">{v.note}</span>
                          <button
                            type="button"
                            onClick={() =>
                              cmsAction(
                                { action: 'restore-media-version', mediaId: selectedMedia.id, versionIndex: i },
                                'Previous photo version restored'
                              )
                            }
                            className="text-[#494331] underline shrink-0"
                          >
                            Restore
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: PRODUCTS */}
        {tab === 'products' && (
          <div className="space-y-6 max-w-6xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-4xl text-[#494331]">Product Management</h1>
                <p className="text-xs text-[#878472] mt-1">
                  Manage timber round logs, wooden planks, construction materials, and shuttering plywood.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingProduct({
                    id: '',
                    categoryId: store.categories[0]?.id || 'cat-round-logs',
                    slug: `product-${Date.now()}`,
                    name: 'New Timber Product',
                    shortDescription: '',
                    fullDescription: '',
                    applications: [],
                    grades: [],
                    specifications: [],
                    mediaIds: ['timber-teakwood'],
                    featuredMediaId: 'timber-teakwood',
                    isAvailable: true,
                    isPublished: true,
                    displayOrder: store.products.length + 1,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                <Plus className="h-4 w-4" /> Add Product
              </button>
            </div>

            {editingProduct && (
              <div className="rounded-sm border border-[#494331]/25 bg-[#EAECE7] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl text-[#494331]">
                    {editingProduct.id ? `Edit: ${editingProduct.name}` : 'New Product'}
                  </h2>
                  <button type="button" onClick={() => setEditingProduct(null)} className="text-xs underline">
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-semibold text-[#494331] mb-1">Product Name</label>
                    <input
                      type="text"
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#494331] mb-1">Category</label>
                    <select
                      value={editingProduct.categoryId}
                      onChange={(e) => setEditingProduct({ ...editingProduct, categoryId: e.target.value })}
                      className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2"
                    >
                      {store.categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#494331] mb-1">Short Description</label>
                  <input
                    type="text"
                    value={editingProduct.shortDescription}
                    onChange={(e) => setEditingProduct({ ...editingProduct, shortDescription: e.target.value })}
                    className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#494331] mb-1">
                    Applications (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.applications.join(', ')}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        applications: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                  />
                </div>

                {/* Product Photo Gallery (Multiple Photos Supported) */}
                <div className="rounded-sm border border-[#494331]/15 bg-[#DCE0D9]/55 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#494331]">
                        Product Photos ({editingProduct.mediaIds.length})
                      </p>
                      <p className="text-[11px] text-[#878472]">
                        Add multiple photos to this product. The featured photo appears first.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openPhotoPicker(undefined, (newId) =>
                            setEditingProduct({
                              ...editingProduct,
                              featuredMediaId: editingProduct.featuredMediaId || newId,
                              mediaIds: Array.from(new Set([...editingProduct.mediaIds, newId])),
                            })
                          )
                        }
                        className="rounded-full border border-[#494331] text-[#494331] px-3.5 py-1.5 text-xs font-semibold hover:bg-[#494331]/10"
                      >
                        + Add from Library
                      </button>
                      <label className="inline-flex items-center gap-1.5 rounded-full bg-[#494331] text-[#DCE0D9] px-3.5 py-1.5 text-xs font-semibold cursor-pointer hover:bg-[#222222]">
                        <Upload className="h-3.5 w-3.5" />
                        <span>Upload Multiple Photos</span>
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          className="hidden"
                          onChange={async (e) => {
                            const files = e.target.files;
                            if (!files || files.length === 0) return;
                            setSaving(true);
                            try {
                              const fd = new FormData();
                              Array.from(files).forEach((f) => fd.append('files', f));
                              fd.append('category', 'products');
                              const res = await fetch('/api/media/upload', { method: 'POST', body: fd });
                              const data = await res.json();
                              if (!res.ok) {
                                showToast('err', data.error || 'Upload failed');
                                return;
                              }
                              const uploadedIds = (data.uploaded as MediaAsset[]).map((u) => u.id);
                              setStore((prev) => ({
                                ...prev,
                                media: [...data.uploaded, ...prev.media],
                              }));
                              setEditingProduct((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      featuredMediaId: prev.featuredMediaId || uploadedIds[0],
                                      mediaIds: Array.from(new Set([...prev.mediaIds, ...uploadedIds])),
                                    }
                                  : prev
                              );
                              showToast('ok', `Added ${uploadedIds.length} photo(s) to product`);
                            } catch {
                              showToast('err', 'Upload failed');
                            } finally {
                              setSaving(false);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {editingProduct.mediaIds.map((mId) => {
                      const isFeatured = mId === editingProduct.featuredMediaId;
                      return (
                        <div
                          key={mId}
                          className={`rounded-sm border overflow-hidden bg-white ${
                            isFeatured ? 'border-[#494331] ring-2 ring-[#494331]/30' : 'border-[#494331]/20'
                          }`}
                        >
                          <div className="aspect-[4/3] bg-[#222222] relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getMediaUrlById(mId)}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                            {isFeatured && (
                              <span className="absolute top-1.5 left-1.5 rounded bg-[#494331] px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#DCE0D9]">
                                Featured
                              </span>
                            )}
                          </div>
                          <div className="p-2 flex items-center justify-between gap-1 text-[10px]">
                            {!isFeatured ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingProduct({ ...editingProduct, featuredMediaId: mId })
                                }
                                className="font-semibold text-[#494331] hover:underline"
                              >
                                Set Featured
                              </button>
                            ) : (
                              <span className="text-[#878472]">Primary</span>
                            )}
                            {editingProduct.mediaIds.length > 1 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const nextIds = editingProduct.mediaIds.filter((id) => id !== mId);
                                  setEditingProduct({
                                    ...editingProduct,
                                    mediaIds: nextIds,
                                    featuredMediaId:
                                      editingProduct.featuredMediaId === mId
                                        ? nextIds[0]
                                        : editingProduct.featuredMediaId,
                                  });
                                }}
                                className="text-red-800 hover:underline"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={editingProduct.isAvailable}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isAvailable: e.target.checked })}
                    />
                    In Stock / Available
                  </label>

                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={editingProduct.isPublished}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isPublished: e.target.checked })}
                    />
                    Published on Website
                  </label>
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    const ok = await cmsAction({ action: 'save-product', product: editingProduct }, 'Product saved');
                    if (ok) setEditingProduct(null);
                  }}
                  className="rounded-full bg-[#494331] text-[#DCE0D9] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider"
                >
                  Save Product
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {store.products.map((prod) => (
                <div key={prod.id} className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="aspect-[16/10] bg-[#222222] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={getMediaUrlById(prod.featuredMediaId)} alt={prod.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-2xl text-[#494331]">{prod.name}</h3>
                      <p className="text-xs text-[#222222]/75 mt-1">{prod.shortDescription}</p>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-[#494331]/10 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setEditingProduct(prod)}
                      className="font-semibold text-[#494331] hover:underline"
                    >
                      Edit Product
                    </button>
                    <button
                      type="button"
                      onClick={() => cmsAction({ action: 'delete-product', productId: prod.id }, 'Product removed')}
                      className="text-red-800 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ANIMATIONS & HERO MEDIA */}
        {tab === 'animations' && (
          <div className="space-y-6 max-w-6xl">
            <h1 className="font-display text-4xl text-[#494331]">Animations &amp; Hero Media</h1>

            <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#494331] mb-2">
                  Animation Speed Preset
                </p>
                <select
                  value={store.appearance.animationSpeed}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      appearance: { ...prev.appearance, animationSpeed: e.target.value as CmsStore['appearance']['animationSpeed'] },
                    }))
                  }
                  className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                >
                  <option value="slow">Slow and cinematic</option>
                  <option value="balanced">Balanced</option>
                  <option value="fast">Fast and minimal</option>
                </select>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#494331] mb-2">
                  Mobile Hero Fallback Photo
                </p>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getMediaUrlById(store.appearance.mobileHeroMediaId)}
                    alt="Mobile hero"
                    className="h-12 w-20 object-cover rounded border"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      openPhotoPicker(store.appearance.mobileHeroMediaId, (id) =>
                        setStore((prev) => ({ ...prev, appearance: { ...prev.appearance, mobileHeroMediaId: id } }))
                      )
                    }
                    className="rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-1.5 text-xs"
                  >
                    Change Photo
                  </button>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#494331] mb-2">
                  Hero Video (.mp4 / .webm, max 50 MB)
                </p>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="inline-flex items-center gap-1.5 rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-1.5 text-xs cursor-pointer hover:bg-[#222222]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Hero Video</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setSaving(true);
                        try {
                          const fd = new FormData();
                          fd.append('video', file);
                          const res = await fetch('/api/media/upload-video', { method: 'POST', body: fd });
                          const data = await res.json();
                          if (!res.ok) {
                            showToast('err', data.error || 'Video upload failed');
                            return;
                          }
                          setStore((prev) => ({
                            ...prev,
                            appearance: { ...prev.appearance, heroVideoUrl: data.videoUrl },
                          }));
                          showToast('ok', 'Hero video uploaded to Supabase & published live!');
                        } catch {
                          showToast('err', 'Video upload failed');
                        } finally {
                          setSaving(false);
                        }
                      }}
                    />
                  </label>
                  {store.appearance.heroVideoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setStore((prev) => ({
                          ...prev,
                          appearance: { ...prev.appearance, heroVideoUrl: '' },
                        }))
                      }
                      className="text-xs text-red-800 underline"
                    >
                      Remove Video
                    </button>
                  )}
                </div>
                <input
                  type="url"
                  value={store.appearance.heroVideoUrl}
                  onChange={(e) =>
                    setStore((prev) => ({ ...prev, appearance: { ...prev.appearance, heroVideoUrl: e.target.value } }))
                  }
                  placeholder="Or paste MP4/WebM URL..."
                  className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="space-y-4">
              {store.heroStages.map((st, idx) => (
                <div key={st.id} className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-4 flex flex-col md:flex-row gap-4 items-center">
                  <div className="w-full md:w-44 aspect-[16/10] rounded overflow-hidden bg-[#222222] shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={getMediaUrlById(st.mediaId)} alt={st.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-2 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#878472]">
                        Stage 0{st.stageNumber}
                      </span>
                      <label className="text-xs flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={st.isVisible}
                          onChange={(e) => {
                            const next = [...store.heroStages];
                            next[idx] = { ...st, isVisible: e.target.checked };
                            setStore((prev) => ({ ...prev, heroStages: next }));
                          }}
                        />
                        Visible
                      </label>
                    </div>
                    <input
                      type="text"
                      value={st.title}
                      onChange={(e) => {
                        const next = [...store.heroStages];
                        next[idx] = { ...st, title: e.target.value };
                        setStore((prev) => ({ ...prev, heroStages: next }));
                      }}
                      className="w-full rounded border border-[#494331]/25 bg-white px-3 py-1.5 text-sm font-medium"
                    />
                    <input
                      type="text"
                      value={st.description}
                      onChange={(e) => {
                        const next = [...store.heroStages];
                        next[idx] = { ...st, description: e.target.value };
                        setStore((prev) => ({ ...prev, heroStages: next }));
                      }}
                      className="w-full rounded border border-[#494331]/25 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openPhotoPicker(st.mediaId, (id) => {
                        const next = [...store.heroStages];
                        next[idx] = { ...st, mediaId: id };
                        setStore((prev) => ({ ...prev, heroStages: next }));
                      })
                    }
                    className="rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-2 text-xs shrink-0"
                  >
                    Change Photo
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                cmsAction(
                  {
                    action: 'save-hero-stages',
                    stages: store.heroStages,
                    animationSpeed: store.appearance.animationSpeed,
                    mobileHeroMediaId: store.appearance.mobileHeroMediaId,
                    heroVideoUrl: store.appearance.heroVideoUrl,
                  },
                  'Hero & animation stages saved'
                )
              }
              className="rounded-full bg-[#494331] text-[#DCE0D9] px-7 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Save Changes
            </button>
          </div>
        )}

        {/* TAB 6: BLOG ARTICLES */}
        {tab === 'blog' && (
          <div className="space-y-6 max-w-7xl">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-4xl text-[#494331]">Blog Articles</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingArticle({
                    id: '',
                    urlPath: `/blog/article-${Date.now()}`,
                    title: 'New Timber Guide',
                    excerpt: '',
                    contentHtml: '<p>Write your article here...</p>',
                    coverMediaId: 'blog-choose-timber',
                    seoTitle: '',
                    metaDescription: '',
                    readingMinutes: 3,
                    status: 'draft',
                    publishedAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                <Plus className="h-4 w-4" /> Write Article
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-2">
                {store.articles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => setEditingArticle(art)}
                    className={`w-full text-left rounded-sm border p-4 transition ${
                      editingArticle?.id === art.id
                        ? 'border-[#494331] bg-[#EAECE7]'
                        : 'border-[#494331]/15 bg-[#EAECE7]/60'
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-wider text-[#878472]">{art.status}</p>
                    <p className="font-display text-xl text-[#494331] mt-1">{art.title}</p>
                    <p className="text-[11px] text-[#878472] mt-1 truncate">{art.urlPath}</p>
                  </button>
                ))}
              </div>

              {editingArticle && (
                <div className="lg:col-span-8 rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-[#494331]">Edit Article</h2>
                    <select
                      value={editingArticle.status}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, status: e.target.value as 'draft' | 'published' })
                      }
                      className="rounded border border-[#494331]/25 bg-white px-3 py-1.5 text-xs font-semibold"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getMediaUrlById(editingArticle.coverMediaId)}
                      alt={editingArticle.title}
                      className="h-20 w-32 object-cover rounded border"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        openPhotoPicker(editingArticle.coverMediaId, (id) =>
                          setEditingArticle({ ...editingArticle, coverMediaId: id })
                        )
                      }
                      className="rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-2 text-xs"
                    >
                      Change Cover Photo
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#494331] mb-1">Article Title</label>
                    <input
                      type="text"
                      value={editingArticle.title}
                      onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                      className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#494331] mb-1">Summary / Excerpt</label>
                    <textarea
                      rows={2}
                      value={editingArticle.excerpt}
                      onChange={(e) => setEditingArticle({ ...editingArticle, excerpt: e.target.value })}
                      className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#494331] mb-1">Article Content</label>
                    <TiptapEditor
                      key={editingArticle.id || 'new'}
                      value={editingArticle.contentHtml}
                      onChange={(html) => setEditingArticle({ ...editingArticle, contentHtml: html })}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => cmsAction({ action: 'save-article', article: editingArticle }, 'Article saved')}
                    className="rounded-full bg-[#494331] text-[#DCE0D9] px-7 py-3 text-xs font-semibold uppercase tracking-wider"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 7: FAQS */}
        {tab === 'faqs' && (
          <div className="space-y-6 max-w-5xl">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-4xl text-[#494331]">FAQs Manager</h1>
              <button
                type="button"
                onClick={() => {
                  const next: FaqItem = {
                    id: `faq-${Date.now()}`,
                    question: 'New Question',
                    answer: 'Answer here...',
                    showOnHomepage: false,
                    displayOrder: store.faqs.length + 1,
                    isPublished: true,
                  };
                  setStore((prev) => ({ ...prev, faqs: [...prev.faqs, next] }));
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                <Plus className="h-4 w-4" /> Add FAQ
              </button>
            </div>

            <div className="space-y-4">
              {store.faqs.map((faq, idx) => (
                <div key={faq.id} className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#878472]">FAQ #{idx + 1}</span>
                    <div className="flex items-center gap-4 text-xs">
                      <label className="flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={faq.showOnHomepage}
                          onChange={(e) => {
                            const next = [...store.faqs];
                            next[idx] = { ...faq, showOnHomepage: e.target.checked };
                            setStore((prev) => ({ ...prev, faqs: next }));
                          }}
                        />
                        Show on Homepage
                      </label>
                      <label className="flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={faq.isPublished}
                          onChange={(e) => {
                            const next = [...store.faqs];
                            next[idx] = { ...faq, isPublished: e.target.checked };
                            setStore((prev) => ({ ...prev, faqs: next }));
                          }}
                        />
                        Published
                      </label>
                      {idx > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...store.faqs];
                            [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                            setStore((prev) => ({
                              ...prev,
                              faqs: next.map((f, i) => ({ ...f, displayOrder: i + 1 })),
                            }));
                          }}
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {idx < store.faqs.length - 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...store.faqs];
                            [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                            setStore((prev) => ({
                              ...prev,
                              faqs: next.map((f, i) => ({ ...f, displayOrder: i + 1 })),
                            }));
                          }}
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setStore((prev) => ({ ...prev, faqs: prev.faqs.filter((f) => f.id !== faq.id) }))
                        }
                        className="text-red-800"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const next = [...store.faqs];
                      next[idx] = { ...faq, question: e.target.value };
                      setStore((prev) => ({ ...prev, faqs: next }));
                    }}
                    className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const next = [...store.faqs];
                      next[idx] = { ...faq, answer: e.target.value };
                      setStore((prev) => ({ ...prev, faqs: next }));
                    }}
                    className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => cmsAction({ action: 'save-faqs', faqs: store.faqs }, 'FAQs saved')}
              className="rounded-full bg-[#494331] text-[#DCE0D9] px-7 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Save Changes
            </button>
          </div>
        )}

        {/* TAB 8: CUSTOMER REVIEWS */}
        {tab === 'reviews' && (
          <div className="space-y-6 max-w-5xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-4xl text-[#494331]">Customer Reviews</h1>
                <p className="text-xs text-[#878472] mt-1">
                  This section stays hidden on the public website until you add and publish real customer reviews.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next: TestimonialItem = {
                    id: `rev-${Date.now()}`,
                    authorName: '',
                    city: 'Mysuru',
                    quote: '',
                    isPublished: false,
                    createdAt: new Date().toISOString(),
                  };
                  setStore((prev) => ({ ...prev, testimonials: [next, ...prev.testimonials] }));
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                <Plus className="h-4 w-4" /> Add Review
              </button>
            </div>

            {store.testimonials.length === 0 ? (
              <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-8 text-center text-sm text-[#878472]">
                No customer reviews added yet. Public testimonial section is safely hidden.
              </div>
            ) : (
              <div className="space-y-4">
                {store.testimonials.map((t, idx) => (
                  <div key={t.id} className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs flex items-center gap-2 font-semibold">
                        <input
                          type="checkbox"
                          checked={t.isPublished}
                          onChange={(e) => {
                            const next = [...store.testimonials];
                            next[idx] = { ...t, isPublished: e.target.checked };
                            setStore((prev) => ({ ...prev, testimonials: next }));
                          }}
                        />
                        Published on Homepage
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setStore((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.filter((x) => x.id !== t.id),
                          }))
                        }
                        className="text-red-800 text-xs"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Customer Name"
                        value={t.authorName}
                        onChange={(e) => {
                          const next = [...store.testimonials];
                          next[idx] = { ...t, authorName: e.target.value };
                          setStore((prev) => ({ ...prev, testimonials: next }));
                        }}
                        className="rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="City"
                        value={t.city}
                        onChange={(e) => {
                          const next = [...store.testimonials];
                          next[idx] = { ...t, city: e.target.value };
                          setStore((prev) => ({ ...prev, testimonials: next }));
                        }}
                        className="rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Verified customer quote..."
                      value={t.quote}
                      onChange={(e) => {
                        const next = [...store.testimonials];
                        next[idx] = { ...t, quote: e.target.value };
                        setStore((prev) => ({ ...prev, testimonials: next }));
                      }}
                      className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => cmsAction({ action: 'save-testimonials', testimonials: store.testimonials }, 'Reviews saved')}
              className="rounded-full bg-[#494331] text-[#DCE0D9] px-7 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Save Changes
            </button>
          </div>
        )}

        {/* TAB 9: ENQUIRY INBOX */}
        {tab === 'enquiries' && (
          <div className="space-y-6 max-w-7xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="font-display text-4xl text-[#494331]">Enquiry Inbox</h1>
              <button
                type="button"
                onClick={exportEnquiriesCsv}
                className="inline-flex items-center gap-2 rounded-full border border-[#494331] text-[#494331] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#494331] hover:text-[#DCE0D9]"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <input
                type="search"
                value={enquirySearch}
                onChange={(e) => setEnquirySearch(e.target.value)}
                placeholder="Search customer, mobile, location..."
                className="rounded-full border border-[#494331]/25 bg-[#EAECE7] px-4 py-2 text-xs w-64"
              />
              <select
                value={enquiryFilter}
                onChange={(e) => setEnquiryFilter(e.target.value)}
                className="rounded-full border border-[#494331]/25 bg-[#EAECE7] px-4 py-2 text-xs"
              >
                <option value="all">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Quotation Sent">Quotation Sent</option>
                <option value="Completed">Completed</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-10 text-center text-sm text-[#878472]">
                No enquiries found. Customer enquiries submitted on the Contact page appear here privately.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 space-y-2">
                  {filteredEnquiries.map((enq) => (
                    <button
                      key={enq.id}
                      type="button"
                      onClick={() => setSelectedEnquiryId(enq.id)}
                      className={`w-full text-left rounded-sm border p-4 transition ${
                        activeEnquiry?.id === enq.id
                          ? 'border-[#494331] bg-[#EAECE7]'
                          : 'border-[#494331]/15 bg-[#EAECE7]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-sm text-[#222222]">{enq.fullName}</p>
                        <span className="rounded-full bg-[#494331]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#494331]">
                          {enq.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#494331] mt-1">{enq.productCategory}</p>
                      <p className="text-[11px] text-[#878472] mt-1">
                        {enq.deliveryLocation} · {new Date(enq.createdAt).toLocaleDateString()}
                      </p>
                    </button>
                  ))}
                </div>

                {activeEnquiry && (
                  <div className="lg:col-span-7 rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#494331]/12 pb-4">
                      <div>
                        <h2 className="font-display text-3xl text-[#494331]">{activeEnquiry.fullName}</h2>
                        <p className="text-xs text-[#878472] mt-1">
                          Submitted {new Date(activeEnquiry.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <select
                        value={activeEnquiry.status}
                        onChange={async (e) => {
                          const status = e.target.value as EnquiryStatus;
                          await fetch('/api/enquiries', {
                            method: 'PATCH',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ id: activeEnquiry.id, status }),
                          });
                          await refreshFromServer();
                          showToast('ok', `Status updated to ${status}`);
                        }}
                        className="rounded border border-[#494331]/30 bg-white px-3 py-1.5 text-xs font-semibold"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Quotation Sent">Quotation Sent</option>
                        <option value="Completed">Completed</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={`tel:${activeEnquiry.mobile.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-2 text-xs font-semibold"
                      >
                        <Phone className="h-3.5 w-3.5" /> Call {activeEnquiry.mobile}
                      </a>
                      <a
                        href={`https://wa.me/${activeEnquiry.mobile.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#494331]/35 text-[#494331] px-4 py-2 text-xs font-semibold"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> Open WhatsApp
                      </a>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <dt className="text-[#878472] uppercase">Email</dt>
                        <dd className="font-medium mt-0.5">{activeEnquiry.email}</dd>
                      </div>
                      <div>
                        <dt className="text-[#878472] uppercase">Category</dt>
                        <dd className="font-medium mt-0.5">{activeEnquiry.productCategory}</dd>
                      </div>
                      <div>
                        <dt className="text-[#878472] uppercase">Specific Product</dt>
                        <dd className="font-medium mt-0.5">{activeEnquiry.specificProduct || '—'}</dd>
                      </div>
                      <div>
                        <dt className="text-[#878472] uppercase">Quantity</dt>
                        <dd className="font-medium mt-0.5">{activeEnquiry.quantity || '—'}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[#878472] uppercase">Delivery Location</dt>
                        <dd className="font-medium mt-0.5">{activeEnquiry.deliveryLocation}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[#878472] uppercase">Message</dt>
                        <dd className="mt-1 whitespace-pre-wrap text-sm">{activeEnquiry.message || '—'}</dd>
                      </div>
                      {activeEnquiry.attachmentUrl && (
                        <div className="sm:col-span-2">
                          <a
                            href={activeEnquiry.attachmentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#494331] underline font-semibold"
                          >
                            Download Attachment ({activeEnquiry.attachmentName || 'File'})
                          </a>
                        </div>
                      )}
                    </dl>

                    <div className="border-t border-[#494331]/12 pt-4">
                      <label className="block text-xs font-semibold uppercase text-[#494331] mb-1.5">
                        Internal Notes
                      </label>
                      <textarea
                        rows={3}
                        value={activeEnquiry.internalNotes}
                        onChange={(e) =>
                          setStore((prev) => ({
                            ...prev,
                            enquiries: prev.enquiries.map((x) =>
                              x.id === activeEnquiry.id ? { ...x, internalNotes: e.target.value } : x
                            ),
                          }))
                        }
                        className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-xs"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch('/api/enquiries', {
                            method: 'PATCH',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              id: activeEnquiry.id,
                              internalNotes: activeEnquiry.internalNotes,
                            }),
                          });
                          showToast('ok', 'Internal note saved');
                        }}
                        className="mt-2 rounded-full bg-[#494331] text-[#DCE0D9] px-5 py-2 text-xs font-semibold"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 10: SEO SETTINGS */}
        {tab === 'seo' && (
          <div className="space-y-6 max-w-5xl">
            <div>
              <h1 className="font-display text-4xl text-[#494331]">SEO Settings</h1>
              <p className="text-xs text-[#878472] mt-1">
                Original PDF URLs are protected against accidental modification. Preview how pages appear in search results.
              </p>
            </div>

            <div className="space-y-4">
              {store.seo.map((rec, idx) => (
                <div key={rec.pagePath} className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#494331]">{rec.pagePath}</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#878472]">
                      {rec.isProtected ? 'Protected URL' : 'Custom URL'}
                    </span>
                  </div>

                  {/* Google Snippet Preview */}
                  <div className="rounded border border-[#494331]/10 bg-white p-3.5 text-left">
                    <p className="text-[11px] text-[#494331] truncate">hindustansawmill.in{rec.pagePath}</p>
                    <p className="text-base font-medium text-[#1a0dab] truncate">{rec.seoTitle}</p>
                    <p className="text-xs text-[#545454] line-clamp-2 mt-0.5">{rec.metaDescription}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 text-xs">
                    <div>
                      <div className="flex justify-between">
                        <label className="font-semibold text-[#494331]">SEO Title</label>
                        <span className={rec.seoTitle.length > 65 ? 'text-amber-700' : 'text-[#878472]'}>
                          {rec.seoTitle.length} chars (recommended ≤ 65)
                        </span>
                      </div>
                      <input
                        type="text"
                        value={rec.seoTitle}
                        onChange={(e) => {
                          const next = [...store.seo];
                          next[idx] = { ...rec, seoTitle: e.target.value };
                          setStore((prev) => ({ ...prev, seo: next }));
                        }}
                        className="mt-1 w-full rounded border border-[#494331]/25 bg-white px-3 py-2"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between">
                        <label className="font-semibold text-[#494331]">Meta Description</label>
                        <span className={rec.metaDescription.length > 160 ? 'text-amber-700' : 'text-[#878472]'}>
                          {rec.metaDescription.length} chars (recommended ≤ 160)
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        value={rec.metaDescription}
                        onChange={(e) => {
                          const next = [...store.seo];
                          next[idx] = { ...rec, metaDescription: e.target.value };
                          setStore((prev) => ({ ...prev, seo: next }));
                        }}
                        className="mt-1 w-full rounded border border-[#494331]/25 bg-white px-3 py-2"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => cmsAction({ action: 'save-seo', seo: store.seo }, 'SEO settings saved')}
              className="rounded-full bg-[#494331] text-[#DCE0D9] px-7 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Save SEO Changes
            </button>
          </div>
        )}

        {/* TAB 11: BUSINESS DETAILS */}
        {tab === 'business' && (
          <div className="space-y-6 max-w-4xl">
            <h1 className="font-display text-4xl text-[#494331]">Business Details</h1>
            <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                { key: 'companyName', label: 'Company Name' },
                { key: 'tagline', label: 'Brand Tagline' },
                { key: 'phonePrimary', label: 'Primary Phone' },
                { key: 'phoneSecondary', label: 'Secondary Phone' },
                { key: 'email', label: 'Email Address' },
                { key: 'whatsappNumber', label: 'WhatsApp Number (with country code, e.g. 917996222900)' },
                { key: 'openingHours', label: 'Opening Hours' },
                { key: 'directionsUrl', label: 'Google Maps Directions Link' },
                { key: 'instagramUrl', label: 'Instagram URL (optional)' },
                { key: 'facebookUrl', label: 'Facebook URL (optional)' },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold text-[#494331] mb-1">{f.label}</label>
                  <input
                    type="text"
                    value={store.business[f.key as keyof typeof store.business]}
                    onChange={(e) =>
                      setStore((prev) => ({
                        ...prev,
                        business: { ...prev.business, [f.key]: e.target.value },
                      }))
                    }
                    className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-xs"
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#494331] mb-1">Business Address</label>
                <textarea
                  rows={2}
                  value={store.business.address}
                  onChange={(e) =>
                    setStore((prev) => ({ ...prev, business: { ...prev.business, address: e.target.value } }))
                  }
                  className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => cmsAction({ action: 'save-business', business: store.business }, 'Business details updated across website')}
              className="rounded-full bg-[#494331] text-[#DCE0D9] px-7 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Save Changes
            </button>
          </div>
        )}

        {/* TAB 12: WEBSITE APPEARANCE */}
        {tab === 'appearance' && (
          <div className="space-y-6 max-w-4xl">
            <h1 className="font-display text-4xl text-[#494331]">Website Appearance</h1>
            <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6 space-y-5 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#494331] mb-2">Company Logo (replaces text wordmark when set)</p>
                <div className="flex items-center gap-4">
                  {store.appearance.logoMediaId ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={getMediaUrlById(store.appearance.logoMediaId)}
                      alt="Logo"
                      className="h-12 w-auto object-contain border rounded p-1 bg-white"
                    />
                  ) : (
                    <span className="text-xs text-[#878472]">Using typographic wordmark</span>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      openPhotoPicker(store.appearance.logoMediaId, (id) =>
                        setStore((prev) => ({ ...prev, appearance: { ...prev.appearance, logoMediaId: id } }))
                      )
                    }
                    className="rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-2 text-xs"
                  >
                    Upload / Choose Logo
                  </button>
                  {store.appearance.logoMediaId && (
                    <button
                      type="button"
                      onClick={() =>
                        setStore((prev) => ({ ...prev, appearance: { ...prev.appearance, logoMediaId: '' } }))
                      }
                      className="text-xs underline text-[#878472]"
                    >
                      Use Wordmark
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#494331] mb-1">
                  Promotional Top Banner (leave empty to hide)
                </label>
                <input
                  type="text"
                  value={store.appearance.promotionalBanner}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      appearance: { ...prev.appearance, promotionalBanner: e.target.value },
                    }))
                  }
                  placeholder="e.g. Wholesale & retail timber supply across Karnataka"
                  className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#494331] mb-1">Footer Brand Statement</label>
                <input
                  type="text"
                  value={store.appearance.footerNote}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      appearance: { ...prev.appearance, footerNote: e.target.value },
                    }))
                  }
                  className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-xs"
                />
              </div>

              {/* Plywood & Readyboard Brand Popup Photos */}
              <div className="border-t border-[#494331]/15 pt-5">
                <p className="text-xs font-semibold text-[#494331] mb-1">
                  Plywood &amp; Readyboard Brand Popup Photos
                </p>
                <p className="text-[11px] text-[#878472] mb-4">
                  Upload or choose the photo shown inside each brand&apos;s popup card on the Shuttering Plywood &amp; Readyboards page.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { key: 'red-tag', label: '1. Red Tag', fallback: 'ply-shuttering' },
                    { key: 'mine-gold', label: '2. Mine Gold', fallback: 'ply-shuttering' },
                    { key: 'magnus', label: '3. Magnus', fallback: 'ply-shuttering' },
                    { key: 'k-board', label: '4. K Board - Glowz', fallback: 'ply-readyboards' },
                  ].map((b) => {
                    const currentId = store.appearance.brandMediaIds?.[b.key] || b.fallback;
                    return (
                      <div key={b.key} className="flex items-center gap-3 rounded border border-[#494331]/15 bg-white p-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={getMediaUrlById(currentId)}
                          alt={b.label}
                          className="h-14 w-20 object-cover rounded border border-[#494331]/15 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#494331]">{b.label}</p>
                          <button
                            type="button"
                            onClick={() =>
                              openPhotoPicker(currentId, (newId) =>
                                setStore((prev) => ({
                                  ...prev,
                                  appearance: {
                                    ...prev.appearance,
                                    brandMediaIds: {
                                      ...(prev.appearance.brandMediaIds || {}),
                                      [b.key]: newId,
                                    },
                                  },
                                }))
                              )
                            }
                            className="mt-1.5 rounded-full bg-[#494331] text-[#DCE0D9] px-3 py-1 text-[11px]"
                          >
                            Change Photo
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => cmsAction({ action: 'save-appearance', appearance: store.appearance }, 'Appearance settings saved')}
              className="rounded-full bg-[#494331] text-[#DCE0D9] px-7 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Save Changes
            </button>
          </div>
        )}

        {/* TAB 13: ACCOUNT SETTINGS */}
        {tab === 'account' && (
          <div className="space-y-6 max-w-md">
            <h1 className="font-display text-4xl text-[#494331]">Account Settings</h1>
            <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6 space-y-4">
              <p className="text-xs text-[#878472]">Signed in as <strong>{adminUser.email}</strong></p>
              <div>
                <label className="block text-xs font-semibold text-[#494331] mb-1">Current Password</label>
                <input
                  type="password"
                  value={pwdForm.currentPassword}
                  onChange={(e) => setPwdForm({ ...pwdForm, currentPassword: e.target.value })}
                  className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#494331] mb-1">New Password (min 8 chars)</label>
                <input
                  type="password"
                  value={pwdForm.newPassword}
                  onChange={(e) => setPwdForm({ ...pwdForm, newPassword: e.target.value })}
                  className="w-full rounded border border-[#494331]/25 bg-white px-3 py-2 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  const res = await fetch('/api/admin/auth', {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(pwdForm),
                  });
                  const data = await res.json();
                  if (!res.ok) {
                    showToast('err', data.error || 'Could not update password');
                  } else {
                    setPwdForm({ currentPassword: '', newPassword: '' });
                    showToast('ok', 'Password updated successfully');
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                <Check className="h-4 w-4" /> Update Password
              </button>
            </div>
          </div>
        )}
      </main>

      <MediaPickerModal
        open={pickerState.open}
        mediaList={store.media}
        currentMediaId={pickerState.currentId}
        onClose={() => setPickerState((p) => ({ ...p, open: false }))}
        onSelect={(id) => {
          pickerState.onSelect(id);
          setPickerState((p) => ({ ...p, open: false }));
        }}
        onUploaded={(newAssets: MediaAsset[]) => {
          setStore((prev) => ({ ...prev, media: [...newAssets, ...prev.media] }));
        }}
      />
    </div>
  );
}
