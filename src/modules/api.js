import { API_KEY, BASE_URL } from "./config.js";

export async function getPopularMovies() {
  try {
    // Holt die beliebtesten Filme von der TMDB-API
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=de-DE&page=1`,
    );

    if (!response.ok) {
      throw new Error("Beliebte Filme konnten nicht geladen werden.");
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error(error);
    throw new Error("Keine Verbindung zur Film-Datenbank.");
  }
}

export async function searchMovies(searchTerm) {
  try {
    // Sucht nach Filmen basierend auf dem Suchbegriff
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&language=de-DE&query=${encodeURIComponent(
        searchTerm,
      )}`,
    );

    if (!response.ok) {
      throw new Error("Die Filmsuche ist fehlgeschlagen.");
    }

    const data = await response.json(); // Gibt die Suchergebnisse zurück
    return data.results;
  } catch (error) {
    console.error(error);
    throw new Error(
      "Die Filmsuche ist fehlgeschlagen. Prüfe deine Internetverbindung.",
    );
  }
}
