import { API_KEY, BASE_URL } from "./config.js";

export async function getPopularMovies(batch = 0) {
  try {
    const firstPage = batch * 5 + 1;

    const pages = [
      firstPage,
      firstPage + 1,
      firstPage + 2,
      firstPage + 3,
      firstPage + 4,
    ];

    const requests = pages.map((page) =>
      fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=de-DE&page=${page}`,
      ),
    );

    const responses = await Promise.all(requests);

    for (const response of responses) {
      if (!response.ok) {
        throw new Error("Beliebte Filme konnten nicht geladen werden.");
      }
    }

    const data = await Promise.all(
      responses.map((response) => response.json()),
    );

    return data.flatMap((page) => page.results).slice(0, 100);
  } catch (error) {
    console.error(error);

    throw new Error("Keine Verbindung zur Film-Datenbank.");
  }
}

export async function searchMovies(searchTerm) {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&language=de-DE&query=${encodeURIComponent(
        searchTerm,
      )}&page=1`,
    );

    if (!response.ok) {
      throw new Error("Die Filmsuche ist fehlgeschlagen.");
    }

    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error(error);

    throw new Error("Die Filmsuche ist fehlgeschlagen.");
  }
}

export async function getMovieTrailer(movieId) {
  try {
    let response = await fetch(
      `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=de-DE`,
    );

    if (!response.ok) {
      throw new Error("Trailer konnten nicht geladen werden.");
    }

    let data = await response.json();

    let trailer = findBestTrailer(data.results);

    if (!trailer) {
      response = await fetch(
        `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`,
      );

      if (!response.ok) {
        throw new Error("Trailer konnten nicht geladen werden.");
      }

      data = await response.json();

      trailer = findBestTrailer(data.results);
    }

    return trailer;
  } catch (error) {
    console.error(error);

    return null;
  }
}

function findBestTrailer(videos) {
  if (!Array.isArray(videos)) {
    return null;
  }

  const youtubeVideos = videos.filter((video) => video.site === "YouTube");

  const officialTrailer = youtubeVideos.find(
    (video) => video.type === "Trailer" && video.official === true,
  );

  if (officialTrailer) {
    return officialTrailer;
  }

  const trailer = youtubeVideos.find((video) => video.type === "Trailer");

  if (trailer) {
    return trailer;
  }

  const teaser = youtubeVideos.find((video) => video.type === "Teaser");

  if (teaser) {
    return teaser;
  }

  return null;
}

export async function getMovieWatchProviders(movieId) {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${movieId}/watch/providers?api_key=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error("Streaming-Anbieter konnten nicht geladen werden.");
    }

    const data = await response.json();

    const germany = data.results?.DE;

    if (!germany) {
      return null;
    }

    return {
      link: germany.link || null,

      free: germany.free || [],

      ads: germany.ads || [],

      flatrate: germany.flatrate || [],

      rent: germany.rent || [],

      buy: germany.buy || [],
    };
  } catch (error) {
    console.error(error);

    return null;
  }
}
