import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Database,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Hammer,
  Inbox,
  LayoutDashboard,
  Lock,
  Mail,
  Menu,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Sofa,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import { useContentStore } from '../context/contentStore.js';
import { getGalleryStudyHref } from '../data/divisions.js';
import '../styles/admin.css';

const DEFAULT_ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || '2014';
const AUTH_SESSION_KEY = 'jp_admin_unlocked_v1';
const ADMIN_PIN_STORAGE_KEY = 'jp_admin_pin_v1';

function getStoredAdminPin() {
  if (typeof window === 'undefined') return String(DEFAULT_ADMIN_PASSCODE);
  return window.localStorage.getItem(ADMIN_PIN_STORAGE_KEY) || String(DEFAULT_ADMIN_PASSCODE);
}

const NAV_GROUPS = [
  {
    group: 'Workspace',
    items: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'enquiries', label: 'Enquiries', icon: Inbox },
    ],
  },
  {
    group: 'Content',
    items: [
      { id: 'projects', label: 'Projects', icon: FolderKanban, livePath: '/projects' },
    ],
  },
  {
    group: 'System',
    items: [
      { id: 'backup', label: 'Backup / JSON', icon: Database },
      { id: 'security', label: 'PIN & Security', icon: Lock },
    ],
  },
];

const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);
const PROJECT_CATEGORIES = ['Developments', 'Architecture', 'Interior'];
const PAGE_SIZE = 6;
const TARGET_COVER_RATIO = 16 / 9;
const COVER_RATIO_TOLERANCE = 0.25;

function formatImageRatio(width, height) {
  if (!width || !height) return '—';
  const ratio = width / height;
  if (Math.abs(ratio - TARGET_COVER_RATIO) <= 0.08) return '16:9';
  return `${ratio.toFixed(2)}:1`;
}

const EMPTY_PROJECT_FORM = {
  name: '',
  subtitle: '',
  location: '',
  year: '2025',
  size: '',
  categories: ['Architecture'],
  image: '',
  gallery: [],
  documents: [],
  desc: '',
  featuredInSelectedWorks: false,
  showInWhatWeBuild: false,
};

const CATEGORY_TO_DISCIPLINE_SLUG = {
  Developments: 'construction',
  Architecture: 'architecture',
  Interior: 'interior-design',
};

const EMPTY_STUDY_FORM = {
  title: '',
  location: '',
  src: '',
  gallery: [],
  documents: [],
  desc: '',
  showInWhatWeBuild: false,
};

function compressImageFile(file, maxWidth = 1400, quality = 0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const webpUrl = canvas.toDataURL('image/webp', quality);
        resolve(
          webpUrl.startsWith('data:image/webp')
            ? webpUrl
            : canvas.toDataURL('image/jpeg', quality)
        );
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Dedicated architectural Admin Panel (/admin) with grouped sidebar, topbar search,
 * data table / visual grid views, slide-over editor drawer, and Enquiries reader.
 */
export function AdminPage() {
  const {
    projects,
    galleries,
    disciplineImages,
    enquiries,
    storageError,
    getDivisionFeed,
    addProject,
    updateProject,
    deleteProject,
    moveProject,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    moveGalleryItem,
    setDisciplineImage,
    deleteEnquiry,
    resetAllDefaults,
    importAllJson,
  } = useContentStore();

  const [unlocked, setUnlocked] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(AUTH_SESSION_KEY) === '1';
  });
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');
  const [pinForm, setPinForm] = useState({ current: '', next: '', confirm: '' });
  const [pinError, setPinError] = useState('');

  const [activeNav, setActiveNav] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT_FORM);
  const [studyForm, setStudyForm] = useState(EMPTY_STUDY_FORM);
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [toast, setToast] = useState('');
  const [coverMetricsState, setCoverMetricsState] = useState({ src: '', metrics: null });
  const importInputRef = useRef(null);

  const requestConfirm = ({ title, message, confirmLabel = 'Confirm', tone = 'primary', onConfirm }) => {
    setConfirmDialog({ title, message, confirmLabel, tone, onConfirm });
  };

  useEffect(() => {
    if (!confirmDialog) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setConfirmDialog(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmDialog]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(id);
  }, [toast]);

  const activeToast = storageError || toast;

  const counts = useMemo(() => {
    const conProjects = projects.filter((p) => p.categories.includes('Developments')).length;
    const arcProjects = projects.filter((p) => p.categories.includes('Architecture')).length;
    const intProjects = projects.filter((p) => p.categories.includes('Interior')).length;
    return {
      projects: projects.length,
      conProjects,
      arcProjects,
      intProjects,
      conGallery: (galleries.construction || []).length,
      arcGallery: (galleries.architecture || []).length,
      intGallery: (galleries['interior-design'] || []).length,
      construction: getDivisionFeed('construction').length,
      architecture: getDivisionFeed('architecture').length,
      'interior-design': getDivisionFeed('interior-design').length,
      enquiries: enquiries.length,
    };
  }, [projects, galleries, enquiries.length, getDivisionFeed]);

  const currentNavMeta = ALL_NAV_ITEMS.find((i) => i.id === activeNav) || ALL_NAV_ITEMS[0];
  const isProjectsTab = activeNav === 'projects';
  const isDivisionTab =
    activeNav === 'construction' ||
    activeNav === 'architecture' ||
    activeNav === 'interior-design';

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (isProjectsTab) {
      return projects.filter((p) => {
        const matchesCat =
          projectFilter === 'All' || (p.categories || []).includes(projectFilter);
        if (!matchesCat) return false;
        return (
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
        );
      });
    }
    if (isDivisionTab) {
      const list = galleries[activeNav] || [];
      return list
        .map((item, idx) => ({ ...item, _index: idx }))
        .filter(
          (item) =>
            !q ||
            item.title.toLowerCase().includes(q) ||
            item.location.toLowerCase().includes(q)
        );
    }
    return [];
  }, [activeNav, galleries, isDivisionTab, isProjectsTab, projectFilter, projects, search]);

  const totalPages = Math.max(1, Math.ceil(visibleItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const paginatedItems = visibleItems.slice(pageStart, pageStart + PAGE_SIZE);

  const activeEnquiry =
    enquiries.find((e) => e.id === selectedEnquiryId) || enquiries[0] || null;

  const isDuplicateImageUrl = (url, ignoreKind, ignoreKey) => {
    const clean = (url || '').trim().split('?')[0];
    if (!clean || clean.startsWith('data:')) return '';
    for (const p of projects) {
      if (ignoreKind === 'project' && p.slug === ignoreKey) continue;
      if (p.image.split('?')[0] === clean) return `Projects (${p.name})`;
    }
    for (const [divKey, list] of Object.entries(galleries)) {
      for (let i = 0; i < (list || []).length; i += 1) {
        if (ignoreKind === divKey && i === ignoreKey) continue;
        if (list[i].src.split('?')[0] === clean) return `${divKey} (${list[i].title})`;
      }
    }
    return '';
  };

  const projectDupTarget = drawerOpen
    ? isDuplicateImageUrl(projectForm.image, 'project', editingKey)
    : '';
  const studyDupTarget = drawerOpen
    ? isDuplicateImageUrl(studyForm.src, activeNav, editingKey)
    : '';

  const activeCoverSrc = drawerOpen
    ? isProjectsTab || activeNav === 'overview'
      ? projectForm.image
      : studyForm.src
    : '';

  const coverMetrics =
    (activeCoverSrc || '').trim() && coverMetricsState.src === activeCoverSrc.trim()
      ? coverMetricsState.metrics
      : null;

  useEffect(() => {
    const src = (activeCoverSrc || '').trim();
    if (!src) return undefined;
    let cancelled = false;
    const probe = new Image();
    probe.onload = () => {
      if (cancelled) return;
      const width = probe.naturalWidth || 0;
      const height = probe.naturalHeight || 0;
      if (!width || !height) {
        setCoverMetricsState({ src, metrics: null });
        return;
      }
      const ratio = width / height;
      const ratioMatch = Math.abs(ratio - TARGET_COVER_RATIO) <= COVER_RATIO_TOLERANCE;
      setCoverMetricsState({
        src,
        metrics: {
          ratioLabel: formatImageRatio(width, height),
          isValid: ratioMatch,
        },
      });
    };
    probe.onerror = () => {
      if (!cancelled) setCoverMetricsState({ src, metrics: null });
    };
    probe.src = src;
    return () => {
      cancelled = true;
    };
  }, [activeCoverSrc]);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passcodeInput.trim() === getStoredAdminPin()) {
      window.sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      setUnlocked(true);
      setAuthError('');
      setPasscodeInput('');
    } else {
      setAuthError('Incorrect PIN.');
    }
  };

  const handlePinUpdate = (e) => {
    e.preventDefault();
    const current = pinForm.current.trim();
    const next = pinForm.next.trim();
    const confirm = pinForm.confirm.trim();

    if (current !== getStoredAdminPin()) {
      setPinError('Current PIN is incorrect.');
      return;
    }
    if (next.length < 4) {
      setPinError('New PIN must be at least 4 characters.');
      return;
    }
    if (next !== confirm) {
      setPinError('New PIN and confirmation do not match.');
      return;
    }

    window.localStorage.setItem(ADMIN_PIN_STORAGE_KEY, next);
    setPinForm({ current: '', next: '', confirm: '' });
    setPinError('');
    setToast('Studio PIN updated');
  };

  const handlePinResetToDefault = () => {
    requestConfirm({
      title: 'Reset Studio PIN to Default?',
      message: 'This clears your custom PIN and restores the default studio PIN.',
      confirmLabel: 'Reset PIN',
      tone: 'danger',
      onConfirm: () => {
        window.localStorage.removeItem(ADMIN_PIN_STORAGE_KEY);
        setPinForm({ current: '', next: '', confirm: '' });
        setPinError('');
        setToast('Studio PIN reset to default');
      },
    });
  };

  const handleLock = () => {
    requestConfirm({
      title: 'Lock Admin Panel?',
      message: 'You will need your studio PIN to sign back into the console.',
      confirmLabel: 'Lock Panel',
      onConfirm: () => {
        window.sessionStorage.removeItem(AUTH_SESSION_KEY);
        setUnlocked(false);
        setPasscodeInput('');
      },
    });
  };

  const switchSection = (id) => {
    setActiveNav(id);
    setSidebarOpen(false);
    setSearch('');
    setProjectFilter('All');
    setPage(1);
    setDrawerOpen(false);
    setEditingKey(null);
  };

  const openAddDrawer = (targetTab = activeNav) => {
    if (
      targetTab === 'overview' ||
      targetTab === 'enquiries' ||
      targetTab === 'backup' ||
      targetTab === 'security'
    ) {
      setActiveNav('projects');
    }
    setEditingKey(null);
    setProjectForm(EMPTY_PROJECT_FORM);
    setStudyForm(EMPTY_STUDY_FORM);
    setDrawerOpen(true);
  };

  const openEditProject = (p) => {
    setActiveNav('projects');
    setEditingKey(p.slug);
    const matchesWhatWeBuild = (p.categories || []).some((cat) => {
      const slug = CATEGORY_TO_DISCIPLINE_SLUG[cat];
      return slug && p.image && disciplineImages?.[slug] === p.image;
    });
    setProjectForm({
      name: p.name || '',
      subtitle: p.subtitle || '',
      location: p.location || '',
      year: p.year || '',
      size: p.size || '',
      categories: Array.isArray(p.categories) && p.categories.length ? p.categories : ['Architecture'],
      image: p.image || '',
      gallery: Array.isArray(p.gallery) ? p.gallery : [],
      documents: Array.isArray(p.documents) ? p.documents : [],
      desc: p.desc || '',
      featuredInSelectedWorks: Boolean(p.featuredInSelectedWorks),
      showInWhatWeBuild: matchesWhatWeBuild,
    });
    setDrawerOpen(true);
  };

  const openEditStudy = (item) => {
    setEditingKey(item._index);
    setStudyForm({
      title: item.title || '',
      location: item.location || '',
      src: item.src || '',
      gallery: Array.isArray(item.gallery) ? item.gallery : [],
      documents: Array.isArray(item.documents) ? item.documents : [],
      desc: item.desc || '',
      showInWhatWeBuild: Boolean(item.src && disciplineImages?.[activeNav] === item.src),
    });
    setDrawerOpen(true);
  };

  const handleImageUpload = async (event, targetType) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file);
    if (targetType === 'project') {
      setProjectForm((prev) => ({ ...prev, image: compressed }));
    } else {
      setStudyForm((prev) => ({ ...prev, src: compressed }));
    }
    event.target.value = '';
  };

  const handleMultiGalleryUpload = async (event, targetType) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const compressed = await Promise.all(files.map((f) => compressImageFile(f)));
    if (targetType === 'project') {
      setProjectForm((prev) => ({
        ...prev,
        gallery: [...(prev.gallery || []), ...compressed],
      }));
    } else {
      setStudyForm((prev) => ({
        ...prev,
        gallery: [...(prev.gallery || []), ...compressed],
      }));
    }
    event.target.value = '';
  };

  const handleRemoveGalleryImage = (targetType, removeIdx) => {
    if (targetType === 'project') {
      setProjectForm((prev) => ({
        ...prev,
        gallery: (prev.gallery || []).filter((_, i) => i !== removeIdx),
      }));
    } else {
      setStudyForm((prev) => ({
        ...prev,
        gallery: (prev.gallery || []).filter((_, i) => i !== removeIdx),
      }));
    }
  };

  const handleDocumentUpload = async (event, targetType) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const docs = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                name: file.name,
                label: file.name.replace(/\.[^/.]+$/, ''),
                dataUrl: String(reader.result || ''),
              });
            reader.readAsDataURL(file);
          })
      )
    );
    if (targetType === 'project') {
      setProjectForm((prev) => ({
        ...prev,
        documents: [...(prev.documents || []), ...docs],
      }));
    } else {
      setStudyForm((prev) => ({
        ...prev,
        documents: [...(prev.documents || []), ...docs],
      }));
    }
    event.target.value = '';
  };

  const handleDocumentLabelChange = (targetType, docIdx, nextLabel) => {
    if (targetType === 'project') {
      setProjectForm((prev) => ({
        ...prev,
        documents: (prev.documents || []).map((doc, i) =>
          i === docIdx ? { ...doc, label: nextLabel } : doc
        ),
      }));
    } else {
      setStudyForm((prev) => ({
        ...prev,
        documents: (prev.documents || []).map((doc, i) =>
          i === docIdx ? { ...doc, label: nextLabel } : doc
        ),
      }));
    }
  };

  const handleRemoveDocument = (targetType, removeIdx) => {
    if (targetType === 'project') {
      setProjectForm((prev) => ({
        ...prev,
        documents: (prev.documents || []).filter((_, i) => i !== removeIdx),
      }));
    } else {
      setStudyForm((prev) => ({
        ...prev,
        documents: (prev.documents || []).filter((_, i) => i !== removeIdx),
      }));
    }
  };

  const toggleProjectCategory = (cat) => {
    setProjectForm((prev) => {
      const exists = prev.categories.includes(cat);
      const next = exists
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat];
      return { ...prev, categories: next.length ? next : [cat] };
    });
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    if (!(projectForm.name || '').trim() || !(projectForm.location || '').trim()) return;
    const { showInWhatWeBuild, ...restForm } = projectForm;
    const payload = {
      ...restForm,
      name: (projectForm.name || '').trim(),
      subtitle: (projectForm.subtitle || '').trim() || 'Architectural Commission',
      location: (projectForm.location || '').trim().toUpperCase(),
      year: (projectForm.year || '').trim() || '2025',
      size: (projectForm.size || '').trim() || 'Studio Spec',
      image: (projectForm.image || '').trim() || '/assets/justdial/jd-01.webp',
      gallery: Array.isArray(projectForm.gallery) ? projectForm.gallery : [],
      documents: Array.isArray(projectForm.documents) ? projectForm.documents : [],
      desc:
        (projectForm.desc || '').trim() ||
        `${(projectForm.name || '').trim()} in ${(projectForm.location || '').trim()}.`,
      featuredInSelectedWorks: Boolean(projectForm.featuredInSelectedWorks),
    };
    const targetSlugs = payload.categories
      .map((cat) => CATEGORY_TO_DISCIPLINE_SLUG[cat])
      .filter(Boolean);
    requestConfirm({
      title: editingKey ? 'Save Project Changes?' : 'Add New Project?',
      message: editingKey
        ? `Update "${payload.name}" in your live portfolio catalog?`
        : `Publish "${payload.name}" to your live portfolio catalog?`,
      confirmLabel: editingKey ? 'Save Changes' : 'Add Project',
      onConfirm: () => {
        if (editingKey) {
          const prevProject = projects.find((p) => p.slug === editingKey);
          Object.values(CATEGORY_TO_DISCIPLINE_SLUG).forEach((slug) => {
            if (showInWhatWeBuild && targetSlugs.includes(slug)) {
              setDisciplineImage(slug, payload.image);
            } else if (prevProject && disciplineImages?.[slug] === prevProject.image) {
              setDisciplineImage(slug, '');
            }
          });
          updateProject(editingKey, payload);
          setToast(`Updated "${payload.name}"`);
        } else {
          if (showInWhatWeBuild) {
            targetSlugs.forEach((slug) => {
              setDisciplineImage(slug, payload.image);
            });
          }
          addProject(payload);
          setToast(`Added "${payload.name}" to Projects`);
        }
        setDrawerOpen(false);
        setEditingKey(null);
      },
    });
  };

  const handleStudySubmit = (e) => {
    e.preventDefault();
    if (!(studyForm.title || '').trim() || !(studyForm.location || '').trim()) return;
    const { showInWhatWeBuild } = studyForm;
    const payload = {
      title: (studyForm.title || '').trim(),
      location: (studyForm.location || '').trim(),
      src: (studyForm.src || '').trim() || '/assets/justdial/jd-10.webp',
      gallery: Array.isArray(studyForm.gallery) ? studyForm.gallery : [],
      documents: Array.isArray(studyForm.documents) ? studyForm.documents : [],
      desc: (studyForm.desc || '').trim(),
    };
    requestConfirm({
      title: editingKey !== null ? 'Save Study Changes?' : `Add to ${currentNavMeta.label}?`,
      message: editingKey !== null
        ? `Save updates to "${payload.title}" in ${currentNavMeta.label}?`
        : `Add "${payload.title}" to the top of ${currentNavMeta.label}?`,
      confirmLabel: editingKey !== null ? 'Save Changes' : 'Add Study',
      onConfirm: () => {
        if (editingKey !== null) {
          const prevStudy = (galleries[activeNav] || [])[editingKey];
          if (showInWhatWeBuild) {
            setDisciplineImage(activeNav, payload.src);
          } else if (prevStudy && disciplineImages?.[activeNav] === prevStudy.src) {
            setDisciplineImage(activeNav, '');
          }
          updateGalleryItem(activeNav, editingKey, payload);
          setToast(`Updated "${payload.title}"`);
        } else {
          if (showInWhatWeBuild) {
            setDisciplineImage(activeNav, payload.src);
          }
          addGalleryItem(activeNav, payload);
          setToast(`Added "${payload.title}" to ${currentNavMeta.label}`);
        }
        setDrawerOpen(false);
        setEditingKey(null);
      },
    });
  };

  const handleExport = () => {
    requestConfirm({
      title: 'Export Catalog JSON?',
      message: 'Download a full backup of Projects, Construction, Architecture, Interior Design, and Enquiries.',
      confirmLabel: 'Export JSON',
      onConfirm: () => {
        const payload = JSON.stringify({ projects, galleries, enquiries }, null, 2);
        const blob = new Blob([payload], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'jp-buildtech-admin-export.json';
        a.click();
        URL.revokeObjectURL(url);
        setToast('Exported catalog JSON');
      },
    });
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      requestConfirm({
        title: 'Import & Overwrite Catalog?',
        message: `Replace current catalog data with "${file.name}"? This cannot be undone.`,
        confirmLabel: 'Import JSON',
        tone: 'danger',
        onConfirm: () => {
          try {
            importAllJson(content);
            setToast('Imported catalog JSON');
          } catch {
            setToast('Invalid JSON file');
          }
        },
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  if (!unlocked) {
    return (
      <div className="ap-auth-shell" aria-label="Admin Panel Login">
        <div className="ap-auth-visual">
          <img
            src="/assets/justdial/jd-12.webp"
            alt="JP build_tech residential architecture"
            className="ap-auth-visual-img"
            decoding="async"
          />
          <div className="ap-auth-visual-scrim" aria-hidden="true" />
          <div className="ap-auth-visual-content">
            <span className="ap-auth-visual-tag">ANAND, GUJARAT</span>
            <h2 className="ap-auth-visual-heading">
              Design, Build &amp;
              <br />
              Portfolio Archive.
            </h2>
            <p className="ap-auth-visual-meta">
              208, Devshikhar Commercial Complex · Ganesh Chowkdi, Anand
            </p>
          </div>
        </div>

        <div className="ap-auth-panel">
          <div className="ap-auth-panel-inner">
            <div className="ap-auth-logo-wrap">
              <img
                src="/assets/jp-buildtech-logo.svg"
                alt="JP build_tech"
                className="ap-auth-logo"
                decoding="async"
              />
            </div>

            <div className="ap-auth-header">
              <span className="ap-auth-eyebrow">ADMINISTRATION</span>
              <h1 className="ap-auth-title">Sign In</h1>
              <p className="ap-auth-desc">
                Enter your studio PIN to manage Projects, Construction, Architecture, Interior Design, and client Enquiries.
              </p>
            </div>

            <form onSubmit={handleUnlock} className="admin-form ap-auth-form">
              <label className="admin-field">
                <span>Studio PIN</span>
                <div className="ap-pass-wrap">
                  <input
                    id="admin-pin"
                    name="pin"
                    type={showPass ? 'text' : 'password'}
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Enter studio PIN"
                    autoComplete="current-password"
                    autoFocus
                    required
                  />
                  <button
                    type="button"
                    className="ap-pass-toggle"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Hide PIN' : 'Show PIN'}
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </label>

              {authError && (
                <p className="contact-feedback is-error" role="alert">
                  {authError}
                </p>
              )}

              <div className="ap-auth-actions">
                <button type="submit" className="ap-btn-primary ap-auth-submit">
                  <Unlock size={14} aria-hidden="true" />
                  <span>Unlock Console</span>
                </button>
                <Link to="/" className="ap-btn-secondary">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Back to Website</span>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ap-shell">
      <aside className={`ap-sidebar ${sidebarOpen ? 'is-open' : ''}`} aria-label="Admin Navigation">
        <div className="ap-brand">
          <div className="ap-brand-lockup">
            <img src="/assets/jp-buildtech-logo.svg" alt="JP build_tech" className="ap-brand-mark" decoding="async" />
            <p className="ap-brand-sub">ADMIN PANEL</p>
          </div>
          <button
            type="button"
            className="ap-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="ap-nav-groups">
          {NAV_GROUPS.map((group) => (
            <div key={group.group}>
              <p className="ap-nav-group-label">{group.group}</p>
              <div className="ap-nav-list">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = item.id === activeNav;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`ap-nav-btn ${active ? 'is-active' : ''}`}
                      onClick={() => switchSection(item.id)}
                    >
                      <span className="ap-nav-left">
                        <Icon size={16} strokeWidth={1.8} />
                        <span>{item.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="ap-sidebar-foot">
          <Link to="/" className="ap-foot-link">
            <ArrowLeft size={15} />
            <span>Back to Website</span>
          </Link>
          <button type="button" className="ap-foot-btn" onClick={handleLock}>
            <Lock size={15} />
            <span>Lock Panel</span>
          </button>
        </div>
      </aside>

      <div className="ap-main">
        <header className="ap-topbar">
          <div className="ap-topbar-left">
            <button
              type="button"
              className="ap-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={18} />
            </button>
            <div className="ap-breadcrumb">
              <span>Admin / {currentNavMeta.label}</span>
              <h1>{currentNavMeta.label}</h1>
            </div>
          </div>

          <div className="ap-topbar-right">
            {(isProjectsTab || isDivisionTab) && (
              <div className="ap-search-box">
                <Search size={14} aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder={`Search ${currentNavMeta.label.toLowerCase()}...`}
                />
              </div>
            )}

            {currentNavMeta.livePath && (
              <Link to={currentNavMeta.livePath} className="ap-btn-secondary">
                <span>View Page</span>
                <ArrowUpRight size={14} />
              </Link>
            )}

            {(isProjectsTab || isDivisionTab || activeNav === 'overview') && (
              <button
                type="button"
                className="ap-btn-primary"
                onClick={() => openAddDrawer(activeNav)}
              >
                <Plus size={15} />
                <span>Add {isDivisionTab ? 'Study' : 'Project'}</span>
              </button>
            )}
          </div>
        </header>

        <div className="ap-content">
          {activeNav === 'overview' && (
            <>
              <div className="ap-kpi-grid">
                {[
                  {
                    id: 'projects',
                    label: 'Projects',
                    val: counts.projects,
                    hint: `${counts.arcProjects} Arc · ${counts.intProjects} Int · ${counts.conProjects} Con`,
                    icon: FolderKanban,
                  },
                  {
                    id: 'construction',
                    label: 'Construction',
                    val: counts.construction,
                    hint: `${counts.conProjects} projects · ${counts.conGallery} gallery`,
                    icon: Hammer,
                  },
                  {
                    id: 'architecture',
                    label: 'Architecture',
                    val: counts.architecture,
                    hint: `${counts.arcProjects} projects · ${counts.arcGallery} gallery`,
                    icon: Building2,
                  },
                  {
                    id: 'interior-design',
                    label: 'Interior Design',
                    val: counts['interior-design'],
                    hint: `${counts.intProjects} projects · ${counts.intGallery} gallery`,
                    icon: Sofa,
                  },
                  {
                    id: 'enquiries',
                    label: 'Enquiries',
                    val: counts.enquiries,
                    hint: counts.enquiries === 0 ? 'Inbox clear' : `${counts.enquiries} received`,
                    icon: Inbox,
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <button
                      key={kpi.id}
                      type="button"
                      className="ap-kpi-card"
                      onClick={() =>
                        switchSection(kpi.id === 'enquiries' ? 'enquiries' : 'projects')
                      }
                    >
                      <div className="ap-kpi-top">
                        <span className="ap-kpi-icon">
                          <Icon size={17} />
                        </span>
                        <ArrowUpRight size={14} color="#6b7699" />
                      </div>
                      <strong className="ap-kpi-val">{kpi.val}</strong>
                      <span className="ap-kpi-label">{kpi.label}</span>
                      <span className="ap-kpi-hint">{kpi.hint}</span>
                    </button>
                  );
                })}
              </div>

              <div className="ap-panel">
                <div className="ap-panel-head">
                  <h2>Recent Projects</h2>
                  <button
                    type="button"
                    className="ap-btn-secondary"
                    onClick={() => switchSection('projects')}
                  >
                    <span>Manage All ({projects.length})</span>
                  </button>
                </div>
                <div className="ap-card-grid">
                  {projects.slice(0, 6).map((p) => (
                    <div key={p.slug} className="ap-card">
                      <div className="ap-card-img">
                        <img src={p.image} alt={p.name} loading="lazy" />
                      </div>
                      <div className="ap-card-body">
                        <div className="ap-table-title">{p.name}</div>
                        <span className="ap-mono">
                          {[p.year || p.code, p.location].filter(Boolean).join(' · ')}
                        </span>
                        <div className="ap-pill-row">
                          {p.categories.map((cat) => (
                            <span key={cat} className="ap-pill">
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="ap-card-foot">
                        <Link
                          to={`/projects/${p.slug}`}
                          className="ap-icon-btn"
                          title="Open live detail"
                        >
                          <ArrowUpRight size={14} />
                        </Link>
                        <button
                          type="button"
                          className="ap-icon-btn"
                          onClick={() => openEditProject(p)}
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {(isProjectsTab || isDivisionTab) && (
            <div className="ap-panel" style={{ marginTop: 0 }}>
              <div className="ap-panel-head" style={{ flexWrap: 'wrap', gap: 12 }}>
                <h2>
                  {currentNavMeta.label} ({visibleItems.length})
                </h2>

                {isProjectsTab && (
                  <div className="admin-cat-pills" role="group" aria-label="Filter projects by division">
                    {['All', ...PROJECT_CATEGORIES].map((cat) => {
                      const count =
                        cat === 'All'
                          ? counts.projects
                          : cat === 'Developments'
                          ? counts.conProjects
                          : cat === 'Architecture'
                          ? counts.arcProjects
                          : counts.intProjects;
                      return (
                        <button
                          key={cat}
                          type="button"
                          className={`admin-cat-btn ${projectFilter === cat ? 'is-active' : ''}`}
                          onClick={() => {
                            setProjectFilter(cat);
                            setPage(1);
                          }}
                        >
                          {cat} ({count})
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="ap-card-grid">
                {isProjectsTab
                  ? paginatedItems.map((p, idx) => {
                      const realIdx = pageStart + idx;
                      return (
                      <div key={p.slug} className="ap-card">
                        <div className="ap-card-img">
                          <img src={p.image} alt={p.name} loading="lazy" />
                        </div>
                        <div className="ap-card-body">
                          <div className="ap-table-title">{p.name}</div>
                          <span className="ap-mono">
                            {[p.year || p.code, p.location, p.size || p.subtitle]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                          <div className="ap-pill-row">
                            {p.categories.map((cat) => (
                              <span key={cat} className="ap-pill">
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="ap-card-foot">
                          <div style={{ display: 'flex', gap: 6 }}>
                            {!search && projectFilter === 'All' && (
                              <>
                                <button
                                  type="button"
                                  className="ap-icon-btn"
                                  disabled={realIdx === 0}
                                  onClick={() =>
                                    requestConfirm({
                                      title: 'Move Project Up?',
                                      message: `Move "${p.name}" higher in the portfolio order?`,
                                      confirmLabel: 'Move Up',
                                      onConfirm: () => {
                                        moveProject(p.slug, -1);
                                        setToast(`Moved "${p.name}" up`);
                                      },
                                    })
                                  }
                                  title="Move up"
                                >
                                  <ChevronUp size={14} />
                                </button>
                                <button
                                  type="button"
                                  className="ap-icon-btn"
                                  disabled={realIdx === visibleItems.length - 1}
                                  onClick={() =>
                                    requestConfirm({
                                      title: 'Move Project Down?',
                                      message: `Move "${p.name}" lower in the portfolio order?`,
                                      confirmLabel: 'Move Down',
                                      onConfirm: () => {
                                        moveProject(p.slug, 1);
                                        setToast(`Moved "${p.name}" down`);
                                      },
                                    })
                                  }
                                  title="Move down"
                                >
                                  <ChevronDown size={14} />
                                </button>
                              </>
                            )}
                            <Link to={`/projects/${p.slug}`} className="ap-icon-btn" title="Open">
                              <ArrowUpRight size={14} />
                            </Link>
                          </div>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button
                              type="button"
                              className="ap-icon-btn"
                              onClick={() => openEditProject(p)}
                              title="Edit"
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              type="button"
                              className="ap-icon-btn is-danger"
                              onClick={() =>
                                requestConfirm({
                                  title: 'Delete Project?',
                                  message: `Permanently remove "${p.name}" from Projects?`,
                                  confirmLabel: 'Delete',
                                  tone: 'danger',
                                  onConfirm: () => {
                                    deleteProject(p.slug);
                                    setToast(`Deleted "${p.name}"`);
                                  },
                                })
                              }
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                      );
                    })
                  : paginatedItems.map((item, idx) => {
                      const realIdx = pageStart + idx;
                      return (
                      <div key={`${item.title}-${item._index}`} className="ap-card">
                        <div className="ap-card-img">
                          <img src={item.src} alt={item.title} loading="lazy" />
                        </div>
                        <div className="ap-card-body">
                          <div className="ap-table-title">{item.title}</div>
                          <span className="ap-mono">{item.location}</span>
                        </div>
                        <div className="ap-card-foot">
                          <div style={{ display: 'flex', gap: 6 }}>
                            {!search && projectFilter === 'All' && (
                              <>
                                <button
                                  type="button"
                                  className="ap-icon-btn"
                                  disabled={realIdx === 0}
                                  onClick={() =>
                                    requestConfirm({
                                      title: 'Move Study Up?',
                                      message: `Move "${item.title}" higher in ${currentNavMeta.label}?`,
                                      confirmLabel: 'Move Up',
                                      onConfirm: () => {
                                        moveGalleryItem(activeNav, item._index, -1);
                                        setToast(`Moved "${item.title}" up`);
                                      },
                                    })
                                  }
                                  title="Move up"
                                >
                                  <ChevronUp size={14} />
                                </button>
                                <button
                                  type="button"
                                  className="ap-icon-btn"
                                  disabled={realIdx === visibleItems.length - 1}
                                  onClick={() =>
                                    requestConfirm({
                                      title: 'Move Study Down?',
                                      message: `Move "${item.title}" lower in ${currentNavMeta.label}?`,
                                      confirmLabel: 'Move Down',
                                      onConfirm: () => {
                                        moveGalleryItem(activeNav, item._index, 1);
                                        setToast(`Moved "${item.title}" down`);
                                      },
                                    })
                                  }
                                  title="Move down"
                                >
                                  <ChevronDown size={14} />
                                </button>
                              </>
                            )}
                            <Link
                              to={getGalleryStudyHref(activeNav, item)}
                              className="ap-icon-btn"
                              title="Open"
                            >
                              <ArrowUpRight size={14} />
                            </Link>
                          </div>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button
                              type="button"
                              className="ap-icon-btn"
                              onClick={() => openEditStudy(item)}
                              title="Edit"
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              type="button"
                              className="ap-icon-btn is-danger"
                              onClick={() =>
                                requestConfirm({
                                  title: 'Delete Study?',
                                  message: `Remove "${item.title}" from ${currentNavMeta.label}?`,
                                  confirmLabel: 'Delete',
                                  tone: 'danger',
                                  onConfirm: () => {
                                    deleteGalleryItem(activeNav, item._index);
                                    setToast(`Deleted "${item.title}"`);
                                  },
                                })
                              }
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                      );
                    })}
              </div>

              {totalPages > 1 && (
                <nav className="ap-pagination" aria-label="Admin grid pagination">
                  <span className="ap-mono">
                    Page {String(safePage).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
                  </span>

                  <div className="ap-pagination-pages">
                    <button
                      type="button"
                      className="ap-page-btn"
                      onClick={() => setPage(Math.max(1, safePage - 1))}
                      disabled={safePage === 1}
                    >
                      <ChevronLeft size={14} />
                      <span>Prev</span>
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={`ap-page-btn ${num === safePage ? 'is-active' : ''}`}
                        onClick={() => setPage(num)}
                      >
                        {String(num).padStart(2, '0')}
                      </button>
                    ))}

                    <button
                      type="button"
                      className="ap-page-btn"
                      onClick={() => setPage(Math.min(totalPages, safePage + 1))}
                      disabled={safePage === totalPages}
                    >
                      <span>Next</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </nav>
              )}
            </div>
          )}

          {activeNav === 'enquiries' && (
            <div className="ap-panel" style={{ marginTop: 0 }}>
              <div className="ap-panel-head">
                <h2>Client Enquiries ({enquiries.length})</h2>
              </div>
              {enquiries.length === 0 ? (
                <div style={{ padding: 32 }}>
                  <p className="ap-lock-desc" style={{ marginTop: 0 }}>
                    No enquiries submitted yet. Submissions from the website Get in Touch form appear here.
                  </p>
                </div>
              ) : (
                <div className="ap-inbox-grid">
                  <div className="ap-inbox-list">
                    {enquiries.map((enq) => {
                      const active = activeEnquiry?.id === enq.id;
                      return (
                        <button
                          key={enq.id}
                          type="button"
                          className={`ap-inbox-row ${active ? 'is-active' : ''}`}
                          onClick={() => setSelectedEnquiryId(enq.id)}
                        >
                          <div className="ap-table-title">{enq.name}</div>
                          <p className="ap-table-sub">{enq.email}</p>
                        </button>
                      );
                    })}
                  </div>

                  {activeEnquiry && (
                    <div className="ap-inbox-reader">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                        <div>
                          <h3 className="ap-lock-title" style={{ fontSize: 22 }}>
                            {activeEnquiry.name}
                          </h3>
                          <p className="ap-mono" style={{ marginTop: 6 }}>
                            {activeEnquiry.email}
                            {activeEnquiry.phone ? ` · ${activeEnquiry.phone}` : ''}
                          </p>
                          <p className="ap-mono" style={{ marginTop: 4 }}>
                            {new Date(activeEnquiry.createdAt).toLocaleString()}
                          </p>
                        </div>

                        <div style={{ display: 'flex', gap: 8 }}>
                          <a
                            href={`mailto:${activeEnquiry.email}?subject=Re:%20FK%20Architects%20Enquiry`}
                            className="ap-btn-primary"
                          >
                            <Mail size={14} />
                            <span>Reply</span>
                          </a>
                          <button
                            type="button"
                            className="ap-icon-btn is-danger"
                            onClick={() =>
                              requestConfirm({
                                title: 'Delete Enquiry?',
                                message: `Delete enquiry from ${activeEnquiry.name}?`,
                                confirmLabel: 'Delete',
                                tone: 'danger',
                                onConfirm: () => {
                                  deleteEnquiry(activeEnquiry.id);
                                  setToast('Enquiry deleted');
                                },
                              })
                            }
                            title="Delete enquiry"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="ap-inbox-message">{activeEnquiry.message}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeNav === 'backup' && (
            <div className="ap-panel" style={{ marginTop: 0, padding: 28 }}>
              <h2 className="ap-section-heading">
                Catalog Backup &amp; Restore
              </h2>
              <p className="ap-section-copy" style={{ maxWidth: '58ch' }}>
                Export all Projects, Construction, Architecture, Interior Design, and Enquiry records as JSON, import a saved snapshot, or restore default studio data.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
                <button type="button" className="ap-btn-primary" onClick={handleExport}>
                  <Download size={14} />
                  <span>Export JSON</span>
                </button>
                <button
                  type="button"
                  className="ap-btn-secondary"
                  onClick={() => importInputRef.current?.click()}
                >
                  <Upload size={14} />
                  <span>Import JSON</span>
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  className="sr-only"
                  onChange={handleImportFile}
                />
                <button
                  type="button"
                  className="ap-btn-secondary"
                  onClick={() =>
                    requestConfirm({
                      title: 'Reset All Catalog Data?',
                      message: 'Restore default Projects, Construction, Architecture, and Interior Design data? Custom edits will be lost.',
                      confirmLabel: 'Reset Defaults',
                      tone: 'danger',
                      onConfirm: () => {
                        resetAllDefaults();
                        setToast('Restored default studio catalog');
                      },
                    })
                  }
                >
                  <RotateCcw size={14} />
                  <span>Reset Defaults</span>
                </button>
              </div>
            </div>
          )}

          {activeNav === 'security' && (
            <div className="ap-panel" style={{ marginTop: 0, padding: 28 }}>
              <h2 className="ap-section-heading">Studio PIN &amp; Security</h2>
              <p className="ap-section-copy" style={{ maxWidth: '58ch' }}>
                Change your admin console PIN or reset it back to the default studio PIN.
              </p>

              <form
                onSubmit={handlePinUpdate}
                className="admin-form"
                style={{ maxWidth: 420, marginTop: 22 }}
              >
                <label className="admin-field">
                  <span>Current PIN</span>
                  <input
                    type="password"
                    value={pinForm.current}
                    onChange={(e) =>
                      setPinForm((prev) => ({ ...prev, current: e.target.value }))
                    }
                    placeholder="Enter current PIN"
                    autoComplete="current-password"
                    required
                  />
                </label>

                <label className="admin-field">
                  <span>New PIN</span>
                  <input
                    type="password"
                    value={pinForm.next}
                    onChange={(e) =>
                      setPinForm((prev) => ({ ...prev, next: e.target.value }))
                    }
                    placeholder="At least 4 characters"
                    autoComplete="new-password"
                    required
                  />
                </label>

                <label className="admin-field">
                  <span>Confirm New PIN</span>
                  <input
                    type="password"
                    value={pinForm.confirm}
                    onChange={(e) =>
                      setPinForm((prev) => ({ ...prev, confirm: e.target.value }))
                    }
                    placeholder="Re-enter new PIN"
                    autoComplete="new-password"
                    required
                  />
                </label>

                {pinError && (
                  <p className="contact-feedback is-error" role="alert">
                    {pinError}
                  </p>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
                  <button type="submit" className="ap-btn-primary">
                    <Lock size={14} />
                    <span>Update PIN</span>
                  </button>
                  <button
                    type="button"
                    className="ap-btn-secondary"
                    onClick={handlePinResetToDefault}
                  >
                    <RotateCcw size={14} />
                    <span>Reset to Default PIN</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Slide-Over Add / Edit Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="ap-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setDrawerOpen(false);
            }}
          >
            <motion.div
              className="ap-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="ap-drawer-head">
                <h2>
                  {editingKey !== null
                    ? `Edit ${currentNavMeta.label}`
                    : `New ${isDivisionTab ? currentNavMeta.label : 'Project'}`}
                </h2>
                <button
                  type="button"
                  className="ap-icon-btn"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="ap-drawer-body">
                {isProjectsTab || activeNav === 'overview' ? (
                  <form className="admin-form" onSubmit={handleProjectSubmit}>
                    <div className="ap-drawer-section">
                      <span className="ap-drawer-section-title">01 · Commission Identity</span>
                      <label className="admin-field">
                        <span>Project Name *</span>
                        <input
                          type="text"
                          value={projectForm.name}
                          onChange={(e) =>
                            setProjectForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="e.g. Horizon Courtyard Villa"
                          required
                        />
                      </label>

                      <label className="admin-field">
                        <span>Subtitle / Scope</span>
                        <input
                          type="text"
                          value={projectForm.subtitle}
                          onChange={(e) =>
                            setProjectForm((prev) => ({ ...prev, subtitle: e.target.value }))
                          }
                          placeholder="e.g. Architecture & Turnkey Build"
                        />
                      </label>

                      <div className="admin-field-row">
                        <label className="admin-field">
                          <span>Location *</span>
                          <input
                            type="text"
                            value={projectForm.location}
                            onChange={(e) =>
                              setProjectForm((prev) => ({ ...prev, location: e.target.value }))
                            }
                            placeholder="ANAND"
                            required
                          />
                        </label>
                        <label className="admin-field">
                          <span>Year</span>
                          <input
                            type="text"
                            value={projectForm.year}
                            onChange={(e) =>
                              setProjectForm((prev) => ({ ...prev, year: e.target.value }))
                            }
                            placeholder="2025"
                          />
                        </label>
                        <label className="admin-field">
                          <span>Area</span>
                          <input
                            type="text"
                            value={projectForm.size}
                            onChange={(e) =>
                              setProjectForm((prev) => ({ ...prev, size: e.target.value }))
                            }
                            placeholder="5,200 SQ.FT."
                          />
                        </label>
                      </div>
                    </div>

                    <div className="ap-drawer-section">
                      <span className="ap-drawer-section-title">02 · Placement &amp; Divisions</span>
                      <div className="admin-field">
                        <span>Synced Divisions</span>
                        <div className="admin-cat-pills">
                          {PROJECT_CATEGORIES.map((cat) => {
                            const checked = projectForm.categories.includes(cat);
                            return (
                              <button
                                key={cat}
                                type="button"
                                className={`admin-cat-btn ${checked ? 'is-active' : ''}`}
                                onClick={() => toggleProjectCategory(cat)}
                              >
                                {cat}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="admin-field">
                        <span>Homepage Display Sections</span>
                        <div className="admin-cat-pills">
                          <button
                            type="button"
                            className={`admin-cat-btn ${
                              projectForm.featuredInSelectedWorks ? 'is-active' : ''
                            }`}
                            onClick={() =>
                              setProjectForm((prev) => ({
                                ...prev,
                                featuredInSelectedWorks: !prev.featuredInSelectedWorks,
                              }))
                            }
                          >
                            Selected Works
                          </button>
                          <button
                            type="button"
                            className={`admin-cat-btn ${
                              projectForm.showInWhatWeBuild ? 'is-active' : ''
                            }`}
                            onClick={() =>
                              setProjectForm((prev) => ({
                                ...prev,
                                showInWhatWeBuild: !prev.showInWhatWeBuild,
                              }))
                            }
                          >
                            What We Build
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="ap-drawer-section">
                      <span className="ap-drawer-section-title">03 · Media &amp; Preview</span>
                      <div className="admin-field">
                        <span>Display Picture (Cover · 16:9)</span>
                        <div className="ap-upload-zone">
                          <div
                            className={`ap-ratio-box${
                              coverMetrics && !coverMetrics.isValid ? ' is-invalid' : ''
                            }`}
                          >
                            {coverMetrics
                              ? `Image Ratio: ${coverMetrics.ratioLabel} (Required: 16:9)`
                              : 'Display Ratio: 16:9'}
                          </div>
                          <label className="ap-upload-btn">
                            <Upload size={13} aria-hidden="true" />
                            <span>Upload</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleImageUpload(e, 'project')}
                              className="sr-only"
                            />
                          </label>
                        </div>
                        {coverMetrics && !coverMetrics.isValid && (
                          <p className="contact-feedback is-error" role="alert">
                            Image ratio ({coverMetrics.ratioLabel}) does not match the required 16:9 ratio.
                          </p>
                        )}
                      </div>

                      <div className="admin-field">
                        <span>Additional Gallery Images (Multiple)</span>
                        <label className="ap-upload-drop">
                          <span className="ap-upload-drop-text">
                            {projectForm.gallery?.length
                              ? `${projectForm.gallery.length} photo${projectForm.gallery.length > 1 ? 's' : ''} added — click to add more`
                              : 'Select multiple gallery photos'}
                          </span>
                          <span className="ap-upload-btn">
                            <Upload size={13} aria-hidden="true" />
                            <span>Add Photos</span>
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleMultiGalleryUpload(e, 'project')}
                            className="sr-only"
                          />
                        </label>

                        {Array.isArray(projectForm.gallery) && projectForm.gallery.length > 0 && (
                          <div className="ap-multi-gallery-grid">
                            {projectForm.gallery.map((imgUrl, idx) => (
                              <div key={`${idx}-${imgUrl.slice(0, 24)}`} className="ap-multi-thumb">
                                <img src={imgUrl} alt={`Gallery ${idx + 1}`} loading="lazy" />
                                <button
                                  type="button"
                                  className="ap-multi-remove"
                                  onClick={() => handleRemoveGalleryImage('project', idx)}
                                  aria-label={`Remove gallery image ${idx + 1}`}
                                >
                                  <X size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {projectDupTarget && (
                        <p className="contact-feedback is-error" role="alert">
                          This image is already used in {projectDupTarget}. Use a unique image.
                        </p>
                      )}

                      <div className="ap-live-preview" aria-label="Live card preview">
                        <span className="ap-live-preview-label">LIVE CARD PREVIEW</span>
                        <div className="ap-live-preview-card">
                          <div className="ap-live-preview-media">
                            {projectForm.image ? (
                              <img src={projectForm.image} alt="Preview" loading="lazy" decoding="async" />
                            ) : (
                              <div className="ap-live-preview-empty">Image Preview (16:9)</div>
                            )}
                          </div>
                          <div className="ap-live-preview-body">
                            <div className="ap-live-preview-title">
                              {(projectForm.name || '').trim() || 'Horizon Courtyard Villa'}
                            </div>
                            <div className="ap-live-preview-meta">
                              <span>{((projectForm.location || '').trim() || 'ANAND').toUpperCase()}</span>
                              <span>{(projectForm.year || '').trim() || '2025'}</span>
                              {(projectForm.size || '').trim() && (
                                <span>{(projectForm.size || '').trim()}</span>
                              )}
                            </div>
                            <div className="ap-live-preview-tags">
                              {(projectForm.categories || []).map((cat) => (
                                <span key={cat} className="ap-live-preview-tag">
                                  {cat}
                                </span>
                              ))}
                              {projectForm.gallery?.length > 0 && (
                                <span className="ap-live-preview-tag">
                                  +{projectForm.gallery.length} Photos
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="ap-drawer-section">
                      <span className="ap-drawer-section-title">04 · Narrative &amp; Documents</span>
                      <label className="admin-field">
                        <span>Description</span>
                        <textarea
                          rows={3}
                          value={projectForm.desc}
                          onChange={(e) =>
                            setProjectForm((prev) => ({ ...prev, desc: e.target.value }))
                          }
                          placeholder="Brief architectural overview..."
                        />
                      </label>

                      <div className="admin-field">
                        <span>Brochures &amp; Documents (PDF / Files)</span>
                        <label className="ap-upload-drop">
                          <span className="ap-upload-drop-text">
                            {projectForm.documents?.length
                              ? `${projectForm.documents.length} document${projectForm.documents.length > 1 ? 's' : ''} attached — click to add more`
                              : 'Upload brochure, floor plan, or spec sheet'}
                          </span>
                          <span className="ap-upload-btn">
                            <Upload size={13} aria-hidden="true" />
                            <span>Add Files</span>
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.dwg,application/pdf,image/*"
                            multiple
                            onChange={(e) => handleDocumentUpload(e, 'project')}
                            className="sr-only"
                          />
                        </label>

                        {Array.isArray(projectForm.documents) && projectForm.documents.length > 0 && (
                          <div className="ap-doc-list">
                            {projectForm.documents.map((doc, idx) => (
                              <div key={`${doc.name}-${idx}`} className="ap-doc-item">
                                <FileText size={14} className="ap-doc-icon" aria-hidden="true" />
                                <input
                                  type="text"
                                  className="ap-doc-label-input"
                                  value={doc.label ?? doc.name}
                                  onChange={(e) =>
                                    handleDocumentLabelChange('project', idx, e.target.value)
                                  }
                                  placeholder="e.g. Brochure, Floor Plan, Spec Sheet"
                                  aria-label={`Display name for ${doc.name}`}
                                />
                                <button
                                  type="button"
                                  className="ap-icon-btn is-danger"
                                  onClick={() => handleRemoveDocument('project', idx)}
                                  aria-label={`Remove ${doc.name}`}
                                >
                                  <X size={13} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="admin-form-actions" style={{ marginTop: 8 }}>
                      <button type="submit" className="ap-btn-primary">
                        <span>{editingKey ? 'Save Changes' : 'Create Project'}</span>
                      </button>
                      <button
                        type="button"
                        className="ap-btn-secondary"
                        onClick={() => setDrawerOpen(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <form className="admin-form" onSubmit={handleStudySubmit}>
                    <label className="admin-field">
                      <span>Title *</span>
                      <input
                        type="text"
                        value={studyForm.title}
                        onChange={(e) =>
                          setStudyForm((prev) => ({ ...prev, title: e.target.value }))
                        }
                        placeholder="e.g. Post-Tensioned Cantilever Deck"
                        required
                      />
                    </label>

                    <label className="admin-field">
                      <span>Location *</span>
                      <input
                        type="text"
                        value={studyForm.location}
                        onChange={(e) =>
                          setStudyForm((prev) => ({ ...prev, location: e.target.value }))
                        }
                        placeholder="e.g. Anand"
                        required
                      />
                    </label>

                    <div className="admin-field">
                      <span>Homepage Display Sections</span>
                      <div className="admin-cat-pills">
                        <button
                          type="button"
                          className={`admin-cat-btn ${
                            studyForm.showInWhatWeBuild ? 'is-active' : ''
                          }`}
                          onClick={() =>
                            setStudyForm((prev) => ({
                              ...prev,
                              showInWhatWeBuild: !prev.showInWhatWeBuild,
                            }))
                          }
                        >
                          What We Build ({currentNavMeta.label})
                        </button>
                      </div>
                    </div>

                    <div className="admin-field">
                      <span>Display Picture (Cover · 16:9)</span>
                      <div className="ap-upload-zone">
                        <div
                          className={`ap-ratio-box${
                            coverMetrics && !coverMetrics.isValid ? ' is-invalid' : ''
                          }`}
                        >
                          {coverMetrics
                            ? `Image Ratio: ${coverMetrics.ratioLabel} (Required: 16:9)`
                            : 'Display Ratio: 16:9'}
                        </div>
                        <label className="ap-upload-btn">
                          <Upload size={13} aria-hidden="true" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, 'study')}
                            className="sr-only"
                          />
                        </label>
                      </div>
                      {coverMetrics && !coverMetrics.isValid && (
                        <p className="contact-feedback is-error" role="alert">
                          Image ratio ({coverMetrics.ratioLabel}) does not match the required 16:9 ratio.
                        </p>
                      )}
                    </div>

                    <div className="admin-field">
                      <span>Additional Gallery Images (Multiple)</span>
                      <label className="ap-upload-drop">
                        <span className="ap-upload-drop-text">
                          {studyForm.gallery?.length
                            ? `${studyForm.gallery.length} photo${studyForm.gallery.length > 1 ? 's' : ''} added — click to add more`
                            : 'Select multiple gallery photos'}
                        </span>
                        <span className="ap-upload-btn">
                          <Upload size={13} aria-hidden="true" />
                          <span>Add Photos</span>
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleMultiGalleryUpload(e, 'study')}
                          className="sr-only"
                        />
                      </label>

                      {Array.isArray(studyForm.gallery) && studyForm.gallery.length > 0 && (
                        <div className="ap-multi-gallery-grid">
                          {studyForm.gallery.map((imgUrl, idx) => (
                            <div key={`${idx}-${imgUrl.slice(0, 24)}`} className="ap-multi-thumb">
                              <img src={imgUrl} alt={`Gallery ${idx + 1}`} loading="lazy" />
                              <button
                                type="button"
                                className="ap-multi-remove"
                                onClick={() => handleRemoveGalleryImage('study', idx)}
                                aria-label={`Remove gallery image ${idx + 1}`}
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {studyDupTarget && (
                      <p className="contact-feedback is-error" role="alert">
                        This image is already used in {studyDupTarget}. Use a unique image.
                      </p>
                    )}

                    <div className="ap-live-preview" aria-label="Live study preview">
                      <span className="ap-live-preview-label">LIVE CARD PREVIEW</span>
                      <div className="ap-live-preview-card">
                        <div className="ap-live-preview-media">
                          {studyForm.src ? (
                            <img src={studyForm.src} alt="Preview" loading="lazy" decoding="async" />
                          ) : (
                            <div className="ap-live-preview-empty">Image Preview (16:9)</div>
                          )}
                        </div>
                        <div className="ap-live-preview-body">
                          <div className="ap-live-preview-title">
                            {(studyForm.title || '').trim() || 'Post-Tensioned Cantilever Deck'}
                          </div>
                          <div className="ap-live-preview-meta">
                            <span>{(studyForm.location || '').trim() || 'Anand'}</span>
                            <span>{currentNavMeta.label}</span>
                            {studyForm.gallery?.length > 0 && (
                              <span>+{studyForm.gallery.length} Photos</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <label className="admin-field">
                      <span>Description (optional)</span>
                      <textarea
                        rows={3}
                        value={studyForm.desc}
                        onChange={(e) =>
                          setStudyForm((prev) => ({ ...prev, desc: e.target.value }))
                        }
                        placeholder="Optional study notes..."
                      />
                    </label>

                    <div className="admin-field">
                      <span>Brochures &amp; Documents (PDF / Files)</span>
                      <label className="ap-upload-drop">
                        <span className="ap-upload-drop-text">
                          {studyForm.documents?.length
                            ? `${studyForm.documents.length} document${studyForm.documents.length > 1 ? 's' : ''} attached — click to add more`
                            : 'Upload brochure or relevant documents'}
                        </span>
                        <span className="ap-upload-btn">
                          <Upload size={13} aria-hidden="true" />
                          <span>Add Files</span>
                        </span>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.dwg,application/pdf,image/*"
                          multiple
                          onChange={(e) => handleDocumentUpload(e, 'study')}
                          className="sr-only"
                        />
                      </label>

                      {Array.isArray(studyForm.documents) && studyForm.documents.length > 0 && (
                        <div className="ap-doc-list">
                          {studyForm.documents.map((doc, idx) => (
                            <div key={`${doc.name}-${idx}`} className="ap-doc-item">
                              <FileText size={14} className="ap-doc-icon" aria-hidden="true" />
                              <input
                                type="text"
                                className="ap-doc-label-input"
                                value={doc.label ?? doc.name}
                                onChange={(e) =>
                                  handleDocumentLabelChange('study', idx, e.target.value)
                                }
                                placeholder="e.g. Brochure, Floor Plan, Spec Sheet"
                                aria-label={`Display name for ${doc.name}`}
                              />
                              <button
                                type="button"
                                className="ap-icon-btn is-danger"
                                onClick={() => handleRemoveDocument('study', idx)}
                                aria-label={`Remove ${doc.name}`}
                              >
                                <X size={13} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="admin-form-actions" style={{ marginTop: 8 }}>
                      <button type="submit" className="ap-btn-primary">
                        <span>{editingKey !== null ? 'Save Changes' : 'Create Study'}</span>
                      </button>
                      <button
                        type="button"
                        className="ap-btn-secondary"
                        onClick={() => setDrawerOpen(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmDialog && (
          <motion.div
            className="ap-confirm-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmDialog(null)}
          >
            <motion.div
              className="ap-confirm-modal"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="ap-confirm-title"
              aria-describedby="ap-confirm-desc"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="ap-confirm-eyebrow">CONFIRM ACTION</span>
              <h3 id="ap-confirm-title" className="ap-confirm-title">
                {confirmDialog.title}
              </h3>
              <p id="ap-confirm-desc" className="ap-confirm-message">
                {confirmDialog.message}
              </p>
              <div className="ap-confirm-actions">
                <button
                  type="button"
                  className="ap-btn-secondary"
                  onClick={() => setConfirmDialog(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className={
                    confirmDialog.tone === 'danger' ? 'ap-btn-danger' : 'ap-btn-primary'
                  }
                  onClick={() => {
                    const fn = confirmDialog.onConfirm;
                    setConfirmDialog(null);
                    fn?.();
                  }}
                >
                  {confirmDialog.confirmLabel}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {activeToast && (
          <motion.div
            className="ap-toast"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <CheckCircle2 size={16} color="#93c5fd" />
            <span>{activeToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
