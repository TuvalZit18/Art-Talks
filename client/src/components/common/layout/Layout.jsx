// Internal imports
import Footer from "../footer/Footer.jsx";
import "./Layout.css";

/**
 * Page layout wrapper shared across all routes.
 * Ensures the footer stays pinned to the bottom of the viewport
 * even when page content is shorter than the screen height.
 *
 * @param {React.ReactNode} children the page content to render
 */
function Layout({ children }) {
  return (
    <div className="app-layout">
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
