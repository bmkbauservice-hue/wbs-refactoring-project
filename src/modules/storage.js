const STORAGE_KEY = "movie-diary";

export function getMoviesFromStorage() {
  const movies = localStorage.getItem(STORAGE_KEY);

  return movies ? JSON.parse(movies) : [];
}

export function saveMoviesToStorage(movies) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

export function addMovieToStorage(movie) {
  const movies = getMoviesFromStorage();

  const alreadySaved = movies.some(
    (savedMovie) => savedMovie.id === movie.id,
  );

  if (alreadySaved) {
    return false;
  }

  movies.push(movie);
  saveMoviesToStorage(movies);

  return true;
}

export function removeMovieFromStorage(movieId) {
  const movies = getMoviesFromStorage();

  const updatedMovies = movies.filter(
    (movie) => movie.id !== movieId,
  );

  saveMoviesToStorage(updatedMovies);
}