// External imports
import { useState } from "react";

//Internal imports
import "./Tooltip.css";
/**
 * Wraps children with a hover tooltip showing extra info.
 * Used on the gallery homepage (bonus) to display image
 * resolution and weight on mouseover.
 *
 * @param {React.ReactNode} children element to attach the hover listener to
 * @param {string} resolution image resolution, e.g. "800x600"
 * @param {string} weight image file size, e.g. "245 KB"
 */
function Tooltip({ children, resolution, weight }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="tooltip-box">
          <p>Resolution: {resolution}</p>
          <p>Size: {weight}</p>
        </div>
      )}
    </div>
  );
}

export default Tooltip;
