import { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AdminDashboard } from './components/AdminDashboard';
import { CareersPage } from './components/CareersPage';
import { ContactPage } from './components/ContactPage';
import { EnquiryModal } from './components/EnquiryModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { InfrastructureDivision } from './components/InfrastructureDivision';
import { ProjectModal } from './components/ProjectModal';
import { TechnologyDivision } from './components/TechnologyDivision';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import {
  SEED_GALLERY,
  SEED_JOBS,
  SEED_PROJECTS,
  SEED_SERVICES,
} from './data/seedData';
import {
  fetchPublicGallery,
  fetchPublicJobs,
  fetchPublicProjects,
  fetchPublicServices,
} from './lib/dataService';
import type {
  EnquiryPrefill,
  GalleryPhoto,
  JobOpening,
  PageRoute,
  ProjectItem,
  ServiceItem,
  ThemeMode,
} from './types';

function routeFromHash(): PageRoute {
  const clean = window.location.hash.replace(/^#\/?/, '').trim();
  const valid: PageRoute[] = ['home', 'veltriq', 'infra', 'about', 'careers', 'contact', 'admin'];
  return valid.includes(clean as PageRoute) ? (clean as PageRoute) : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => routeFromHash());
  const [services, setServices] = useState<ServiceItem[]>(SEED_SERVICES);
  const [projects, setProjects] = useState<ProjectItem[]>(SEED_PROJECTS);
  const [jobs, setJobs] = useState<JobOpening[]>(SEED_JOBS);
  const [gallery, setGallery] = useState<GalleryPhoto[]>(SEED_GALLERY);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(null);

  const theme: ThemeMode =
    route === 'veltriq' ? 'veltriq' : route === 'infra' ? 'infra' : 'group';

  const loadPublicCatalog = useCallback(async () => {
    const [srv, proj, jb, gal] = await Promise.all([
      fetchPublicServices(),
      fetchPublicProjects(),
      fetchPublicJobs(),
      fetchPublicGallery(),
    ]);
    setServices(srv);
    setProjects(proj);
    setJobs(jb);
    setGallery(gal);
  }, []);

  useEffect(() => {
    void loadPublicCatalog();
  }, [loadPublicCatalog]);

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    setRoute(next);
    window.location.hash = next === 'home' ? '' : `#/${next}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openEnquiry = useCallback((prefill: EnquiryPrefill) => {
    setEnquiryPrefill(prefill);
    setEnquiryModalOpen(true);
  }, []);

  const handleHeaderPrimaryAction = useCallback(() => {
    if (route === 'veltriq') {
      openEnquiry({
        division: 'veltriq',
        enquiryType: 'Software Demo',
        subject: 'Request for ASJ Veltriq Demo',
      });
    } else if (route === 'infra') {
      openEnquiry({
        division: 'infra',
        enquiryType: 'Project Quotation',
        subject: 'Request for ASJ Infraprojects Quotation',
      });
    } else {
      navigate('contact');
    }
  }, [route, openEnquiry, navigate]);

  return (
    <ErrorBoundary>
      <div
        data-theme={theme}
        className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--surface-ink)] transition-colors duration-200"
      >
        <Header
          route={route}
          theme={theme}
          onNavigate={navigate}
          onPrimaryAction={handleHeaderPrimaryAction}
        />

        <main className="flex-1 w-full">
          {route === 'home' && (
            <HomePage
              projects={projects}
              onNavigate={navigate}
              onSelectProject={setSelectedProject}
              onOpenEnquiry={openEnquiry}
            />
          )}
          {route === 'veltriq' && (
            <TechnologyDivision
              services={services}
              projects={projects}
              onNavigate={navigate}
              onSelectProject={setSelectedProject}
              onOpenEnquiry={openEnquiry}
            />
          )}
          {route === 'infra' && (
            <InfrastructureDivision
              services={services}
              projects={projects}
              gallery={gallery}
              onNavigate={navigate}
              onSelectProject={setSelectedProject}
              onOpenEnquiry={openEnquiry}
            />
          )}
          {route === 'about' && <AboutPage onNavigate={navigate} />}
          {route === 'careers' && <CareersPage jobs={jobs} onApply={openEnquiry} />}
          {route === 'contact' && <ContactPage prefill={enquiryPrefill} />}
          {route === 'admin' && <AdminDashboard onCatalogChanged={() => void loadPublicCatalog()} />}
        </main>

        {route !== 'admin' && <Footer onNavigate={navigate} />}
        {route !== 'admin' && <WhatsAppWidget theme={theme} />}

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onEnquire={openEnquiry}
        />

        <EnquiryModal
          open={enquiryModalOpen}
          prefill={enquiryPrefill}
          onClose={() => setEnquiryModalOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
