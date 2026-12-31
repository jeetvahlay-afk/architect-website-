import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ContentStoreContext } from './contentStore.js';
import { PROJECTS } from '../data/projects.js';
import {
  ARCHITECTURE_CONTENT,
  CONSTRUCTION_CONTENT,
  INTERIOR_CONTENT,
  toStudySlug,
} from '../data/divisions.js';

const STORAGE_KEY = 'jp_buildtech_cms_v7';
const PREV_STORAGE_KEY = 'jp_buildtech_cms_v6';
const LEGACY_STORAGE_KEY = 'fk_architects_cms_v2';
const ENQUIRIES_KEY = 'jp_buildtech_enquiries_v1';
const LEGACY_ENQUIRIES_KEY = 'fk_architects_enquiries_v1';

const DIVISION_TO_CATEGORY = {
  construction: 'Developments',
  architecture: 'Architecture',
  'interior-design': 'Interior',
};

const DEFAULT_DATA = {
  projects: PROJECTS,
  galleries: {
    construction: CONSTRUCTION_CONTENT.gallery,
    architecture: ARCHITECTURE_CONTENT.gallery,
    'interior-design': INTERIOR_CONTENT.gallery,
  },
  disciplineImages: {
    construction: '',
    architecture: '',
    'interior-design': '',
  },
};

function loadInitialData() {
  if (typeof window === 'undefined') return DEFAULT_DATA;
  try {
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const prevRaw = window.localStorage.getItem(PREV_STORAGE_KEY);
      if (prevRaw) {
        const prevParsed = JSON.parse(prevRaw);
        const defaultSlugs = new Set(DEFAULT_DATA.projects.map((p) => p.slug));
        const customProjects = Array.isArray(prevParsed.projects)
          ? prevParsed.projects.filter((p) => p && !defaultSlugs.has(p.slug))
          : [];
        return {
          ...DEFAULT_DATA,
          projects: [...customProjects, ...DEFAULT_DATA.projects],
        };
      }
      return DEFAULT_DATA;
    }
    const parsed = JSON.parse(raw);
    return {
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_DATA.projects,
      galleries: {
        construction: Array.isArray(parsed.galleries?.construction)
          ? parsed.galleries.construction
          : DEFAULT_DATA.galleries.construction,
        architecture: Array.isArray(parsed.galleries?.architecture)
          ? parsed.galleries.architecture
          : DEFAULT_DATA.galleries.architecture,
        'interior-design': Array.isArray(parsed.galleries?.['interior-design'])
          ? parsed.galleries['interior-design']
          : DEFAULT_DATA.galleries['interior-design'],
      },
      disciplineImages: {
        ...DEFAULT_DATA.disciplineImages,
        ...(parsed.disciplineImages && typeof parsed.disciplineImages === 'object'
          ? parsed.disciplineImages
          : {}),
      },
    };
  } catch {
    return DEFAULT_DATA;
  }
}

function swapItems(list, index, direction) {
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= list.length) return list;
  const copy = [...list];
  [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];
  return copy;
}

/**
 * Provides reactive CRUD state backed by localStorage for Projects and all
 * three division galleries, with automatic Project-to-Division feed sync.
 */
export function ContentStoreProvider({ children }) {
  const [data, setData] = useState(loadInitialData);
  const [storageError, setStorageError] = useState('');
  const [enquiries, setEnquiries] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw =
        window.localStorage.getItem(ENQUIRIES_KEY) ||
        window.localStorage.getItem(LEGACY_ENQUIRIES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const dataRef = useRef(data);

  const updateAndPersist = useCallback((updater) => {
    const next = typeof updater === 'function' ? updater(dataRef.current) : updater;
    dataRef.current = next;
    setData(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setStorageError('');
    } catch {
      setStorageError('Browser storage limit reached. Use smaller images or Export JSON.');
    }
  }, []);

  const hasMountedEnquiriesRef = useRef(false);

  useEffect(() => {
    if (!hasMountedEnquiriesRef.current) {
      hasMountedEnquiriesRef.current = true;
      return;
    }
    try {
      window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(enquiries));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [enquiries]);

  const addEnquiry = useCallback((entry) => {
    setEnquiries((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        ...entry,
      },
      ...prev,
    ]);
  }, []);

  const deleteEnquiry = useCallback((id) => {
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addProject = useCallback((project) => {
    updateAndPersist((prev) => {
      const slug = project.slug || toStudySlug(project.name);
      const uniqueSlug = prev.projects.some((p) => p.slug === slug)
        ? `${slug}-${Date.now().toString().slice(-4)}`
        : slug;
      const entry = {
        ...project,
        slug: uniqueSlug,
        shortName: project.shortName || project.name,
        code: project.code || `JP-${String(prev.projects.length + 1).padStart(2, '0')}`,
      };
      return { ...prev, projects: [entry, ...prev.projects] };
    });
  }, [updateAndPersist]);

  const updateProject = useCallback((slug, updates) => {
    updateAndPersist((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.slug === slug ? { ...p, ...updates } : p)),
    }));
  }, [updateAndPersist]);

  const deleteProject = useCallback((slug) => {
    updateAndPersist((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.slug !== slug),
    }));
  }, [updateAndPersist]);

  const moveProject = useCallback((slug, direction) => {
    updateAndPersist((prev) => {
      const idx = prev.projects.findIndex((p) => p.slug === slug);
      if (idx === -1) return prev;
      return { ...prev, projects: swapItems(prev.projects, idx, direction) };
    });
  }, [updateAndPersist]);

  const addGalleryItem = useCallback((division, item) => {
    updateAndPersist((prev) => {
      const list = prev.galleries[division] || [];
      return {
        ...prev,
        galleries: {
          ...prev.galleries,
          [division]: [item, ...list],
        },
      };
    });
  }, [updateAndPersist]);

  const updateGalleryItem = useCallback((division, index, updates) => {
    updateAndPersist((prev) => {
      const list = prev.galleries[division] || [];
      return {
        ...prev,
        galleries: {
          ...prev.galleries,
          [division]: list.map((item, idx) => (idx === index ? { ...item, ...updates } : item)),
        },
      };
    });
  }, [updateAndPersist]);

  const deleteGalleryItem = useCallback((division, index) => {
    updateAndPersist((prev) => {
      const list = prev.galleries[division] || [];
      return {
        ...prev,
        galleries: {
          ...prev.galleries,
          [division]: list.filter((_, idx) => idx !== index),
        },
      };
    });
  }, [updateAndPersist]);

  const moveGalleryItem = useCallback((division, index, direction) => {
    updateAndPersist((prev) => {
      const list = prev.galleries[division] || [];
      return {
        ...prev,
        galleries: {
          ...prev.galleries,
          [division]: swapItems(list, index, direction),
        },
      };
    });
  }, [updateAndPersist]);

  const getDivisionFeed = useCallback(
    (divisionSlug) => {
      const category = DIVISION_TO_CATEGORY[divisionSlug];
      if (!category) return [];

      return data.projects
        .filter((p) => Array.isArray(p.categories) && p.categories.includes(category))
        .map((p) => ({
          src: p.image,
          title: p.name,
          location: p.location,
          desc: p.desc,
          gallery: Array.isArray(p.gallery) ? p.gallery : [],
          documents: Array.isArray(p.documents) ? p.documents : [],
          projectSlug: p.slug,
        }));
    },
    [data.projects]
  );

  const setDisciplineImage = useCallback((slug, imageUrl) => {
    updateAndPersist((prev) => ({
      ...prev,
      disciplineImages: {
        ...(prev.disciplineImages || DEFAULT_DATA.disciplineImages),
        [slug]: imageUrl || '',
      },
    }));
  }, [updateAndPersist]);

  const resetAllDefaults = useCallback(() => {
    updateAndPersist(DEFAULT_DATA);
  }, [updateAndPersist]);

  const importAllJson = useCallback((jsonText) => {
    const parsed = JSON.parse(jsonText);
    if (!Array.isArray(parsed.projects) || !parsed.galleries) {
      throw new Error('Invalid studio catalog JSON format');
    }
    updateAndPersist({
      ...DEFAULT_DATA,
      ...parsed,
      disciplineImages: {
        ...DEFAULT_DATA.disciplineImages,
        ...(parsed.disciplineImages || {}),
      },
    });
  }, [updateAndPersist]);

  const value = useMemo(
    () => ({
      projects: data.projects,
      galleries: data.galleries,
      disciplineImages: data.disciplineImages || DEFAULT_DATA.disciplineImages,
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
      addEnquiry,
      deleteEnquiry,
      resetAllDefaults,
      importAllJson,
    }),
    [
      data,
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
      addEnquiry,
      deleteEnquiry,
      resetAllDefaults,
      importAllJson,
    ]
  );

  return (
    <ContentStoreContext.Provider value={value}>
      {children}
    </ContentStoreContext.Provider>
  );
}
