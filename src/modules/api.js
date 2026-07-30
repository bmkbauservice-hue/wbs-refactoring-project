import { API_KEY, BASE_URL } from "./config.js";

export async function getPopularMovies() {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=de-DE&page=1`
  );

  const data = await response.json();
  return data.results;
}