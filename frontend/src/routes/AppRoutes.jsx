import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';

// Lazy load pages for code splitting
const Landing = lazy(() => import('../pages/Landing'));
const EditorPage = lazy(() => import('../pages/EditorPage'));

/** Loading fallback with brand-consistent spinner */
function LoadingFallback() {
  return (
    <div className="min-h-screen bg-surface-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-gray-400 font-mono">Loading CodeSync...</p>
      </div>
    </div>
  );
}

/**
 * Application routes with lazy-loaded pages.
 * 
 * /              → Landing page
 * /editor/:roomId → Collaborative editor
 */
export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/editor/:roomId" element={<EditorPage />} />
      </Routes>
    </Suspense>
  );
}
