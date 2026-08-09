import { IMAGE_URL } from "./config.js";
import { initFlipSound, playFlipSound } from "./sound.js";

import { getMovieTrailer, getMovieWatchProviders } from "./api.js";

import {
  addMovieToStorage,
  getMoviesFromStorage,
  removeMovieFromStorage,
} from "./storage.js";

/* ======================================== */
/* CARD STYLES / EFFEKTE */
/* ======================================== */

function setupMovieCardStyles() {
  if (document.querySelector("#movie-card-effects")) {
    return;
  }

  const style = document.createElement("style");

  style.id = "movie-card-effects";

  style.textContent = `
    /* ====================================== */
    /* GLEICHMÄSSIGE FILMKARTEN */
    /* ====================================== */

    .movie-card {
      position: relative;

      width: 100%;
      aspect-ratio: 2 / 3;

      min-height: 0 !important;

      perspective: 1400px;

      border-radius: 14px;

      isolation: isolate;
    }

    .movie-card-inner {
      position: absolute;
      inset: 0;

      width: 100%;
      height: 100%;

      transform-style: preserve-3d;

      transition:
        transform 0.85s cubic-bezier(0.2, 0.75, 0.25, 1),
        filter 0.4s ease;
    }

    .movie-card:hover .movie-card-inner {
      transform: rotateY(180deg);
    }

    .movie-card-front,
    .movie-card-back {
      position: absolute;
      inset: 0;

      width: 100%;
      height: 100%;

      overflow: hidden;

      border-radius: 14px;

      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }

    .movie-card-front {
      background: #020617;
    }

    .movie-card-back {
      transform: rotateY(180deg);

      background:
        radial-gradient(
          circle at top,
          rgba(30, 64, 175, 0.28),
          transparent 45%
        ),
        #0f172a;
    }

    /* ====================================== */
    /* COVER */
    /* ====================================== */

    .movie-card-poster {
      position: absolute;
      inset: 0;

      width: 100%;
      height: 100%;

      /*
       * Das Cover wird exakt auf die Karte gelegt.
       * Dadurch bleibt das gesamte Motiv sichtbar
       * und es gibt keine schwarzen Balken.
       */
      object-fit: fill;

      transition:
        transform 0.7s ease,
        filter 0.7s ease;
    }

    .movie-card:hover .movie-card-poster {
      transform: scale(1.025);

      filter:
        brightness(1.08)
        saturate(1.1);
    }

    /* ====================================== */
    /* TITEL OVERLAY */
    /* ====================================== */

    .movie-card-overlay {
      position: absolute;

      left: 0;
      right: 0;
      bottom: 0;

      z-index: 4;

      padding:
        45px
        10px
        10px;

      background:
        linear-gradient(
          to top,
          rgba(0, 0, 0, 0.98) 0%,
          rgba(0, 0, 0, 0.8) 42%,
          rgba(0, 0, 0, 0) 100%
        );
    }

    .movie-card-title {
      margin: 0;

      overflow: hidden;

      display: -webkit-box;

      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;

      font-size: 0.82rem;
      font-weight: 800;

      line-height: 1.15;

      color: white;

      text-shadow:
        0 2px 5px black,
        0 0 12px rgba(0, 0, 0, 0.9);
    }

    .movie-card-rating {
      margin-top: 5px;

      font-size: 0.78rem;
      font-weight: 700;

      color: #fbbf24;

      text-shadow:
        0 2px 4px black;
    }

    /* ====================================== */
    /* KARTEN GLOW */
    /* ====================================== */

    .movie-card::before {
      content: "";

      position: absolute;

      inset: -2px;

      z-index: -2;

      border-radius: 16px;

      opacity: 0;

      background:
        linear-gradient(
          135deg,
          #2563eb,
          #38bdf8,
          #ffffff,
          #a855f7,
          #2563eb
        );

      background-size: 300% 300%;

      filter: blur(7px);

      transition:
        opacity 0.35s ease;

      animation:
        movie-card-glow 3s linear infinite;
    }

    .movie-card:hover::before {
      opacity: 0.9;
    }

    @keyframes movie-card-glow {
      0% {
        background-position: 0% 50%;
      }

      50% {
        background-position: 100% 50%;
      }

      100% {
        background-position: 0% 50%;
      }
    }

    /* ====================================== */
    /* SCHWEIFEFFEKT BEIM DREHEN */
    /* ====================================== */

    .movie-card::after {
      content: "";

      position: absolute;

      top: -20%;
      bottom: -20%;

      left: -65%;

      z-index: 20;

      width: 48%;

      opacity: 0;

      pointer-events: none;

      transform:
        translateX(-170%)
        rotate(12deg);

      background:
        linear-gradient(
          90deg,
          transparent 0%,
          rgba(56, 189, 248, 0.05) 18%,
          rgba(56, 189, 248, 0.4) 36%,
          rgba(255, 255, 255, 0.98) 50%,
          rgba(168, 85, 247, 0.55) 64%,
          rgba(37, 99, 235, 0.15) 82%,
          transparent 100%
        );

      filter:
        blur(5px)
        drop-shadow(
          0 0 14px
          rgba(56, 189, 248, 0.95)
        )
        drop-shadow(
          0 0 28px
          rgba(168, 85, 247, 0.75)
        );
    }

    .movie-card:hover::after {
      animation:
        movie-card-swish
        0.95s
        cubic-bezier(0.15, 0.65, 0.2, 1)
        forwards;
    }

    @keyframes movie-card-swish {
      0% {
        opacity: 0;

        transform:
          translateX(-170%)
          rotate(12deg);
      }

      18% {
        opacity: 0.45;
      }

      45% {
        opacity: 1;
      }

      78% {
        opacity: 0.7;
      }

      100% {
        opacity: 0;

        transform:
          translateX(600%)
          rotate(12deg);
      }
    }

    /* ====================================== */
    /* RÜCKSEITE */
    /* ====================================== */

    .movie-card-back-content {
      position: absolute;
      inset: 0;

      display: flex;
      flex-direction: column;

      padding: 12px;
    }

    .movie-card-back-title {
      margin-bottom: 8px;

      font-size: 0.9rem;
      font-weight: 800;

      color: white;
    }

    .movie-card-description {
      display: -webkit-box;

      overflow: hidden;

      -webkit-line-clamp: 11;
      -webkit-box-orient: vertical;

      font-size: 0.7rem;
      line-height: 1.45;

      color: #cbd5e1;
    }

    /* ====================================== */
    /* DIARY POSTER */
    /* ====================================== */

    .journal-poster-wrapper {
      width: 100%;

      aspect-ratio: 2 / 3;

      overflow: hidden;

      background: black;
    }

    .journal-poster {
      display: block;

      width: 100%;
      height: 100%;

      object-fit: fill;

      transition:
        transform 0.45s ease,
        filter 0.45s ease;
    }

    article:hover .journal-poster {
      transform: scale(1.025);

      filter: brightness(1.08);
    }

    /* ====================================== */
    /* MOBILE */
    /* ====================================== */

    @media (max-width: 700px) {
      .movie-card-title {
        font-size: 0.74rem;
      }

      .movie-card-rating {
        font-size: 0.7rem;
      }

      .movie-card-description {
        -webkit-line-clamp: 8;

        font-size: 0.66rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .movie-card-inner,
      .movie-card-poster,
      .journal-poster {
        transition: none;
      }

      .movie-card::after,
      .movie-card::before {
        animation: none !important;
      }
    }
  `;

  document.head.appendChild(style);
}

/* ======================================== */
/* FILME RENDERN */
/* ======================================== */

export function renderMovies(movies) {
  setupMovieCardStyles();
  initFlipSound();

  const app = document.querySelector("#app");

  app.innerHTML = `
    <main>

      <h2
        class="
          mx-auto
          max-w-7xl
          px-5
          pt-8
          text-center
          text-4xl
          font-black
          uppercase
          tracking-widest
          text-blue-400
        "
      >
        🎬 Movie Top 1000 🍿
      </h2>

      <section
        class="
          mx-auto
          grid
          w-full
          max-w-none
          grid-cols-2
          gap-4
          px-4
          py-10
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
                class="movie-card cursor-pointer"
                data-open-movie-id="${movie.id}"
              >
                <div class="movie-card-inner">

                  <!-- ================================= -->
                  <!-- VORDERSEITE -->
                  <!-- ================================= -->

                  <div
                    class="
                      movie-card-front
                      border
                      border-white/10
                      shadow-xl
                    "
                  >
                    ${
                      movie.poster_path
                        ? `
                          <img
                            class="movie-card-poster"
                            src="${IMAGE_URL}${movie.poster_path}"
                            alt="${movie.title}"
                            loading="lazy"
                          />
                        `
                        : `
                          <div
                            class="
                              flex
                              h-full
                              w-full
                              items-center
                              justify-center
                              bg-slate-800
                              text-6xl
                            "
                          >
                            🎬
                          </div>
                        `
                    }

                    <div class="movie-card-overlay">

                      <h3 class="movie-card-title">
                        ${movie.title}
                      </h3>

                      <p class="movie-card-rating">
                        ⭐ ${formatRating(movie.vote_average)}
                      </p>

                    </div>
                  </div>

                  <!-- ================================= -->
                  <!-- RÜCKSEITE -->
                  <!-- ================================= -->

                  <div
                    class="
                      movie-card-back
                      border
                      border-blue-400/20
                      shadow-xl
                    "
                  >
                    <div
                      class="movie-card-back-content"
                    >
                      <h3
                        class="movie-card-back-title"
                      >
                        ${movie.title}
                      </h3>

                      <p
                        class="movie-card-description"
                      >
                        ${movie.overview || "Keine Beschreibung vorhanden."}
                      </p>

                      <button
                        data-movie-id="${movie.id}"
                        class="
                          mt-auto
                          w-full
                          rounded-lg
                          bg-red-600
                          px-2
                          py-2
                          text-xs
                          font-semibold
                          text-white
                          transition
                          duration-300
                          hover:scale-[1.03]
                          hover:bg-red-500
                          hover:shadow-[0_0_18px_rgba(239,68,68,0.75)]
                          disabled:cursor-not-allowed
                          disabled:bg-green-700
                        "
                      >
                        ❤️ Zum Diary
                      </button>

                    </div>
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

/* ======================================== */
/* CARD CLICK */
/* ======================================== */

function setupMovieCards(app, movies) {
  const movieCards = app.querySelectorAll("[data-open-movie-id]");

  movieCards.forEach((card) => {
    let soundPlayed = false;

    card.addEventListener("mouseenter", () => {
      if (!soundPlayed) {
        playFlipSound();
        soundPlayed = true;
      }
    });

    card.addEventListener("mouseleave", () => {
      soundPlayed = false;
    });

    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-movie-id]")) {
        return;
      }

      const movieId = Number(card.dataset.openMovieId);

      const movie = movies.find((item) => item.id === movieId);

      if (!movie) {
        return;
      }

      showMovieDetails(movie);
    });
  });
}

/* ======================================== */
/* DIARY BUTTON */
/* ======================================== */

function setupDiaryButtons(app, movies) {
  const buttons = app.querySelectorAll("[data-movie-id]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const movieId = Number(button.dataset.movieId);

      const movie = movies.find((item) => item.id === movieId);

      if (!movie) {
        return;
      }

      const wasAdded = addMovieToStorage(movie);

      if (wasAdded) {
        button.textContent = "✅ Im Diary gespeichert";
      } else {
        button.textContent = "✅ Schon im Diary";
      }

      button.disabled = true;
    });
  });
}

/* ======================================== */
/* DETAILANSICHT */
/* ======================================== */

function showMovieDetails(movie) {
  const overlay = document.createElement("div");

  overlay.className = "movie-detail-overlay";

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
                flex
                items-center
                justify-center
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
          ${movie.overview || "Keine Beschreibung vorhanden."}
        </p>

        <div class="movie-detail-actions">

          <button
            class="movie-trailer-button"
            data-trailer-id="${movie.id}"
          >
            ▶ Trailer ansehen
          </button>

          <button
            class="movie-streaming-button"
            data-streaming-id="${movie.id}"
          >
            📺 Wo kann ich den Film sehen?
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

        <div
          class="movie-watch-container"
          data-watch-container
        ></div>

      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const closeButton = overlay.querySelector(".movie-detail-close");

  closeButton.addEventListener("click", () => {
    overlay.remove();
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      overlay.remove();
    }
  });

  const trailerButton = overlay.querySelector("[data-trailer-id]");

  trailerButton.addEventListener("click", async () => {
    await showTrailer(movie, trailerButton, overlay);
  });

  const streamingButton = overlay.querySelector("[data-streaming-id]");

  streamingButton.addEventListener("click", async () => {
    await showWatchProviders(movie, streamingButton, overlay);
  });

  const diaryButton = overlay.querySelector("[data-detail-diary-id]");

  diaryButton.addEventListener("click", () => {
    const wasAdded = addMovieToStorage(movie);

    if (wasAdded) {
      diaryButton.textContent = "✅ Im Diary gespeichert";
    } else {
      diaryButton.textContent = "✅ Schon im Diary";
    }

    diaryButton.disabled = true;
  });
}

/* ======================================== */
/* TRAILER */
/* ======================================== */

async function showTrailer(movie, trailerButton, overlay) {
  const container = overlay.querySelector("[data-trailer-container]");

  if (!container) {
    return;
  }

  trailerButton.disabled = true;

  trailerButton.textContent = "⏳ Trailer wird geladen...";

  const trailer = await getMovieTrailer(movie.id);

  if (!trailer) {
    trailerButton.textContent = "❌ Kein Trailer verfügbar";

    container.innerHTML = `
      <p class="movie-trailer-message">
        Für diesen Film wurde kein Trailer gefunden.
      </p>
    `;

    return;
  }

  trailerButton.textContent = "▶ Trailer läuft";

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

/* ======================================== */
/* STREAMING */
/* ======================================== */

async function showWatchProviders(movie, streamingButton, overlay) {
  const container = overlay.querySelector("[data-watch-container]");

  if (!container) {
    return;
  }

  streamingButton.disabled = true;

  streamingButton.textContent = "⏳ Anbieter werden geladen...";

  const providers = await getMovieWatchProviders(movie.id);

  if (!providers) {
    streamingButton.textContent = "❌ Keine Anbieter gefunden";

    container.innerHTML = `
      <div class="movie-watch-empty">
        Für Deutschland wurden aktuell keine
        Streaming-Anbieter gefunden.
      </div>
    `;

    return;
  }

  streamingButton.textContent = "📺 Anbieter geladen";

  const freeProviders = [...providers.free, ...providers.ads];

  container.innerHTML = `
    <div class="movie-watch-box">

      <h3 class="movie-watch-title">
        📺 Verfügbarkeit in Deutschland
      </h3>

      ${
        freeProviders.length
          ? createProviderSection("🟢 Kostenlos ansehen", freeProviders, "free")
          : ""
      }

      ${
        providers.flatrate.length
          ? createProviderSection(
              "🔵 Im Abo verfügbar",
              providers.flatrate,
              "stream",
            )
          : ""
      }

      ${
        providers.rent.length
          ? createProviderSection("🟡 Leihen", providers.rent, "rent")
          : ""
      }

      ${
        providers.buy.length
          ? createProviderSection("🟠 Kaufen", providers.buy, "buy")
          : ""
      }

      ${
        !freeProviders.length &&
        !providers.flatrate.length &&
        !providers.rent.length &&
        !providers.buy.length
          ? `
            <p class="movie-watch-empty">
              Für diesen Film sind aktuell
              keine Anbieter eingetragen.
            </p>
          `
          : ""
      }

      ${
        providers.link
          ? `
            <a
              href="${providers.link}"
              target="_blank"
              rel="noopener noreferrer"
              class="movie-watch-link"
            >
              🔗 Anbieter öffnen
            </a>
          `
          : ""
      }

      <p class="movie-watch-source">
        Streaming-Daten:
        JustWatch über TMDB
      </p>

    </div>
  `;
}

/* ======================================== */
/* PROVIDER */
/* ======================================== */

function createProviderSection(title, providers, type) {
  const uniqueProviders = removeDuplicateProviders(providers);

  return `
    <div class="movie-provider-section">

      <h4 class="movie-provider-title">
        ${title}
      </h4>

      <div class="movie-provider-list">

        ${uniqueProviders
          .map(
            (provider) => `
              <div
                class="
                  movie-provider
                  movie-provider-${type}
                "
              >
                ${
                  provider.logo_path
                    ? `
                      <img
                        src="${IMAGE_URL}${provider.logo_path}"
                        alt="${provider.provider_name}"
                      />
                    `
                    : ""
                }

                <span>
                  ${provider.provider_name}
                </span>

              </div>
            `,
          )
          .join("")}

      </div>
    </div>
  `;
}

function removeDuplicateProviders(providers) {
  const providerMap = new Map();

  providers.forEach((provider) => {
    if (!providerMap.has(provider.provider_id)) {
      providerMap.set(provider.provider_id, provider);
    }
  });

  return Array.from(providerMap.values());
}

/* ======================================== */
/* RATING */
/* ======================================== */

function formatRating(rating) {
  if (typeof rating !== "number" || Number.isNaN(rating)) {
    return "–";
  }

  return rating.toFixed(1);
}

/* ======================================== */
/* JOURNAL */
/* ======================================== */

export function renderJournal(movies) {
  setupMovieCardStyles();

  const app = document.querySelector("#app");

  if (movies.length === 0) {
    app.innerHTML = `
      <p
        class="
          py-20
          text-center
          text-xl
          text-white
        "
      >
        Noch keine Filme im Tagebuch gespeichert.
      </p>
    `;

    return;
  }

  app.innerHTML = `
    <main>

      <h2
        class="
          py-10
          text-center
          text-4xl
          font-black
          uppercase
          tracking-widest
          text-blue-400
        "
      >
        🎬 Mein Filmtagebuch
      </h2>

      <section
        class="
          mx-auto
          grid
          max-w-[1500px]
          grid-cols-1
          gap-6
          px-6
          pb-10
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
                  flex
                  h-full
                  flex-col
                  overflow-hidden
                  rounded-xl
                  border
                  border-white/10
                  bg-slate-900/90
                  shadow-xl
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_0_25px_rgba(59,130,246,0.45)]
                "
              >

                ${
                  movie.poster_path
                    ? `
                      <div
                        class="journal-poster-wrapper"
                      >
                        <img
                          class="journal-poster"
                          src="${IMAGE_URL}${movie.poster_path}"
                          alt="${movie.title}"
                          loading="lazy"
                        />
                      </div>
                    `
                    : `
                      <div
                        class="
                          flex
                          aspect-2/3
                          items-center
                          justify-center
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
                    px-3
                    pt-3
                    font-semibold
                    text-white
                  "
                >
                  ${movie.title}
                </h3>

                <p
                  class="
                    px-3
                    pt-1
                    text-sm
                    text-amber-400
                  "
                >
                  ⭐ ${formatRating(movie.vote_average)}
                </p>

                <div class="mt-auto p-3">

                  <button
                    data-remove-movie-id="${movie.id}"
                    class="
                      w-full
                      rounded-lg
                      bg-red-600
                      px-3
                      py-2
                      font-semibold
                      text-white
                      transition
                      duration-300
                      hover:scale-[1.02]
                      hover:bg-red-500
                      hover:shadow-[0_0_18px_rgba(239,68,68,0.6)]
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

  const removeButtons = app.querySelectorAll("[data-remove-movie-id]");

  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const movieId = Number(button.dataset.removeMovieId);

      removeMovieFromStorage(movieId);

      const updatedMovies = getMoviesFromStorage();

      renderJournal(updatedMovies);
    });
  });
}
