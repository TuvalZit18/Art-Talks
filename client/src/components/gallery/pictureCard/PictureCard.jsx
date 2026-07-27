// External imports
import { Link } from "react-router-dom";

// Internal imports
import Tooltip from "../../common/tooltip/Tooltip.jsx";
import "./PictureCard.css";
/**
 * Displays a single picture in the gallery grid: image, artist name,
 * and a short description. Links to the picture's discussion page.
 *
 * @param {Object} picture picture object with id, name, artist, description, imageUrl, resolution, weight
 */
function PictureCard({ picture }) {
  return (
    <Link to={`/picture/${picture.id}`} className="picture-card">
      <Tooltip resolution={picture.resolution} weight={picture.weight}>
        <img src={picture.imageUrl} alt={picture.name} />
      </Tooltip>
      <div className="picture-card-info">
        <h3>{picture.name}</h3>
        <p className="artist">{picture.artist}</p>
        <p className="description">{picture.description}</p>
      </div>
    </Link>
  );
}

export default PictureCard;
