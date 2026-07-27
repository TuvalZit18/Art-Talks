// Internal imports
import { usePictures } from "../../hooks/usePictures.js";
import SearchBar from "../../components/gallery/searchBar/SearchBar.jsx";
import PictureGrid from "../../components/gallery/pictureGrid/PictureGrid.jsx";
import "./GalleryPage.css";
/**
 * Gallery homepage: displays the searchable picture grid.
 */
function GalleryPage() {
  const { filteredPictures, searchTerm, setSearchTerm, isLoading, error } =
    usePictures();

  if (isLoading) {
    return <p className="status-message">Loading pictures...</p>;
  }

  if (error) {
    return <p className="status-message error">{error}</p>;
  }

  return (
    <div className="gallery-page">
      <h1>Art Talks</h1>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <PictureGrid pictures={filteredPictures} />
    </div>
  );
}

export default GalleryPage;
