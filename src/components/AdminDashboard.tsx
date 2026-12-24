import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  Briefcase,
  Database,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Layers,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { IMAGE_PRESETS } from '../data/seedData';
import {
  checkIsAdminUser,
  deleteEnquiry,
  deleteGalleryPhoto,
  deleteJob,
  deleteProject,
  deleteService,
  fetchAllAdminData,
  saveGalleryPhoto,
  saveJob,
  saveProject,
  saveService,
  seedInitialCatalogToFirestore,
  updateEnquiry,
} from '../lib/dataService';
import { auth, googleProvider } from '../lib/firebase';
import { buildWhatsAppUrl, getRoutingDestination } from '../lib/validation';
import type {
  DivisionKey,
  Enquiry,
  EnquiryStatus,
  GalleryPhoto,
  GroupDivisionKey,
  JobOpening,
  JobStatus,
  ProjectItem,
  ProjectPhase,
  ServiceItem,
  ServiceStatus,
  WorkMode,
} from '../types';
import { MediaFrame } from './MediaFrame';

type AdminTab = 'overview' | 'services' | 'projects' | 'jobs' | 'gallery' | 'enquiries';

interface AdminDashboardProps {
  onCatalogChanged: () => void;
}

export function AdminDashboard({ onCatalogChanged }: AdminDashboardProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(false);
  const [busyMessage, setBusyMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  const [services, setServices] = useState<ServiceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  const [enquiryFilter, setEnquiryFilter] = useState<'all' | GroupDivisionKey>('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [enqNotesDraft, setEnqNotesDraft] = useState('');
  const [enqStatusDraft, setEnqStatusDraft] = useState<EnquiryStatus>('new');
  const [enqDivisionDraft, setEnqDivisionDraft] = useState<GroupDivisionKey>('group');

  // Lightweight editors for each tab
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [capabilitiesText, setCapabilitiesText] = useState('');
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [editingJob, setEditingJob] = useState<Partial<JobOpening> | null>(null);
  const [editingPhoto, setEditingPhoto] = useState<Partial<GalleryPhoto> | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (u) {
        setCheckingRole(true);
        const ok = await checkIsAdminUser(u.uid, u.email, u.emailVerified);
        setIsAdmin(ok);
        setCheckingRole(false);
      } else {
        setIsAdmin(false);
      }
    });
    return unsub;
  }, []);

  const loadData = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchAllAdminData();
      setServices(data.services);
      setProjects(data.projects);
      setJobs(data.jobs);
      setGallery(data.gallery);
      setEnquiries(data.enquiries);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load admin records.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      void loadData();
    }
  }, [isAdmin, loadData]);

  const handleSignIn = async () => {
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Sign-in cancelled or failed.');
    }
  };

  const handleSeedCatalog = async () => {
    setBusyMessage('Seeding starter catalog to Firestore...');
    setErrorMsg(null);
    setNoticeMsg(null);
    try {
      await seedInitialCatalogToFirestore();
      await loadData();
      onCatalogChanged();
      setNoticeMsg('Starter catalog saved to Firestore.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Seed operation failed.');
    } finally {
      setBusyMessage(null);
    }
  };

  const openEnquiryDrawer = (enq: Enquiry) => {
    setSelectedEnquiry(enq);
    setEnqNotesDraft(enq.notes || '');
    setEnqStatusDraft(enq.status);
    setEnqDivisionDraft(enq.division);
  };

  if (!authReady || checkingRole) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-6">
        <div className="text-sm text-slate-600">Checking administrator session...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[72vh] flex items-center justify-center bg-slate-50 px-6 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 p-8 sm:p-10 space-y-6">
          <div>
            <div className="text-xs font-medium text-slate-500 mb-2">ASJ Group Admin Portal</div>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              Administrator Sign In
            </h1>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Sign in with your authorized Google account to manage services, projects, job
              openings, gallery photos, and incoming business enquiries.
            </p>
          </div>
          {errorMsg && (
            <div className="px-3.5 py-2.5 text-xs bg-red-50 border border-red-200 text-red-800">
              {errorMsg}
            </div>
          )}
          <button
            type="button"
            onClick={handleSignIn}
            className="w-full py-3 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[72vh] flex items-center justify-center bg-slate-50 px-6 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 p-8 space-y-5">
          <h1 className="font-display text-xl font-bold text-slate-900">
            Access Restricted
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            The account <span className="font-medium text-slate-900">{user.email}</span> does not
            have administrator access to the ASJ Group dashboard.
          </p>
          <button
            type="button"
            onClick={() => void signOut(auth)}
            className="px-4 py-2.5 text-xs font-semibold border border-slate-300 text-slate-900 hover:bg-slate-50 cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  const catalogEmpty =
    services.length === 0 && projects.length === 0 && jobs.length === 0 && gallery.length === 0;

  const filteredEnquiries = enquiries.filter((e) =>
    enquiryFilter === 'all' ? true : e.division === enquiryFilter,
  );
  const newEnquiryCount = enquiries.filter((e) => e.status === 'new').length;

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'services', label: 'Services', icon: Layers, count: services.length },
    { id: 'projects', label: 'Projects', icon: FolderKanban, count: projects.length },
    { id: 'jobs', label: 'Job Openings', icon: Briefcase, count: jobs.length },
    { id: 'gallery', label: 'Photographs', icon: ImageIcon, count: gallery.length },
    { id: 'enquiries', label: 'Enquiries', icon: Inbox, count: newEnquiryCount || enquiries.length },
  ];

  return (
    <div className="min-h-[82vh] bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col shrink-0">
        <div className="px-6 py-5 border-b border-slate-200">
          <div className="font-display text-base font-bold text-slate-900">ASJ Admin Console</div>
          <div className="text-xs text-slate-500 truncate mt-0.5">{user.email}</div>
        </div>
        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-3 py-2.5 text-sm font-medium flex items-center justify-between gap-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {typeof item.count === 'number' && (
                  <span
                    className={`font-mono-tabular text-xs ${active ? 'text-slate-300' : 'text-slate-400'}`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="mt-auto p-3 border-t border-slate-200 hidden lg:block">
          <button
            type="button"
            onClick={() => void signOut(auth)}
            className="w-full px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 capitalize">{tab}</h1>
            <div className="text-xs text-slate-500 mt-0.5">
              Firestore-backed management across ASJ Veltriq Technologies Pvt Ltd and ASJ Infraprojects
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void signOut(auth)}
              className="lg:hidden px-3 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 cursor-pointer"
            >
              Sign out
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="px-4 py-3 text-xs bg-red-50 border border-red-200 text-red-800 flex items-center justify-between gap-2">
            <span className="break-all">{errorMsg}</span>
            <button type="button" onClick={() => setErrorMsg(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {noticeMsg && (
          <div className="px-4 py-3 text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between gap-2">
            <span>{noticeMsg}</span>
            <button type="button" onClick={() => setNoticeMsg(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {busyMessage && (
          <div className="px-4 py-3 text-xs bg-sky-50 border border-sky-200 text-sky-900">
            {busyMessage}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: 'Services', value: services.length },
                { label: 'Projects', value: projects.length },
                { label: 'Open Roles', value: jobs.filter((j) => j.status === 'open').length },
                { label: 'Gallery Photos', value: gallery.length },
                { label: 'New Enquiries', value: newEnquiryCount },
              ].map((stat) => (
                <div key={stat.label} className="bg-white border border-slate-200 p-5">
                  <div className="text-xs text-slate-500">{stat.label}</div>
                  <div className="font-display text-3xl font-bold text-slate-900 mt-1 tabular-nums">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            {catalogEmpty && (
              <div className="bg-white border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-display text-base font-semibold text-slate-900">
                    Initialize starter corporate catalog
                  </div>
                  <p className="text-sm text-slate-600">
                    Your Firestore database is ready. Click once to save the starter services,
                    projects, job openings, and gallery items so you can edit or expand them here.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleSeedCatalog()}
                  disabled={Boolean(busyMessage)}
                  className="px-5 py-2.5 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <Database className="w-4 h-4" />
                  <span>Seed Starter Catalog</span>
                </button>
              </div>
            )}

            <div className="bg-white border border-slate-200">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Recent Enquiries
                </h2>
                <button
                  type="button"
                  onClick={() => setTab('enquiries')}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                >
                  Open Inbox
                </button>
              </div>
              {enquiries.length === 0 ? (
                <div className="p-8 text-sm text-slate-500 text-center">
                  No enquiries submitted yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {enquiries.slice(0, 5).map((enq) => (
                    <button
                      key={enq.id}
                      type="button"
                      onClick={() => {
                        setTab('enquiries');
                        openEnquiryDrawer(enq);
                      }}
                      className="w-full px-5 py-3.5 text-left hover:bg-slate-50 flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {enq.name}{' '}
                          <span className="font-normal text-slate-500">· {enq.enquiryType}</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{enq.routedTo}</div>
                      </div>
                      <span className="text-xs font-medium text-slate-700 capitalize">
                        {enq.status}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SERVICES */}
        {tab === 'services' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setEditingService({
                    division: 'veltriq',
                    order: services.length + 1,
                    title: '',
                    summary: '',
                    capabilities: [],
                    metricLabel: '',
                    status: 'active',
                  });
                  setCapabilitiesText('');
                }}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="bg-white border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Division</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {services.map((srv) => (
                    <tr key={srv.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono-tabular text-xs">{srv.order}</td>
                      <td className="px-4 py-3 font-medium text-slate-900">{srv.title}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {srv.division === 'veltriq' ? 'Veltriq Tech' : 'Infraprojects'}
                      </td>
                      <td className="px-4 py-3 text-xs capitalize text-slate-700">{srv.status}</td>
                      <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingService(srv);
                            setCapabilitiesText(srv.capabilities.join('\n'));
                          }}
                          className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteService(srv.id);
                            await loadData();
                            onCatalogChanged();
                          }}
                          aria-label={`Delete ${srv.title}`}
                          className="text-xs text-red-600 hover:text-red-800 inline-flex items-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {services.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-xs text-slate-500">
                        No services in Firestore yet. Add a service or seed the starter catalog from
                        Overview.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {tab === 'projects' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setEditingProject({
                    division: 'veltriq',
                    title: '',
                    client: '',
                    location: '',
                    category: '',
                    phase: 'ongoing',
                    year: '2026',
                    metric: '',
                    summary: '',
                    imageUrl: IMAGE_PRESETS[0].url,
                    featured: false,
                  })
                }
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="bg-white border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Project</th>
                    <th className="px-4 py-3">Division</th>
                    <th className="px-4 py-3">Phase</th>
                    <th className="px-4 py-3">Year</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-900">{p.title}</div>
                        <div className="text-xs text-slate-500">{p.client}</div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {p.division === 'veltriq' ? 'Veltriq Tech' : 'Infraprojects'}
                      </td>
                      <td className="px-4 py-3 text-xs capitalize text-slate-700">{p.phase}</td>
                      <td className="px-4 py-3 font-mono-tabular text-xs">{p.year}</td>
                      <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setEditingProject(p)}
                          className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteProject(p.id);
                            await loadData();
                            onCatalogChanged();
                          }}
                          aria-label={`Delete ${p.title}`}
                          className="text-xs text-red-600 hover:text-red-800 inline-flex items-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {projects.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-xs text-slate-500">
                        No projects in Firestore yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* JOBS */}
        {tab === 'jobs' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setEditingJob({
                    division: 'group',
                    title: '',
                    department: '',
                    location: '',
                    workMode: 'Hybrid',
                    experience: '3–5 years',
                    summary: '',
                    status: 'open',
                  })
                }
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Post Job Opening</span>
              </button>
            </div>

            <div className="bg-white border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Division</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {jobs.map((j) => (
                    <tr key={j.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-slate-900">{j.title}</td>
                      <td className="px-4 py-3 text-xs capitalize text-slate-600">{j.division}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">{j.location}</td>
                      <td className="px-4 py-3 text-xs capitalize text-slate-700">{j.status}</td>
                      <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setEditingJob(j)}
                          className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteJob(j.id);
                            await loadData();
                            onCatalogChanged();
                          }}
                          aria-label={`Delete ${j.title}`}
                          className="text-xs text-red-600 hover:text-red-800 inline-flex items-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {jobs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-xs text-slate-500">
                        No job openings in Firestore yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* GALLERY */}
        {tab === 'gallery' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setEditingPhoto({
                    division: 'infra',
                    title: '',
                    caption: '',
                    location: '',
                    category: 'Bridges & Viaducts',
                    imageUrl: IMAGE_PRESETS[3].url,
                    year: '2026',
                  })
                }
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Photograph</span>
              </button>
            </div>

            {gallery.length === 0 ? (
              <div className="bg-white border border-slate-200 p-10 text-center text-xs text-slate-500">
                No photographs in Firestore yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {gallery.map((photo) => (
                  <div key={photo.id} className="bg-white border border-slate-200">
                    <div className="aspect-[4/3]">
                      <MediaFrame
                        src={photo.imageUrl}
                        alt={photo.title}
                        division={photo.division}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="text-sm font-semibold text-slate-900">{photo.title}</div>
                      <div className="text-xs text-slate-500">
                        {photo.division === 'veltriq' ? 'Veltriq Tech' : 'Infraprojects'} ·{' '}
                        {photo.category} · {photo.year}
                      </div>
                      <div className="pt-2 flex items-center gap-4 text-xs">
                        <button
                          type="button"
                          onClick={() => setEditingPhoto(photo)}
                          className="font-semibold text-sky-700 hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteGalleryPhoto(photo.id);
                            await loadData();
                            onCatalogChanged();
                          }}
                          className="text-red-600 hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'All Desks' },
                  { id: 'veltriq', label: 'Veltriq Tech' },
                  { id: 'infra', label: 'Infraprojects' },
                  { id: 'group', label: 'Group Corporate' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setEnquiryFilter(f.id)}
                  className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    enquiryFilter === f.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="bg-white border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Routed Desk</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredEnquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-900">{enq.name}</div>
                        <div className="text-xs text-slate-500">{enq.email}</div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">{enq.enquiryType}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">{enq.routedTo}</td>
                      <td className="px-4 py-3 text-xs font-medium capitalize text-slate-800">
                        {enq.status}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => openEnquiryDrawer(enq)}
                          className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredEnquiries.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-xs text-slate-500">
                        No enquiries in this queue.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* SERVICE EDITOR MODAL */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">
                {editingService.id ? 'Edit Service' : 'Add Service'}
              </h2>
              <button type="button" onClick={() => setEditingService(null)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={editingService.division || 'veltriq'}
                onChange={(e) =>
                  setEditingService({ ...editingService, division: e.target.value as DivisionKey })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              >
                <option value="veltriq">Veltriq Technologies</option>
                <option value="infra">Infraprojects</option>
              </select>
              <select
                value={editingService.status || 'active'}
                onChange={(e) =>
                  setEditingService({ ...editingService, status: e.target.value as ServiceStatus })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Service title"
              value={editingService.title || ''}
              onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <textarea
              rows={3}
              placeholder="Summary description"
              value={editingService.summary || ''}
              onChange={(e) => setEditingService({ ...editingService, summary: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <textarea
              rows={4}
              placeholder="Capabilities (one per line, max 8)"
              value={capabilitiesText}
              onChange={(e) => setCapabilitiesText(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Order"
                value={editingService.order ?? 1}
                onChange={(e) =>
                  setEditingService({ ...editingService, order: Number(e.target.value) })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                placeholder="Outcome metric (optional)"
                value={editingService.metricLabel || ''}
                onChange={(e) =>
                  setEditingService({ ...editingService, metricLabel: e.target.value })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 text-xs font-semibold border border-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await saveService(
                      {
                        division: (editingService.division || 'veltriq') as DivisionKey,
                        order: Number(editingService.order ?? 1),
                        title: editingService.title || 'New Service',
                        summary: editingService.summary || 'Enterprise service offering.',
                        capabilities: capabilitiesText.split('\n'),
                        metricLabel: editingService.metricLabel,
                        status: (editingService.status || 'active') as ServiceStatus,
                      },
                      editingService.id,
                    );
                    setEditingService(null);
                    await loadData();
                    onCatalogChanged();
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                  }
                }}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white cursor-pointer"
              >
                Save Service
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT EDITOR MODAL */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">
                {editingProject.id ? 'Edit Project' : 'Add Project'}
              </h2>
              <button type="button" onClick={() => setEditingProject(null)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={editingProject.division || 'veltriq'}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, division: e.target.value as DivisionKey })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              >
                <option value="veltriq">Veltriq Technologies</option>
                <option value="infra">Infraprojects</option>
              </select>
              <select
                value={editingProject.phase || 'ongoing'}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, phase: e.target.value as ProjectPhase })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              >
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Project title"
              value={editingProject.title || ''}
              onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Client"
                value={editingProject.client || ''}
                onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                placeholder="Location"
                value={editingProject.location || ''}
                onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Category"
                value={editingProject.category || ''}
                onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                placeholder="Year (e.g. 2026)"
                value={editingProject.year || ''}
                onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <input
              type="text"
              placeholder="Key deliverable / metric"
              value={editingProject.metric || ''}
              onChange={(e) => setEditingProject({ ...editingProject, metric: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <textarea
              rows={3}
              placeholder="Project summary"
              value={editingProject.summary || ''}
              onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <select
              value={editingProject.imageUrl || IMAGE_PRESETS[0].url}
              onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            >
              {IMAGE_PRESETS.map((preset) => (
                <option key={preset.url} value={preset.url}>
                  Image: {preset.label}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-2 text-xs text-slate-700 pt-1">
              <input
                type="checkbox"
                checked={Boolean(editingProject.featured)}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, featured: e.target.checked })
                }
              />
              <span>Feature on ASJ Group homepage</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-4 py-2 text-xs font-semibold border border-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await saveProject(
                      {
                        division: (editingProject.division || 'veltriq') as DivisionKey,
                        title: editingProject.title || 'New Project',
                        client: editingProject.client || 'ASJ Client',
                        location: editingProject.location || 'Pune, Maharashtra',
                        category: editingProject.category || 'General',
                        phase: (editingProject.phase || 'ongoing') as ProjectPhase,
                        year: editingProject.year || '2026',
                        metric: editingProject.metric || 'Milestone tracking',
                        summary: editingProject.summary || 'ASJ Group project execution.',
                        imageUrl: editingProject.imageUrl,
                        featured: Boolean(editingProject.featured),
                      },
                      editingProject.id,
                    );
                    setEditingProject(null);
                    await loadData();
                    onCatalogChanged();
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                  }
                }}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white cursor-pointer"
              >
                Save Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* JOB EDITOR MODAL */}
      {editingJob && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">
                {editingJob.id ? 'Edit Job Opening' : 'Post Job Opening'}
              </h2>
              <button type="button" onClick={() => setEditingJob(null)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={editingJob.division || 'group'}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, division: e.target.value as GroupDivisionKey })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              >
                <option value="group">ASJ Group</option>
                <option value="veltriq">Veltriq Tech</option>
                <option value="infra">Infraprojects</option>
              </select>
              <select
                value={editingJob.status || 'open'}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, status: e.target.value as JobStatus })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              >
                <option value="open">Open</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Role title"
              value={editingJob.title || ''}
              onChange={(e) => setEditingJob({ ...editingJob, title: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Department"
                value={editingJob.department || ''}
                onChange={(e) => setEditingJob({ ...editingJob, department: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                placeholder="Location"
                value={editingJob.location || ''}
                onChange={(e) => setEditingJob({ ...editingJob, location: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={editingJob.workMode || 'Hybrid'}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, workMode: e.target.value as WorkMode })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              >
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>
              <input
                type="text"
                placeholder="Experience (e.g. 4–7 years)"
                value={editingJob.experience || ''}
                onChange={(e) => setEditingJob({ ...editingJob, experience: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <textarea
              rows={3}
              placeholder="Role summary"
              value={editingJob.summary || ''}
              onChange={(e) => setEditingJob({ ...editingJob, summary: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingJob(null)}
                className="px-4 py-2 text-xs font-semibold border border-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await saveJob(
                      {
                        division: (editingJob.division || 'group') as GroupDivisionKey,
                        title: editingJob.title || 'Open Role',
                        department: editingJob.department || 'Operations',
                        location: editingJob.location || 'Pune, Maharashtra',
                        workMode: (editingJob.workMode || 'Hybrid') as WorkMode,
                        experience: editingJob.experience || '3–5 years',
                        summary: editingJob.summary || 'Join the ASJ Group team.',
                        status: (editingJob.status || 'open') as JobStatus,
                      },
                      editingJob.id,
                    );
                    setEditingJob(null);
                    await loadData();
                    onCatalogChanged();
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                  }
                }}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white cursor-pointer"
              >
                Save Role
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GALLERY PHOTO EDITOR MODAL */}
      {editingPhoto && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">
                {editingPhoto.id ? 'Edit Photograph' : 'Add Photograph'}
              </h2>
              <button type="button" onClick={() => setEditingPhoto(null)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={editingPhoto.division || 'infra'}
                onChange={(e) =>
                  setEditingPhoto({ ...editingPhoto, division: e.target.value as DivisionKey })
                }
                className="px-3 py-2 text-sm border border-slate-300"
              >
                <option value="infra">Infraprojects</option>
                <option value="veltriq">Veltriq Technologies</option>
              </select>
              <input
                type="text"
                placeholder="Year"
                value={editingPhoto.year || '2026'}
                onChange={(e) => setEditingPhoto({ ...editingPhoto, year: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <input
              type="text"
              placeholder="Photo title"
              value={editingPhoto.title || ''}
              onChange={(e) => setEditingPhoto({ ...editingPhoto, title: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <input
              type="text"
              placeholder="Caption"
              value={editingPhoto.caption || ''}
              onChange={(e) => setEditingPhoto({ ...editingPhoto, caption: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Location"
                value={editingPhoto.location || ''}
                onChange={(e) => setEditingPhoto({ ...editingPhoto, location: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
              <input
                type="text"
                placeholder="Category"
                value={editingPhoto.category || ''}
                onChange={(e) => setEditingPhoto({ ...editingPhoto, category: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <select
              value={editingPhoto.imageUrl || IMAGE_PRESETS[3].url}
              onChange={(e) => setEditingPhoto({ ...editingPhoto, imageUrl: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            >
              {IMAGE_PRESETS.map((preset) => (
                <option key={preset.url} value={preset.url}>
                  Preset: {preset.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Or paste custom image URL"
              value={editingPhoto.imageUrl || ''}
              onChange={(e) => setEditingPhoto({ ...editingPhoto, imageUrl: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingPhoto(null)}
                className="px-4 py-2 text-xs font-semibold border border-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await saveGalleryPhoto(
                      {
                        division: (editingPhoto.division || 'infra') as DivisionKey,
                        title: editingPhoto.title || 'Site Photograph',
                        caption: editingPhoto.caption || 'Project progress view.',
                        location: editingPhoto.location || 'Pune, Maharashtra',
                        category: editingPhoto.category || 'Site Progress',
                        imageUrl: editingPhoto.imageUrl || IMAGE_PRESETS[3].url,
                        year: editingPhoto.year || '2026',
                      },
                      editingPhoto.id,
                    );
                    setEditingPhoto(null);
                    await loadData();
                    onCatalogChanged();
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                  }
                }}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white cursor-pointer"
              >
                Save Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ENQUIRY DETAIL & TRIAGE MODAL */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg max-h-[92vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500 font-mono-tabular">{selectedEnquiry.id}</div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {selectedEnquiry.name}
                </h2>
                <div className="text-xs text-slate-600 mt-0.5">
                  {selectedEnquiry.email}
                  {selectedEnquiry.phone ? ` · ${selectedEnquiry.phone}` : ''}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <div className="text-xs font-semibold text-slate-700">
                {selectedEnquiry.enquiryType}
                {selectedEnquiry.organization ? ` · ${selectedEnquiry.organization}` : ''}
              </div>
              {selectedEnquiry.subject && (
                <div className="font-medium text-slate-900">{selectedEnquiry.subject}</div>
              )}
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                {selectedEnquiry.message}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Status</label>
                <select
                  value={enqStatusDraft}
                  onChange={(e) => setEnqStatusDraft(e.target.value as EnquiryStatus)}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                >
                  <option value="new">New</option>
                  <option value="in-review">In Review</option>
                  <option value="responded">Responded</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Assigned Desk
                </label>
                <select
                  value={enqDivisionDraft}
                  onChange={(e) => setEnqDivisionDraft(e.target.value as GroupDivisionKey)}
                  className="w-full px-3 py-2 text-sm border border-slate-300"
                >
                  <option value="group">Group Corporate</option>
                  <option value="veltriq">Veltriq Technologies</option>
                  <option value="infra">Infraprojects</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Internal Admin Notes
              </label>
              <textarea
                rows={3}
                value={enqNotesDraft}
                onChange={(e) => setEnqNotesDraft(e.target.value)}
                placeholder="Track follow-up date, quote reference, or call notes..."
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <div className="flex items-center gap-3 text-xs">
                <a
                  href={`mailto:${selectedEnquiry.email}?subject=${encodeURIComponent(
                    `Re: ${selectedEnquiry.subject || selectedEnquiry.enquiryType}`,
                  )}`}
                  className="font-semibold text-sky-700 hover:underline"
                >
                  Reply Email
                </a>
                <a
                  href={buildWhatsAppUrl(
                    enqDivisionDraft === 'infra' ? 'infra' : 'veltriq',
                    `Regarding ASJ Group enquiry ${selectedEnquiry.id} from ${selectedEnquiry.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-slate-700 hover:underline"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteEnquiry(selectedEnquiry.id);
                    setSelectedEnquiry(null);
                    await loadData();
                  }}
                  className="text-red-600 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await updateEnquiry(selectedEnquiry.id, {
                      status: enqStatusDraft,
                      notes: enqNotesDraft,
                      division: enqDivisionDraft,
                      routedTo: getRoutingDestination(enqDivisionDraft, selectedEnquiry.enquiryType),
                    });
                    setSelectedEnquiry(null);
                    await loadData();
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Update failed.');
                  }
                }}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white cursor-pointer"
              >
                Save Updates
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
