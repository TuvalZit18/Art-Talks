// Internal imports
import "./PictureDetails.css";
/**
 * Displays the selected picture along with its name and artist
 * on the discussion page.
 *
 * @param {Object} picture picture object with name, artist, imageUrl
 */
function PictureDetails({ picture }) {
  return (
    <div className="picture-details">
      <img src={picture.imageUrl} alt={picture.name} />
      <h2>{picture.name}</h2>
      <p className="artist">{picture.artist}</p>
    </div>
  );
}

export default PictureDetails;
