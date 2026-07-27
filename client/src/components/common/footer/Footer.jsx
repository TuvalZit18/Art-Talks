// Internal imports
import "./Footer.css";

/**
 * Site-wide footer displayed on every page.
 * Shows the app name, author, task/company info, and tech stack,
 * each on its own line.
 */
function Footer() {
  const techStack = [
    "React",
    "Vite",
    "React Router DOM",
    "Axios",
    "Node.js",
    "Express",
    "WebSocket",
    "CSS3",
  ];

  return (
    <footer className="app-footer">
      <p className="footer-app-name">Art Talks</p>
      <p className="footer-author">Tuval Zitelbach</p>
      <p className="footer-task">Compie Technologies – Home Assignment</p>
      <p className="footer-stack">{techStack.join(" · ")}</p>
    </footer>
  );
}

export default Footer;
