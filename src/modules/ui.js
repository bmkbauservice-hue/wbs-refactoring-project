import { IMAGE_URL } from "./config.js";
import { getMovieTrailer } from "./api.js";

import {
  addMovieToStorage,
  getMoviesFromStorage,
  removeMovieFromStorage,
} from "./storage.js";

export function renderMovies(movies) {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <main>
      <h2
        class="
          mx-auto max-w-7xl px-5 pt-8
          text-center text-4xl font-black uppercase tracking-widest
          text-blue-400
        "
      >
        🎬 Movie Top 1000 🍿
      </h2>

      <section
        class="
          mx-auto grid w-full max-w-none
          grid-cols-2 gap-3
          px-4 py-10
          sm:grid-cols-4
          md:grid-cols-5
          lg:grid-cols-8
          xl:grid-cols-10
        "
      >
        ${movies
          .map(
            (movie) => `
              <article
                class="movie-card min-h-[320px] cursor-pointer"
                data-open-movie-id="${movie.id}"
              >
                <div class="movie-card-inner">

                  <div
                    class="
                      movie-card-front absolute inset-0
                      flex flex-col overflow-hidden rounded-xl
                      border border-white/10
                      bg-slate-900/90
                      shadow-xl
                    "
                  >
                    ${
                      movie.poster_path
                        ? `
                          <img
                            class="aspect-2/3 w-full object-cover"
                            src="${IMAGE_URL}${movie.poster_path}"
                            alt="${movie.title}"
                            loading="lazy"
                          />
                        `
                        : `
                          <div
                            class="
                              flex aspect-2/3
                              items-center justify-center
                              bg-slate-800
                              text-5xl
                            "
                          >
                            🎬
                          </div>
                        `
                    }

                    <h3
                      class="
                        px-2 pt-2
                        text-sm font-semibold text-white
                      "
                    >
                      ${movie.title}
                    </h3>

                    <p
                      class="
                        mt-auto px-2 pb-2
                        text-sm text-amber-400
                      "
                    >
                      ⭐ ${formatRating(movie.vote_average)}
                    </p>
                  </div>

                  <div
                    class="
                      movie-card-back absolute inset-0
                      flex flex-col rounded-xl
                      border border-white/10
                      bg-slate-900
                      p-3
                    "
                  >
                    <h3
                      class="
                        mb-2 text-sm
                        font-bold text-white
                      "
                    >
                      ${movie.title}
                    </h3>

                    <p
                      class="
                        overflow-hidden
                        text-xs leading-relaxed
                        text-slate-300
                      "
                    >
                      ${
                        movie.overview ||
                        "Keine Beschreibung vorhanden."
                      }
                    </p>

                    <button
                      data-movie-id="${movie.id}"
                      class="
                        mt-auto w-full rounded-lg
                        bg-red-600 px-2 py-2
                        text-xs font-semibold text-white
                        transition
                        hover:bg-red-700
                        disabled:cursor-not-allowed
                        disabled:bg-green-700
                      "
                    >
                      ❤️ Zum Diary
                    </button>
                  </div>

                </div>
              </article>
            `,
          )
          .join("")}
      </section>
    </main>
  `;

  setupMovieCards(app, movies);
  setupDiaryButtons(app, movies);
}

function setupMovieCards(app, movies) {
  const movieCards =
    app.querySelectorAll("[data-open-movie-id]");

  movieCards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-movie-id]")) {
        return;
      }

      const movieId =
        Number(card.dataset.openMovieId);

      const movie = movies.find(
        (item) => item.id === movieId,
      );

      if (!movie) {
        return;
      }

      showMovieDetails(movie);
    });
  });
}

function setupDiaryButtons(app, movies) {
  const buttons =
    app.querySelectorAll("[data-movie-id]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const movieId =
        Number(button.dataset.movieId);

      const movie = movies.find(
        (item) => item.id === movieId,
      );

      if (!movie) {
        return;
      }

      const wasAdded =
        addMovieToStorage(movie);

      if (wasAdded) {
        button.textContent =
          "✅ Im Diary gespeichert";
      } else {
        button.textContent =
          "✅ Schon im Diary";
      }

      button.disabled = true;
    });
  });
}

function showMovieDetails(movie) {
  const overlay =
    document.createElement("div");

  overlay.className =
    "movie-detail-overlay";

  overlay.innerHTML = `
    <div class="movie-detail-modal">

      <button
        class="movie-detail-close"
        aria-label="Detailansicht schließen"
      >
        ✕
      </button>

      ${
        movie.poster_path
          ? `
            <img
              class="movie-detail-image"
              src="${IMAGE_URL}${movie.poster_path}"
              alt="${movie.title}"
            />
          `
          : `
            <div
              class="
                movie-detail-image
                flex items-center justify-center
                bg-slate-800
                text-8xl
              "
            >
              🎬
            </div>
          `
      }

      <div class="movie-detail-content">

        <h2>
          ${movie.title}
        </h2>

        <p class="movie-detail-rating">
          ⭐ ${formatRating(movie.vote_average)}
        </p>

        <p class="movie-detail-description">
          ${
            movie.overview ||
            "Keine Beschreibung vorhanden."
          }
        </p>

        <div class="movie-detail-actions">

          <button
            class="movie-trailer-button"
            data-trailer-id="${movie.id}"
          >
            ▶ Trailer ansehen
          </button>

          <button
            class="movie-detail-diary-button"
            data-detail-diary-id="${movie.id}"
          >
            ❤️ Zum Filmtagebuch
          </button>

        </div>

        <div
          class="movie-trailer-container"
          data-trailer-container
        ></div>

      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const closeButton =
    overlay.querySelector(
      ".movie-detail-close",
    );

  closeButton.addEventListener(
    "click",
    () => {
      overlay.remove();
    },
  );

  overlay.addEventListener(
    "click",
    (event) => {
      if (event.target === overlay) {
        overlay.remove();
      }
    },
  );

  const trailerButton =
    overlay.querySelector(
      "[data-trailer-id]",
    );

  trailerButton.addEventListener(
    "click",
    async () => {
      await showTrailer(
        movie,
        trailerButton,
        overlay,
      );
    },
  );

  const diaryButton =
    overlay.querySelector(
      "[data-detail-diary-id]",
    );

  diaryButton.addEventListener(
    "click",
    () => {
      const wasAdded =
        addMovieToStorage(movie);

      if (wasAdded) {
        diaryButton.textContent =
          "✅ Im Diary gespeichert";
      } else {
        diaryButton.textContent =
          "✅ Schon im Diary";
      }

      diaryButton.disabled = true;
    },
  );
}

async function showTrailer(
  movie,
  trailerButton,
  overlay,
) {
  const container =
    overlay.querySelector(
      "[data-trailer-container]",
    );

  if (!container) {
    return;
  }

  trailerButton.disabled = true;
  trailerButton.textContent =
    "⏳ Trailer wird geladen...";

  const trailer =
    await getMovieTrailer(movie.id);

  if (!trailer) {
    trailerButton.textContent =
      "❌ Kein Trailer verfügbar";

    container.innerHTML = `
      <p class="movie-trailer-message">
        Für diesen Film wurde kein Trailer gefunden.
      </p>
    `;

    return;
  }

  trailerButton.textContent =
    "▶ Trailer läuft";

  container.innerHTML = `
    <div class="movie-trailer-wrapper">
      <iframe
        src="https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0"
        title="Trailer zu ${movie.title}"
        allow="
          accelerometer;
          autoplay;
          clipboard-write;
          encrypted-media;
          gyroscope;
          picture-in-picture;
          web-share
        "
        allowfullscreen
      ></iframe>
    </div>
  `;
}

function formatRating(rating) {
  if (
    typeof rating !== "number" ||
    Number.isNaN(rating)
  ) {
    return "–";
  }

  return rating.toFixed(1);
}

export function renderJournal(movies) {
  const app =
    document.querySelector("#app");

  if (movies.length === 0) {
    app.innerHTML = `
      <p class="py-20 text-center text-xl text-white">
        Noch keine Filme im Tagebuch gespeichert.
      </p>
    `;

    return;
  }

  app.innerHTML = `
    <main>

      <h2
        class="
          py-10 text-center text-4xl
          font-black uppercase tracking-widest
          text-blue-400
        "
      >
        🎬 Mein Filmtagebuch
      </h2>

      <section
        class="
          mx-auto grid max-w-[1500px]
          grid-cols-1 gap-6
          px-6 pb-10
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5
        "
      >
        ${movies
          .map(
            (movie) => `
              <article
                class="
                  flex h-full flex-col
                  overflow-hidden rounded-xl
                  border border-white/10
                  bg-slate-900/90
                  shadow-xl
                "
              >
                ${
                  movie.poster_path
                    ? `
                      <img
                        class="aspect-2/3 w-full object-cover"
                        src="${IMAGE_URL}${movie.poster_path}"
                        alt="${movie.title}"
                        loading="lazy"
                      />
                    `
                    : `
                      <div
                        class="
                          flex aspect-2/3
                          items-center justify-center
                          bg-slate-800
                          text-7xl
                        "
                      >
                        🎬
                      </div>
                    `
                }

                <h3
                  class="
                    px-3 pt-3
                    font-semibold text-white
                  "
                >
                  ${movie.title}
                </h3>

                <p
                  class="
                    px-3 pt-1
                    text-sm text-amber-400
                  "
                >
                  ⭐ ${formatRating(movie.vote_average)}
                </p>

                <div class="mt-auto p-3">

                  <button
                    data-remove-movie-id="${movie.id}"
                    class="
                      w-full rounded-lg
                      bg-red-600 px-3 py-2
                      font-semibold text-white
                      transition
                      hover:bg-red-700
                    "
                  >
                    🗑️ Aus Diary entfernen
                  </button>

                </div>
              </article>
            `,
          )
          .join("")}
      </section>

    </main>
  `;

  const removeButtons =
    app.querySelectorAll(
      "[data-remove-movie-id]",
    );

  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const movieId =
        Number(
          button.dataset.removeMovieId,
        );

      removeMovieFromStorage(movieId);

      const updatedMovies =
        getMoviesFromStorage();

      renderJournal(updatedMovies);
    });
  });
}