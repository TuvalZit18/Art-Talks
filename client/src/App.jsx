// External imports
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Internal imports
import Layout from "./components/common/layout/Layout.jsx";

const GalleryPage = lazy(() => import("./pages/galleryPage/GalleryPage.jsx"));
const DiscussionPage = lazy(
  () => import("./pages/discussionPage/DiscussionPage.jsx"),
);

/**
 * Root application component. Wraps all routes in the shared
 * Layout and lazy-loads each page so its code is only downloaded
 * when the user actually navigates to it.
 */
function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<p className="status-message">Loading...</p>}>
          <Routes>
            <Route path="/" element={<GalleryPage />} />
            <Route path="/picture/:id" element={<DiscussionPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
