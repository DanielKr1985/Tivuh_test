import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { ScrollToTop } from '@/components/ScrollToTop';
import { ToastProvider } from '@/components/ui/Toast';
import { HomePage } from '@/pages/Home';
import { PropertiesPage } from '@/pages/Properties';
import { PropertyPage } from '@/pages/PropertyPage';
import { ContactPage } from '@/pages/Contact';
import { AdminLoginPage } from '@/pages/AdminLogin';
import { AdminPropertiesPage, AdminProfilePage } from '@/pages/AdminDashboard';
import { AdminLayout } from '@/components/admin/AdminLayout';

function PublicChrome({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  return (
    <>
      {!isAdmin && <Navbar />}
      {isAdmin && <Navbar />}
      <main className="min-h-[60vh]">{children}</main>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppButton />}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <HashRouter>
          <ScrollToTop />
          <PublicChrome>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/properties" element={<PropertiesPage />} />
              <Route path="/properties/:id" element={<PropertyPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminLoginPage />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminPropertiesPage />} />
                <Route path="profile" element={<AdminProfilePage />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PublicChrome>
        </HashRouter>
      </ToastProvider>
    </ErrorBoundary>
  );
}

function NotFound() {
  return (
    <div className="container-px mx-auto max-w-xl pt-32 pb-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">404</p>
      <h1 className="font-heading text-4xl text-cream mb-4">העמוד לא נמצא</h1>
      <p className="text-cream-muted mb-6">ייתכן שהקישור שגוי או שהעמוד הוסר.</p>
      <a href="#/" className="btn-gold inline-flex">חזרה לדף הבית</a>
    </div>
  );
}
