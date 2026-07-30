import { IMAGE_URL } from "./config.js";

export function renderMovies(movies) {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <main>
      <h1>🎬 Movie Explorer</h1>

      <section class="movie-grid">
        ${movies
          .map(
            (movie) => `
              <article class="movie-card">
                <img src="${IMAGE_URL}${movie.poster_path}" alt="${movie.title}">
                <h2>${movie.title}</h2>
                <p>⭐ ${movie.vote_average}</p>
              </article>
            `
          )
          .join("")}
      </section>
    </main>
  `;
}