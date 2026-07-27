// External imports
import { useState, useEffect, useMemo } from "react";

// Internal imports
import { fetchPictures } from "../api/pictures.js";

/**
 * Loads the pictures list from the backend and exposes
 * search-filtered results based on name or artist.
 *
 * @returns {{
 *   pictures: Array,
 *   filteredPictures: Array,
 *   searchTerm: string,
 *   setSearchTerm: Function,
 *   isLoading: boolean,
 *   error: string|null
 * }}
 */
export function usePictures() {
  const [pictures, setPictures] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // ─── Fetch pictures on mount ─────────────────────────────────
  useEffect(() => {
    let isMounted = true;

    async function loadPictures() {
      try {
        const data = await fetchPictures();
        if (isMounted) {
          setPictures(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load pictures");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadPictures();

    return () => {
      isMounted = false;
    };
  }, []);

  // ─── Search filtering ─────────────────────────────────────────
  const filteredPictures = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return pictures;

    return pictures.filter(
      (picture) =>
        picture.name.toLowerCase().includes(term) ||
        picture.artist.toLowerCase().includes(term),
    );
  }, [pictures, searchTerm]);

  return {
    pictures,
    filteredPictures,
    searchTerm,
    setSearchTerm,
    isLoading,
    error,
  };
}
