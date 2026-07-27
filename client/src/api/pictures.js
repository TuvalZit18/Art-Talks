// External imports
import axios from "axios";

/**
 * Base URL for the Art Talks backend API.
 */
const API_BASE_URL = "http://localhost:4000/api";

// ─── API calls ────────────────────────────────────────────────
/**
 * Fetches the full list of pictures from the backend.
 * @returns {Promise<Array>} array of picture objects
 */
export async function fetchPictures() {
  const response = await axios.get(`${API_BASE_URL}/pictures`);
  return response.data;
}

/**
 * Fetches a single picture by id from the backend.
 * @param {string|number} id
 * @returns {Promise<Object>} picture object
 */
export async function fetchPictureById(id) {
  const response = await axios.get(`${API_BASE_URL}/pictures/${id}`);
  return response.data;
}
