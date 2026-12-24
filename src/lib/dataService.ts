import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import {
  SEED_GALLERY,
  SEED_JOBS,
  SEED_PROJECTS,
  SEED_SERVICES,
} from '../data/seedData';
import {
  FIELD_LIMITS,
  type Enquiry,
  type EnquiryStatus,
  type GalleryPhoto,
  type GroupDivisionKey,
  type JobOpening,
  type ProjectItem,
  type ServiceItem,
} from '../types';
import {
  getEffectiveDivision,
  getRoutingDestination,
  makeSafeId,
  trimTo,
  type EnquiryFormInput,
} from './validation';

// --- Admin Identity Helper ---
export async function checkIsAdminUser(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

// --- Public Catalog Reads (graceful merge with seed data if DB is empty) ---
export async function fetchPublicServices(): Promise<ServiceItem[]> {
  try {
    const q = query(
      collection(db, 'services'),
      where('status', '==', 'active'),
      limit(60),
    );
    const snap = await getDocs(q);
    if (snap.empty) return SEED_SERVICES;
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceItem, 'id'>) }))
      .sort((a, b) => a.order - b.order);
  } catch (err) {
    console.warn('Using bundled services catalog:', err);
    return SEED_SERVICES;
  }
}

export async function fetchPublicProjects(): Promise<ProjectItem[]> {
  try {
    const q = query(
      collection(db, 'projects'),
      where('division', 'in', ['veltriq', 'infra']),
      limit(60),
    );
    const snap = await getDocs(q);
    if (snap.empty) return SEED_PROJECTS;
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ProjectItem, 'id'>) }))
      .sort((a, b) => b.year.localeCompare(a.year));
  } catch (err) {
    console.warn('Using bundled projects catalog:', err);
    return SEED_PROJECTS;
  }
}

export async function fetchPublicJobs(): Promise<JobOpening[]> {
  try {
    const q = query(
      collection(db, 'jobs'),
      where('status', '==', 'open'),
      limit(50),
    );
    const snap = await getDocs(q);
    if (snap.empty) return SEED_JOBS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JobOpening, 'id'>) }));
  } catch (err) {
    console.warn('Using bundled jobs catalog:', err);
    return SEED_JOBS;
  }
}

export async function fetchPublicGallery(): Promise<GalleryPhoto[]> {
  try {
    const q = query(
      collection(db, 'gallery'),
      where('division', 'in', ['veltriq', 'infra']),
      limit(60),
    );
    const snap = await getDocs(q);
    if (snap.empty) return SEED_GALLERY;
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryPhoto, 'id'>) }))
      .sort((a, b) => b.year.localeCompare(a.year));
  } catch (err) {
    console.warn('Using bundled gallery catalog:', err);
    return SEED_GALLERY;
  }
}

// --- Smart Public Enquiry Submission ---
export async function submitPublicEnquiry(
  input: EnquiryFormInput,
): Promise<{ id: string; routedTo: string; division: GroupDivisionKey }> {
  const id = makeSafeId('enq');
  const division = getEffectiveDivision(input.division, input.enquiryType);
  const routedTo = getRoutingDestination(division, input.enquiryType);

  const payload: Record<string, unknown> = {
    division,
    enquiryType: input.enquiryType,
    name: trimTo(input.name, FIELD_LIMITS.nameMax),
    email: trimTo(input.email, FIELD_LIMITS.emailMax),
    message: trimTo(input.message, FIELD_LIMITS.messageMax),
    routedTo: trimTo(routedTo, 120),
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.phone.trim()) payload.phone = trimTo(input.phone, FIELD_LIMITS.phoneMax);
  if (input.organization.trim()) payload.organization = trimTo(input.organization, FIELD_LIMITS.orgMax);
  if (input.subject.trim()) payload.subject = trimTo(input.subject, FIELD_LIMITS.subjectMax);

  try {
    await setDoc(doc(db, 'enquiries', id), payload);
    return { id, routedTo, division };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `enquiries/${id}`);
  }
}

// --- Admin Reads (requires authenticated admin) ---
export async function fetchAllAdminData(): Promise<{
  services: ServiceItem[];
  projects: ProjectItem[];
  jobs: JobOpening[];
  gallery: GalleryPhoto[];
  enquiries: Enquiry[];
}> {
  const [srvSnap, projSnap, jobSnap, galSnap, enqSnap] = await Promise.all([
    getDocs(query(collection(db, 'services'), limit(100))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'services'),
    ),
    getDocs(
      query(
        collection(db, 'projects'),
        where('division', 'in', ['veltriq', 'infra']),
        limit(100),
      ),
    ).catch((e) => handleFirestoreError(e, OperationType.LIST, 'projects')),
    getDocs(query(collection(db, 'jobs'), limit(100))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'jobs'),
    ),
    getDocs(
      query(
        collection(db, 'gallery'),
        where('division', 'in', ['veltriq', 'infra']),
        limit(100),
      ),
    ).catch((e) => handleFirestoreError(e, OperationType.LIST, 'gallery')),
    getDocs(query(collection(db, 'enquiries'), limit(100))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'enquiries'),
    ),
  ]);

  return {
    services: srvSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceItem, 'id'>) }))
      .sort((a, b) => a.order - b.order),
    projects: projSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ProjectItem, 'id'>) }))
      .sort((a, b) => b.year.localeCompare(a.year)),
    jobs: jobSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JobOpening, 'id'>) })),
    gallery: galSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryPhoto, 'id'>) })),
    enquiries: enqSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<Enquiry, 'id'>) }))
      .sort((a, b) => {
        const at = (a.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
        const bt = (b.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
        return bt - at;
      }),
  };
}

// --- Explicit One-Click Admin Seed (never runs automatically on mount) ---
export async function seedInitialCatalogToFirestore(): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin sign-in required.');

  const batch = writeBatch(db);
  for (const s of SEED_SERVICES) {
    const payload: Record<string, unknown> = {
      division: s.division,
      order: s.order,
      title: s.title,
      summary: s.summary,
      capabilities: s.capabilities.slice(0, FIELD_LIMITS.capabilitiesMax),
      status: s.status,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (s.metricLabel) payload.metricLabel = s.metricLabel;
    batch.set(doc(db, 'services', s.id), payload);
  }
  for (const p of SEED_PROJECTS) {
    const payload: Record<string, unknown> = {
      division: p.division,
      title: p.title,
      client: p.client,
      location: p.location,
      category: p.category,
      phase: p.phase,
      year: p.year,
      metric: p.metric,
      summary: p.summary,
      featured: p.featured,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (p.imageUrl) payload.imageUrl = p.imageUrl;
    batch.set(doc(db, 'projects', p.id), payload);
  }
  for (const j of SEED_JOBS) {
    batch.set(doc(db, 'jobs', j.id), {
      division: j.division,
      title: j.title,
      department: j.department,
      location: j.location,
      workMode: j.workMode,
      experience: j.experience,
      summary: j.summary,
      status: j.status,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const g of SEED_GALLERY) {
    batch.set(doc(db, 'gallery', g.id), {
      division: g.division,
      title: g.title,
      caption: g.caption,
      location: g.location,
      category: g.category,
      imageUrl: g.imageUrl,
      year: g.year,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seed_catalog');
  }
}

// --- Admin CRUD: Services ---
export async function saveService(
  item: Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>,
  existingId?: string,
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required.');
  const id = existingId || makeSafeId(`srv-${item.division}`);
  const cleanCapabilities = item.capabilities
    .map((c) => c.trim().slice(0, 160))
    .filter(Boolean)
    .slice(0, FIELD_LIMITS.capabilitiesMax);

  const payload: Record<string, unknown> = {
    division: item.division,
    order: Math.max(0, Math.min(999, Math.floor(item.order))),
    title: trimTo(item.title, FIELD_LIMITS.serviceTitleMax),
    summary: trimTo(item.summary, FIELD_LIMITS.summaryMax),
    capabilities: cleanCapabilities,
    status: item.status,
    updatedAt: serverTimestamp(),
  };
  if (item.metricLabel?.trim()) {
    payload.metricLabel = trimTo(item.metricLabel, 120);
  }

  try {
    if (existingId) {
      await updateDoc(doc(db, 'services', id), payload);
    } else {
      await setDoc(doc(db, 'services', id), {
        ...payload,
        createdBy: uid,
        createdAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `services/${id}`);
  }
}

export async function deleteService(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `services/${id}`);
  }
}

// --- Admin CRUD: Projects ---
export async function saveProject(
  item: Omit<ProjectItem, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>,
  existingId?: string,
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required.');
  const id = existingId || makeSafeId(`proj-${item.division}`);

  const payload: Record<string, unknown> = {
    division: item.division,
    title: trimTo(item.title, FIELD_LIMITS.titleMax),
    client: trimTo(item.client, 120),
    location: trimTo(item.location, 120),
    category: trimTo(item.category, 80),
    phase: item.phase,
    year: trimTo(item.year, 16),
    metric: trimTo(item.metric, 120),
    summary: trimTo(item.summary, FIELD_LIMITS.projectSummaryMax),
    featured: Boolean(item.featured),
    updatedAt: serverTimestamp(),
  };
  if (item.imageUrl?.trim()) {
    payload.imageUrl = trimTo(item.imageUrl, FIELD_LIMITS.imageUrlMax);
  }

  try {
    if (existingId) {
      await updateDoc(doc(db, 'projects', id), payload);
    } else {
      await setDoc(doc(db, 'projects', id), {
        ...payload,
        createdBy: uid,
        createdAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `projects/${id}`);
  }
}

export async function deleteProject(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
  }
}

// --- Admin CRUD: Jobs ---
export async function saveJob(
  item: Omit<JobOpening, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>,
  existingId?: string,
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required.');
  const id = existingId || makeSafeId('job');

  const payload: Record<string, unknown> = {
    division: item.division,
    title: trimTo(item.title, FIELD_LIMITS.titleMax),
    department: trimTo(item.department, 80),
    location: trimTo(item.location, 120),
    workMode: item.workMode,
    experience: trimTo(item.experience, 60),
    summary: trimTo(item.summary, FIELD_LIMITS.summaryMax),
    status: item.status,
    updatedAt: serverTimestamp(),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'jobs', id), payload);
    } else {
      await setDoc(doc(db, 'jobs', id), {
        ...payload,
        createdBy: uid,
        createdAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `jobs/${id}`);
  }
}

export async function deleteJob(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'jobs', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `jobs/${id}`);
  }
}

// --- Admin CRUD: Gallery ---
export async function saveGalleryPhoto(
  item: Omit<GalleryPhoto, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>,
  existingId?: string,
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required.');
  const id = existingId || makeSafeId('gal');

  const payload: Record<string, unknown> = {
    division: item.division,
    title: trimTo(item.title, FIELD_LIMITS.titleMax),
    caption: trimTo(item.caption, FIELD_LIMITS.captionMax),
    location: trimTo(item.location, 120),
    category: trimTo(item.category, 80),
    imageUrl: trimTo(item.imageUrl, FIELD_LIMITS.imageUrlMax),
    year: trimTo(item.year, 16),
    updatedAt: serverTimestamp(),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'gallery', id), payload);
    } else {
      await setDoc(doc(db, 'gallery', id), {
        ...payload,
        createdBy: uid,
        createdAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `gallery/${id}`);
  }
}

export async function deleteGalleryPhoto(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
  }
}

// --- Admin CRUD: Enquiries ---
export async function updateEnquiry(
  id: string,
  updates: {
    status: EnquiryStatus;
    notes?: string;
    division?: GroupDivisionKey;
    routedTo?: string;
  },
): Promise<void> {
  const payload: Record<string, unknown> = {
    status: updates.status,
    notes: trimTo(updates.notes ?? '', FIELD_LIMITS.notesMax),
    updatedAt: serverTimestamp(),
  };
  if (updates.division && updates.routedTo) {
    payload.division = updates.division;
    payload.routedTo = trimTo(updates.routedTo, 120);
  }
  try {
    await updateDoc(doc(db, 'enquiries', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `enquiries/${id}`);
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `enquiries/${id}`);
  }
}
