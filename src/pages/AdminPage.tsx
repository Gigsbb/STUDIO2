import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FloppyDisk,
  SignOut,
  ArrowSquareOut,
  ArrowCounterClockwise,
  CheckCircle,
  WarningCircle,
  Lock,
  Images,
  Article,
  Briefcase,
  FilmStrip,
  Gear,
  House,
  FolderOpen,
  Plus,
  Trash,
  ArrowUp,
  ArrowDown,
  DownloadSimple,
  UploadSimple,
  SpinnerGap,
} from '@phosphor-icons/react';
import { useCms } from '../cms/CmsContext';
import { useLanguage } from '../i18n/LanguageContext';
import {
  createDefaultCmsData,
  mergeWithDefaults,
  resolveImgSrc,
  type CmsData,
  type CmsVideoReel,
} from '../cms/types';
import type { Language } from '../i18n/translations';
import {
  adminLogin,
  adminVerifySession,
  adminSaveCms,
  adminRestoreBackup,
  adminResetCms,
  adminChangePassword,
  setStoredToken,
} from '../admin/adminApi';
import { adminCopy } from '../admin/adminI18n';
import { ImageUploadSlot } from '../admin/ImageUploadSlot';
import { GalleryManager } from '../admin/GalleryManager';
import { PostsManager } from '../admin/PostsManager';
import { CampaignsManager } from '../admin/CampaignsManager';
import { MediaLibraryTab } from '../admin/MediaLibraryTab';

type AdminTab =
  | 'home'
  | 'galleries'
  | 'posts'
  | 'campaigns'
  | 'video_iris'
  | 'media'
  | 'settings';

const GALLERY_META = [
  { id: 'portret' },
  { id: 'reportaz' },
  { id: 'lifestyle' },
  { id: 'wnetrza' },
  { id: 'podroze', captions: true },
  { id: 'illustrator' },
  { id: 'iris_art', noWide: true },
  { id: 'iris_exhibition' },
];

const LANG_BUTTONS: { code: Language; label: string }[] = [
  { code: 'pl', label: 'PL' },
  { code: 'ka', label: 'ქარ' },
  { code: 'en', label: 'EN' },
];

export const AdminPage: React.FC = () => {
  const { cms, updatedAt, setCmsLocal, refreshCms } = useCms();
  const { lang: uiLang, setLang: setUiLang } = useLanguage();
  const ui = adminCopy[uiLang];

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [draft, setDraft] = useState<CmsData>(() => JSON.parse(JSON.stringify(cms)));
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('home');
  const [editLang, setEditLang] = useState<Language>(uiLang);
  const [selectedGallery, setSelectedGallery] = useState<string>('portret');

  const [curPass, setCurPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    void (async () => {
      const ok = await adminVerifySession();
      setAuthed(ok);
      setCheckingAuth(false);
    })();
  }, []);

  useEffect(() => {
    if (!dirty) {
      setDraft(JSON.parse(JSON.stringify(cms)));
    }
  }, [cms, dirty]);

  const handleSwitchUiLang = (next: Language) => {
    setUiLang(next);
    setEditLang(next);
  };

  const showToast = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const updateDraft = (updater: (prev: CmsData) => CmsData) => {
    setDraft((prev) => updater(prev));
    setDirty(true);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    const res = await adminLogin(passwordInput);
    setLoggingIn(false);
    if (res.ok) {
      setAuthed(true);
      setPasswordInput('');
      await refreshCms();
    } else {
      setLoginError(ui.login.invalidPassword);
    }
  };

  const handleLogout = () => {
    setStoredToken(null);
    setAuthed(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const res = await adminSaveCms(draft);
    setSaving(false);
    if (res.ok) {
      setCmsLocal(draft, res.updatedAt ?? new Date().toISOString());
      setDirty(false);
      showToast('ok', ui.toasts.saved);
    } else {
      showToast('err', res.error || ui.toasts.saveError);
    }
  };

  const handleRestoreBackup = async () => {
    if (!window.confirm(ui.confirms.restoreBackup)) return;
    const res = await adminRestoreBackup();
    if (res.ok && res.data) {
      const merged = mergeWithDefaults(res.data);
      setDraft(merged);
      setCmsLocal(merged, res.updatedAt);
      setDirty(false);
      showToast('ok', ui.toasts.restored);
    } else {
      showToast('err', res.error || ui.toasts.restoreError);
    }
  };

  const handleResetAll = async () => {
    if (!window.confirm(ui.confirms.resetAll)) return;
    const ok = await adminResetCms();
    if (ok) {
      const fresh = createDefaultCmsData();
      setDraft(fresh);
      setCmsLocal(fresh, null);
      setDirty(false);
      showToast('ok', ui.toasts.resetDone);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studiopat-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const merged = mergeWithDefaults(parsed);
      setDraft(merged);
      setDirty(true);
      showToast('ok', ui.toasts.importOk);
    } catch {
      showToast('err', ui.toasts.importErr);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg(null);
    const res = await adminChangePassword(curPass, newPass);
    if (res.ok) {
      setCurPass('');
      setNewPass('');
      setPassMsg({ type: 'ok', text: ui.toasts.passChanged });
    } else {
      setPassMsg({ type: 'err', text: res.error || ui.toasts.passErr });
    }
  };

  const tLang = draft.translations[editLang];
  const updateLangT = (
    updater: (t: CmsData['translations'][Language]) => CmsData['translations'][Language]
  ) => {
    updateDraft((prev) => ({
      ...prev,
      translations: {
        ...prev.translations,
        [editLang]: updater(prev.translations[editLang]),
      },
    }));
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <SpinnerGap size={32} className="animate-spin text-white/70" />
      </div>
    );
  }

  // LOGIN SCREEN (Localized PL / KA / EN)
  if (!authed) {
    return (
      <div className="min-h-screen w-full bg-black text-white flex items-center justify-center p-5">
        <div className="w-full max-w-md border border-white/20 bg-zinc-950 p-8 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <img
              src={resolveImgSrc(cms.homeAssets.logoSmall)}
              alt="PAT."
              className="h-12 w-auto object-contain"
            />
            <div className="inline-flex items-center border border-white/25 bg-black">
              {LANG_BUTTONS.map((btn) => (
                <button
                  key={btn.code}
                  type="button"
                  onClick={() => handleSwitchUiLang(btn.code)}
                  className={[
                    'cursor-pointer px-2.5 py-1 text-xs font-bold uppercase transition-colors',
                    uiLang === btn.code ? 'bg-white text-black' : 'text-white/70 hover:text-white',
                  ].join(' ')}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-normal uppercase tracking-wide text-white">
              {ui.login.title}
            </h1>
            <p className="mt-1.5 text-xs text-white/60">{ui.login.subtitle}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="text-xs uppercase tracking-wider text-white/80">
                {ui.login.passwordLabel}
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoFocus
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-white/25 bg-black pl-10 pr-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>
            </div>

            {loginError && (
              <p role="alert" className="text-xs text-red-400">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="cursor-pointer w-full bg-white py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-zinc-200 transition-colors disabled:opacity-50"
            >
              {loggingIn ? ui.login.checking : ui.login.submit}
            </button>
          </form>

          <div className="border-t border-white/15 pt-4 text-center">
            <Link to="/" className="text-xs uppercase tracking-wider text-white/60 hover:text-white">
              {ui.login.backToSite}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentGalleryMeta = GALLERY_META.find((g) => g.id === selectedGallery)!;
  const getSelectedGalleryPhotos = () => {
    if (selectedGallery === 'illustrator') return draft.illustratorGallery;
    if (selectedGallery === 'iris_art') return draft.irisAssets.artworkGallery.map((id) => ({ id }));
    if (selectedGallery === 'iris_exhibition') return draft.irisAssets.exhibitionGallery;
    return draft.photographyGalleries[selectedGallery] || [];
  };
  const setSelectedGalleryPhotos = (next: CmsData['illustratorGallery']) => {
    if (selectedGallery === 'illustrator') {
      updateDraft((p) => ({ ...p, illustratorGallery: next }));
    } else if (selectedGallery === 'iris_art') {
      updateDraft((p) => ({
        ...p,
        irisAssets: { ...p.irisAssets, artworkGallery: next.map((x) => x.id) },
      }));
    } else if (selectedGallery === 'iris_exhibition') {
      updateDraft((p) => ({
        ...p,
        irisAssets: { ...p.irisAssets, exhibitionGallery: next },
      }));
    } else {
      updateDraft((p) => ({
        ...p,
        photographyGalleries: { ...p.photographyGalleries, [selectedGallery]: next },
      }));
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: ui.tabs.home, icon: <House size={16} /> },
    { id: 'galleries', label: ui.tabs.galleries, icon: <Images size={16} /> },
    { id: 'posts', label: `${ui.tabs.posts} (${draft.posts.length})`, icon: <Article size={16} /> },
    { id: 'campaigns', label: `${ui.tabs.campaigns} (${draft.productCampaigns.length})`, icon: <Briefcase size={16} /> },
    { id: 'video_iris', label: ui.tabs.videoIris, icon: <FilmStrip size={16} /> },
    { id: 'media', label: ui.tabs.media, icon: <FolderOpen size={16} /> },
    { id: 'settings', label: ui.tabs.settings, icon: <Gear size={16} /> },
  ];

  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white">
      {/* STICKY ADMIN TOP BAR */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-black/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-4">
            <img
              src={resolveImgSrc(draft.homeAssets.logoSmall)}
              alt="PAT."
              className="h-9 w-auto object-contain"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white">
                {ui.topbar.cmsTitle}
              </p>
              <p className="text-[11px] text-white/50">
                {dirty
                  ? ui.topbar.unsaved
                  : updatedAt
                  ? `${ui.topbar.lastUpdated} ${new Date(updatedAt).toLocaleString()}`
                  : ui.topbar.defaultContent}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Panel UI Language Switcher */}
            <div className="inline-flex items-center gap-1.5 border border-white/20 bg-zinc-950 pl-2.5 pr-1 py-1">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
                {ui.topbar.uiLangLabel}:
              </span>
              {LANG_BUTTONS.map((btn) => (
                <button
                  key={`ui-${btn.code}`}
                  type="button"
                  onClick={() => handleSwitchUiLang(btn.code)}
                  className={[
                    'cursor-pointer px-2 py-0.5 text-[11px] font-bold uppercase transition-colors',
                    uiLang === btn.code ? 'bg-white text-black' : 'text-white/70 hover:text-white',
                  ].join(' ')}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Content Editing Language Switcher */}
            <div className="inline-flex items-center gap-1.5 border border-white/20 bg-zinc-950 pl-2.5 pr-1 py-1">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
                {ui.topbar.contentLangLabel}:
              </span>
              {LANG_BUTTONS.map((btn) => (
                <button
                  key={`edit-${btn.code}`}
                  type="button"
                  onClick={() => setEditLang(btn.code)}
                  className={[
                    'cursor-pointer px-2 py-0.5 text-[11px] font-bold uppercase transition-colors',
                    editLang === btn.code ? 'bg-white text-black' : 'text-white/70 hover:text-white',
                  ].join(' ')}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className={[
                'cursor-pointer inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50',
                dirty
                  ? 'bg-[#25D366] text-black hover:brightness-110'
                  : 'bg-white text-black hover:bg-zinc-200',
              ].join(' ')}
            >
              {saving ? <SpinnerGap size={16} className="animate-spin" /> : <FloppyDisk size={16} weight="bold" />}
              <span>{saving ? ui.topbar.saving : ui.topbar.save}</span>
            </button>

            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-white/25 px-3 py-2 text-xs uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
            >
              <ArrowSquareOut size={15} />
              <span className="hidden sm:inline">{ui.topbar.viewSite}</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              title={ui.topbar.logout}
              className="cursor-pointer inline-flex items-center gap-1.5 border border-white/20 px-3 py-2 text-xs uppercase text-white/75 hover:border-red-400 hover:text-red-400 transition-colors"
            >
              <SignOut size={15} />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-[1440px] overflow-x-auto px-4 sm:px-6">
          <div className="flex items-center gap-1 border-t border-white/10 pt-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={[
                  'cursor-pointer inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors',
                  activeTab === tab.id
                    ? 'border-white text-white'
                    : 'border-transparent text-white/60 hover:text-white',
                ].join(' ')}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 border border-white/25 bg-black px-5 py-3.5 shadow-2xl">
          {toast.type === 'ok' ? (
            <CheckCircle size={20} weight="fill" className="text-[#25D366]" />
          ) : (
            <WarningCircle size={20} weight="fill" className="text-red-400" />
          )}
          <span className="text-sm text-white">{toast.text}</span>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-8">
        {/* TAB 1: HOME & TEXTS */}
        {activeTab === 'home' && (
          <div className="space-y-8">
            <section className="border border-white/15 bg-zinc-950 p-6 space-y-5">
              <h2 className="text-base font-bold uppercase tracking-wider text-white border-b border-white/15 pb-3">
                {ui.home.textsHeading} ({editLang.toUpperCase()})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase text-white/70">{ui.home.tagline}</label>
                  <input
                    type="text"
                    value={tLang.home.tagline}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, tagline: e.target.value } }))
                    }
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase text-white/70">{ui.home.subtitle}</label>
                  <input
                    type="text"
                    value={tLang.nav.subtitle}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, nav: { ...t.nav, subtitle: e.target.value } }))
                    }
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase text-white/70">{ui.home.aboutLine1}</label>
                  <input
                    type="text"
                    value={tLang.home.aboutTitleLine1}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, aboutTitleLine1: e.target.value } }))
                    }
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase text-white/70">{ui.home.aboutLine2}</label>
                  <input
                    type="text"
                    value={tLang.home.aboutTitleLine2}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, aboutTitleLine2: e.target.value } }))
                    }
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs uppercase text-white/70">{ui.home.bioParagraphs}</label>
                <textarea
                  rows={2}
                  value={tLang.home.aboutP1}
                  onChange={(e) =>
                    updateLangT((t) => ({ ...t, home: { ...t.home, aboutP1: e.target.value } }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                />
                <textarea
                  rows={3}
                  value={tLang.home.aboutP2}
                  onChange={(e) =>
                    updateLangT((t) => ({ ...t, home: { ...t.home, aboutP2: e.target.value } }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={tLang.home.aboutP3Before}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, aboutP3Before: e.target.value } }))
                    }
                    className="border border-white/20 bg-black px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={tLang.home.aboutP3Highlight}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, aboutP3Highlight: e.target.value } }))
                    }
                    className="border border-white/20 bg-black px-3 py-2 text-xs text-white font-bold"
                  />
                  <input
                    type="text"
                    value={tLang.home.aboutP3After}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, aboutP3After: e.target.value } }))
                    }
                    className="border border-white/20 bg-black px-3 py-2 text-xs text-white"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={tLang.home.aboutP4Before}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, aboutP4Before: e.target.value } }))
                    }
                    className="border border-white/20 bg-black px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={tLang.home.aboutP4Highlight}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, aboutP4Highlight: e.target.value } }))
                    }
                    className="border border-white/20 bg-black px-3 py-2 text-xs text-white font-bold"
                  />
                  <input
                    type="text"
                    value={tLang.home.aboutP4After}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, aboutP4After: e.target.value } }))
                    }
                    className="border border-white/20 bg-black px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
            </section>

            {/* Creative Process */}
            <section className="border border-white/15 bg-zinc-950 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-base font-bold uppercase tracking-wider text-white">
                    {ui.home.processHeading} ({editLang.toUpperCase()})
                  </h2>
                  <input
                    type="text"
                    value={tLang.home.processTitle}
                    onChange={(e) =>
                      updateLangT((t) => ({ ...t, home: { ...t.home, processTitle: e.target.value } }))
                    }
                    className="border border-white/20 bg-black px-3 py-1 text-xs uppercase text-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateLangT((t) => ({
                      ...t,
                      home: {
                        ...t.home,
                        processItems: [
                          ...t.home.processItems,
                          { title: ui.home.newBlockTitle, body: '' },
                        ],
                      },
                    }))
                  }
                  className="cursor-pointer inline-flex items-center gap-1.5 bg-white px-3 py-1.5 text-xs font-bold uppercase text-black"
                >
                  <Plus size={14} />
                  <span>{ui.home.addBlock}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tLang.home.processItems.map((item, idx) => (
                  <div key={idx} className="border border-white/15 bg-black p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          updateLangT((t) => ({
                            ...t,
                            home: {
                              ...t.home,
                              processItems: t.home.processItems.map((p, i) =>
                                i === idx ? { ...p, title: e.target.value } : p
                              ),
                            },
                          }))
                        }
                        className="flex-1 border border-white/20 bg-zinc-950 px-2.5 py-1.5 text-xs font-bold uppercase text-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateLangT((t) => ({
                            ...t,
                            home: {
                              ...t.home,
                              processItems: t.home.processItems.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="cursor-pointer p-1.5 text-red-400 hover:text-red-300"
                      >
                        <Trash size={15} />
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      value={item.body}
                      onChange={(e) =>
                        updateLangT((t) => ({
                          ...t,
                          home: {
                            ...t.home,
                            processItems: t.home.processItems.map((p, i) =>
                              i === idx ? { ...p, body: e.target.value } : p
                            ),
                          },
                        }))
                      }
                      className="w-full border border-white/15 bg-zinc-950 px-2.5 py-2 text-xs text-white/90"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Home Images */}
            <section className="border border-white/15 bg-zinc-950 p-6 space-y-6">
              <h2 className="text-base font-bold uppercase tracking-wider text-white border-b border-white/15 pb-3">
                {ui.home.imagesHeading}
              </h2>

              <GalleryManager
                title={ui.home.heroStripTitle}
                photos={draft.homeAssets.heroStrip.map((id) => ({ id }))}
                allowWideToggle={false}
                ui={ui}
                onChange={(next) =>
                  updateDraft((p) => ({
                    ...p,
                    homeAssets: { ...p.homeAssets, heroStrip: next.map((x) => x.id) },
                  }))
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
                <ImageUploadSlot
                  label={ui.home.bioPortrait}
                  value={draft.homeAssets.portraitBio}
                  ui={ui}
                  onChange={(url) =>
                    updateDraft((p) => ({
                      ...p,
                      homeAssets: { ...p.homeAssets, portraitBio: url },
                    }))
                  }
                />
                <ImageUploadSlot
                  label={ui.home.studioPhoto1}
                  value={draft.homeAssets.studioPair[0]}
                  aspectClass="aspect-[560/392]"
                  ui={ui}
                  onChange={(url) =>
                    updateDraft((p) => ({
                      ...p,
                      homeAssets: {
                        ...p.homeAssets,
                        studioPair: [url, p.homeAssets.studioPair[1]],
                      },
                    }))
                  }
                />
                <ImageUploadSlot
                  label={ui.home.studioPhoto2}
                  value={draft.homeAssets.studioPair[1]}
                  aspectClass="aspect-[560/392]"
                  ui={ui}
                  onChange={(url) =>
                    updateDraft((p) => ({
                      ...p,
                      homeAssets: {
                        ...p.homeAssets,
                        studioPair: [p.homeAssets.studioPair[0], url],
                      },
                    }))
                  }
                />
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: GALLERIES & LAYOUT */}
        {activeTab === 'galleries' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {GALLERY_META.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedGallery(opt.id)}
                  className={[
                    'cursor-pointer border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors',
                    selectedGallery === opt.id
                      ? 'border-white bg-white text-black'
                      : 'border-white/20 bg-zinc-950 text-white/80 hover:border-white',
                  ].join(' ')}
                >
                  {ui.galleriesList[opt.id]}
                </button>
              ))}
            </div>

            {['portret', 'reportaz', 'lifestyle', 'wnetrza', 'podroze'].includes(selectedGallery) && (
              <div className="border border-white/15 bg-zinc-950 p-4 space-y-2">
                <label className="text-xs uppercase text-white/70">
                  {ui.gallery.categoryIntro} ({editLang.toUpperCase()})
                </label>
                <textarea
                  rows={2}
                  value={tLang.photography.descriptions[selectedGallery] || ''}
                  onChange={(e) =>
                    updateLangT((t) => ({
                      ...t,
                      photography: {
                        ...t.photography,
                        descriptions: {
                          ...t.photography.descriptions,
                          [selectedGallery]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                />
              </div>
            )}

            {selectedGallery === 'illustrator' && (
              <div className="border border-white/15 bg-zinc-950 p-4 space-y-2">
                <label className="text-xs uppercase text-white/70">
                  {ui.gallery.illustratorIntro} ({editLang.toUpperCase()})
                </label>
                <textarea
                  rows={3}
                  value={tLang.illustrator.intro}
                  onChange={(e) =>
                    updateLangT((t) => ({
                      ...t,
                      illustrator: { ...t.illustrator, intro: e.target.value },
                    }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                />
              </div>
            )}

            <div className="border border-white/15 bg-zinc-950 p-5 sm:p-6">
              <GalleryManager
                title={ui.galleriesList[selectedGallery]}
                photos={getSelectedGalleryPhotos()}
                allowWideToggle={!currentGalleryMeta.noWide}
                allowCaptions={Boolean(currentGalleryMeta.captions)}
                editLang={editLang}
                ui={ui}
                onChange={setSelectedGalleryPhotos}
              />
            </div>
          </div>
        )}

        {/* TAB 3: POSTS & CUSTOM PAGES */}
        {activeTab === 'posts' && (
          <PostsManager
            posts={draft.posts}
            showPostsPageInMenu={Boolean(draft.showPostsPageInMenu)}
            onTogglePostsPageInMenu={(next) =>
              updateDraft((p) => ({ ...p, showPostsPageInMenu: next }))
            }
            editLang={editLang}
            ui={ui}
            onChange={(next) => updateDraft((p) => ({ ...p, posts: next }))}
          />
        )}

        {/* TAB 4: CAMPAIGNS */}
        {activeTab === 'campaigns' && (
          <CampaignsManager
            campaigns={draft.productCampaigns}
            editLang={editLang}
            ui={ui}
            onChange={(next) => updateDraft((p) => ({ ...p, productCampaigns: next }))}
          />
        )}

        {/* TAB 5: VIDEO, IRIS PRICING & GRAPHIC DESIGNER */}
        {activeTab === 'video_iris' && (
          <div className="space-y-8">
            <section className="border border-white/15 bg-zinc-950 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
                <h2 className="text-base font-bold uppercase tracking-wider text-white">
                  {ui.videoIris.videoHeading} ({editLang.toUpperCase()})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    const nextReel: CmsVideoReel = {
                      id: `reel-${Date.now()}`,
                      thumb: '',
                      url: 'https://www.instagram.com/',
                      title: { pl: 'Nowe wideo', ka: 'ახალი ვიდეო', en: 'New Video' },
                      description: { pl: '', ka: '', en: '' },
                    };
                    updateDraft((p) => ({ ...p, videoReels: [nextReel, ...p.videoReels] }));
                  }}
                  className="cursor-pointer inline-flex items-center gap-1.5 bg-white px-3.5 py-2 text-xs font-bold uppercase text-black"
                >
                  <Plus size={14} />
                  <span>{ui.videoIris.addVideo}</span>
                </button>
              </div>

              <textarea
                rows={2}
                value={tLang.video.intro}
                onChange={(e) =>
                  updateLangT((t) => ({ ...t, video: { ...t.video, intro: e.target.value } }))
                }
                className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {draft.videoReels.map((reel, idx) => (
                  <div key={reel.id} className="border border-white/15 bg-black p-4 space-y-3">
                    <ImageUploadSlot
                      label={ui.videoIris.videoPoster(idx + 1)}
                      value={reel.thumb}
                      aspectClass="aspect-[2/3]"
                      ui={ui}
                      onChange={(url) =>
                        updateDraft((p) => ({
                          ...p,
                          videoReels: p.videoReels.map((r, i) => (i === idx ? { ...r, thumb: url } : r)),
                        }))
                      }
                    />
                    <input
                      type="text"
                      value={reel.title[editLang]}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videoReels: p.videoReels.map((r, i) =>
                            i === idx ? { ...r, title: { ...r.title, [editLang]: e.target.value } } : r
                          ),
                        }))
                      }
                      placeholder={ui.videoIris.titlePlaceholder}
                      className="w-full border border-white/20 bg-zinc-950 px-2.5 py-1.5 text-xs font-bold text-white"
                    />
                    <textarea
                      rows={2}
                      value={reel.description[editLang]}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videoReels: p.videoReels.map((r, i) =>
                            i === idx
                              ? { ...r, description: { ...r.description, [editLang]: e.target.value } }
                              : r
                          ),
                        }))
                      }
                      placeholder={ui.videoIris.descPlaceholder}
                      className="w-full border border-white/20 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="url"
                      value={reel.url}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videoReels: p.videoReels.map((r, i) => (i === idx ? { ...r, url: e.target.value } : r)),
                        }))
                      }
                      placeholder="https://www.instagram.com/reel/..."
                      className="w-full border border-white/20 bg-zinc-950 px-2.5 py-1.5 text-xs text-white/80"
                    />
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            const copy = [...draft.videoReels];
                            const [item] = copy.splice(idx, 1);
                            copy.splice(idx - 1, 0, item);
                            updateDraft((p) => ({ ...p, videoReels: copy }));
                          }}
                          className="cursor-pointer border border-white/20 p-1.5 text-white disabled:opacity-30"
                        >
                          <ArrowUp size={13} />
                        </button>
                        <button
                          type="button"
                          disabled={idx === draft.videoReels.length - 1}
                          onClick={() => {
                            const copy = [...draft.videoReels];
                            const [item] = copy.splice(idx, 1);
                            copy.splice(idx + 1, 0, item);
                            updateDraft((p) => ({ ...p, videoReels: copy }));
                          }}
                          className="cursor-pointer border border-white/20 p-1.5 text-white disabled:opacity-30"
                        >
                          <ArrowDown size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((p) => ({
                            ...p,
                            videoReels: p.videoReels.filter((_, i) => i !== idx),
                          }))
                        }
                        className="cursor-pointer inline-flex items-center gap-1 text-xs text-red-400"
                      >
                        <Trash size={14} /> {ui.videoIris.delete}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Iris Pricing & Banners */}
            <section className="border border-white/15 bg-zinc-950 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
                <h2 className="text-base font-bold uppercase tracking-wider text-white">
                  {ui.videoIris.irisPricingHeading} ({editLang.toUpperCase()})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateLangT((t) => ({
                      ...t,
                      iris: {
                        ...t.iris,
                        pricingRows: [
                          ...t.iris.pricingRows,
                          { label: ui.videoIris.newFormat, single: '0', together: '0' },
                        ],
                      },
                    }))
                  }
                  className="cursor-pointer inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 text-xs font-bold uppercase text-black"
                >
                  <Plus size={14} />
                  <span>{ui.videoIris.addPriceRow}</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {tLang.iris.pricingRows.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      value={row.label}
                      onChange={(e) =>
                        updateLangT((t) => ({
                          ...t,
                          iris: {
                            ...t.iris,
                            pricingRows: t.iris.pricingRows.map((r, i) =>
                              i === idx ? { ...r, label: e.target.value } : r
                            ),
                          },
                        }))
                      }
                      className="col-span-5 border border-white/20 bg-black px-3 py-2 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={row.single}
                      onChange={(e) =>
                        updateLangT((t) => ({
                          ...t,
                          iris: {
                            ...t.iris,
                            pricingRows: t.iris.pricingRows.map((r, i) =>
                              i === idx ? { ...r, single: e.target.value } : r
                            ),
                          },
                        }))
                      }
                      placeholder="Single"
                      className="col-span-3 border border-white/20 bg-black px-3 py-2 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={row.together}
                      onChange={(e) =>
                        updateLangT((t) => ({
                          ...t,
                          iris: {
                            ...t.iris,
                            pricingRows: t.iris.pricingRows.map((r, i) =>
                              i === idx ? { ...r, together: e.target.value } : r
                            ),
                          },
                        }))
                      }
                      placeholder="Together"
                      className="col-span-3 border border-white/20 bg-black px-3 py-2 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateLangT((t) => ({
                          ...t,
                          iris: {
                            ...t.iris,
                            pricingRows: t.iris.pricingRows.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      className="cursor-pointer col-span-1 flex justify-center text-red-400"
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-4">
                <ImageUploadSlot
                  label={ui.videoIris.decorBanner}
                  value={draft.irisAssets.decorBanner}
                  aspectClass="aspect-[910/480]"
                  ui={ui}
                  onChange={(url) =>
                    updateDraft((p) => ({ ...p, irisAssets: { ...p.irisAssets, decorBanner: url } }))
                  }
                />
                <ImageUploadSlot
                  label={ui.videoIris.dateBanner}
                  value={draft.irisAssets.dateBanner}
                  aspectClass="aspect-[910/480]"
                  ui={ui}
                  onChange={(url) =>
                    updateDraft((p) => ({ ...p, irisAssets: { ...p.irisAssets, dateBanner: url } }))
                  }
                />
                <ImageUploadSlot
                  label={ui.videoIris.matteImg}
                  value={draft.irisAssets.matteImg}
                  ui={ui}
                  onChange={(url) =>
                    updateDraft((p) => ({ ...p, irisAssets: { ...p.irisAssets, matteImg: url } }))
                  }
                />
                <ImageUploadSlot
                  label={ui.videoIris.glossImg}
                  value={draft.irisAssets.glossImg}
                  ui={ui}
                  onChange={(url) =>
                    updateDraft((p) => ({ ...p, irisAssets: { ...p.irisAssets, glossImg: url } }))
                  }
                />
                <ImageUploadSlot
                  label={ui.videoIris.voucherImg}
                  value={draft.irisAssets.voucherVisual}
                  ui={ui}
                  onChange={(url) =>
                    updateDraft((p) => ({ ...p, irisAssets: { ...p.irisAssets, voucherVisual: url } }))
                  }
                />
              </div>
            </section>

            {/* Graphic Designer */}
            <section className="border border-white/15 bg-zinc-950 p-6 space-y-4">
              <h2 className="text-base font-bold uppercase tracking-wider text-white border-b border-white/15 pb-3">
                {ui.videoIris.graphicHeading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase text-white/70">{ui.videoIris.cvUrlLabel}</label>
                    <input
                      type="url"
                      value={draft.contact.cvPdfUrl}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          contact: { ...p.contact, cvPdfUrl: e.target.value },
                        }))
                      }
                      className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase text-white/70">
                      {ui.videoIris.pdfTextLabel} ({editLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={tLang.graphicDesigner.downloadLabel}
                      onChange={(e) =>
                        updateLangT((t) => ({
                          ...t,
                          graphicDesigner: { ...t.graphicDesigner, downloadLabel: e.target.value },
                        }))
                      }
                      className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>

                <ImageUploadSlot
                  label={ui.videoIris.showcaseImg}
                  value={draft.graphicDesignerShowcase}
                  aspectClass="aspect-[1210/660]"
                  ui={ui}
                  onChange={(url) => updateDraft((p) => ({ ...p, graphicDesignerShowcase: url }))}
                />
              </div>
            </section>
          </div>
        )}

        {/* TAB 6: MEDIA LIBRARY */}
        {activeTab === 'media' && <MediaLibraryTab ui={ui} />}

        {/* TAB 7: CONTACTS & SETTINGS */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="border border-white/15 bg-zinc-950 p-6 space-y-4">
              <h2 className="text-base font-bold uppercase tracking-wider text-white border-b border-white/15 pb-3">
                {ui.settings.contactsHeading}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs uppercase text-white/70">{ui.settings.phoneGE}</label>
                  <input
                    type="text"
                    value={draft.contact.phoneGE}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, contact: { ...p.contact, phoneGE: e.target.value } }))
                    }
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase text-white/70">{ui.settings.phonePL}</label>
                  <input
                    type="text"
                    value={draft.contact.phonePL}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, contact: { ...p.contact, phonePL: e.target.value } }))
                    }
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs uppercase text-white/70">{ui.settings.email}</label>
                <input
                  type="email"
                  value={draft.contact.email}
                  onChange={(e) =>
                    updateDraft((p) => ({ ...p, contact: { ...p.contact, email: e.target.value } }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs uppercase text-white/70">
                  {ui.settings.location} ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={tLang.contact.visitValue}
                  onChange={(e) =>
                    updateLangT((t) => ({ ...t, contact: { ...t.contact, visitValue: e.target.value } }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs uppercase text-white/70">
                  {ui.settings.copyright} ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={tLang.contact.copyright}
                  onChange={(e) =>
                    updateLangT((t) => ({ ...t, contact: { ...t.contact, copyright: e.target.value } }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {(['instagram', 'facebook', 'linkedin', 'behance'] as const).map((net) => (
                  <div key={net} className="space-y-1">
                    <label className="text-xs uppercase text-white/70">{net}</label>
                    <input
                      type="url"
                      value={draft.contact.socials[net]}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          contact: {
                            ...p.contact,
                            socials: { ...p.contact.socials, [net]: e.target.value },
                          },
                        }))
                      }
                      className="w-full border border-white/20 bg-black px-3 py-2 text-xs text-white"
                    />
                  </div>
                ))}
              </div>
            </section>

            <div className="space-y-6">
              <section className="border border-white/15 bg-zinc-950 p-6 space-y-4">
                <h2 className="text-base font-bold uppercase tracking-wider text-white border-b border-white/15 pb-3">
                  {ui.settings.passwordHeading}
                </h2>
                <form onSubmit={handlePasswordChange} className="space-y-3">
                  <input
                    type="password"
                    required
                    value={curPass}
                    onChange={(e) => setCurPass(e.target.value)}
                    placeholder={ui.settings.currentPass}
                    className="w-full border border-white/20 bg-black px-3 py-2.5 text-sm text-white"
                  />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder={ui.settings.newPass}
                    className="w-full border border-white/20 bg-black px-3 py-2.5 text-sm text-white"
                  />
                  {passMsg && (
                    <p className={passMsg.type === 'ok' ? 'text-xs text-[#25D366]' : 'text-xs text-red-400'}>
                      {passMsg.text}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="cursor-pointer bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-zinc-200"
                  >
                    {ui.settings.updatePassBtn}
                  </button>
                </form>
              </section>

              <section className="border border-white/15 bg-zinc-950 p-6 space-y-4">
                <h2 className="text-base font-bold uppercase tracking-wider text-white border-b border-white/15 pb-3">
                  {ui.settings.backupHeading}
                </h2>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleRestoreBackup}
                    className="cursor-pointer inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-xs font-semibold uppercase text-white hover:bg-white hover:text-black transition-colors"
                  >
                    <ArrowCounterClockwise size={15} />
                    <span>{ui.settings.restorePrev}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="cursor-pointer inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-xs font-semibold uppercase text-white hover:bg-white hover:text-black transition-colors"
                  >
                    <DownloadSimple size={15} />
                    <span>{ui.settings.exportJson}</span>
                  </button>

                  <label className="cursor-pointer inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-xs font-semibold uppercase text-white hover:bg-white hover:text-black transition-colors">
                    <UploadSimple size={15} />
                    <span>{ui.settings.importJson}</span>
                    <input
                      type="file"
                      accept="application/json"
                      className="hidden"
                      onChange={(e) => {
                        void handleImportJson(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                  </label>

                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="cursor-pointer inline-flex items-center gap-2 border border-red-500/40 px-4 py-2.5 text-xs font-semibold uppercase text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                  >
                    <Trash size={15} />
                    <span>{ui.settings.resetDefaults}</span>
                  </button>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
