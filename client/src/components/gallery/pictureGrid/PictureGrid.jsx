// Internal imports

import PictureCard from "../pictureCard/PictureCard";
import "./PictureGrid.css";
/**
 * Renders a responsive grid of PictureCard components.
 * Shows a fallback message when the list is empty.
 *
 * @param {Array} pictures list of picture objects to display
 */
function PictureGrid({ pictures }) {
  if (pictures.length === 0) {
    return <p className="no-results">No pictures found.</p>;
  }

  return (
    <div className="picture-grid">
      {pictures.map((picture) => (
        <PictureCard key={picture.id} picture={picture} />
      ))}
    </div>
  );
}

export default PictureGrid;
