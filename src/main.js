import "./styles/main.css";

import {
  getPopularMovies,
  searchMovies,
} from "./modules/api.js";

import { renderMovies } from "./modules/ui.js";

const MAX_BATCHES = 10;

let currentBatch = 0;
let searchActive = false;

async function loadMovies(batch = 0) {
  const app = document.querySelector("#app");

  try {
    searchActive = false;

    app.innerHTML = `
      <div
        class="
          flex min-h-[400px]
          items-center justify-center
          text-center
        "
      >
        <div>
          <div class="mb-5 text-6xl">
            🎬
          </div>

          <p class="text-2xl font-bold text-white">
            Filme werden geladen...
          </p>

          <p class="mt-2 text-slate-300">
            Filme ${batch * 100 + 1}
            bis ${(batch + 1) * 100}
          </p>
        </div>
      </div>
    `;

    const movies = await getPopularMovies(batch);

    currentBatch = batch;

    renderMovies(movies);

    updateMovieNavigation();
    updateSearchNavigation();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  } catch (error) {
    console.error(error);

    app.innerHTML = `
      <div class="py-20 text-center">
        <p class="text-2xl font-bold text-red-400">
          Filme konnten nicht geladen werden.
        </p>
      </div>
    `;
  }
}

async function performSearch() {
  const input =
    document.querySelector("#movie-search");

  const app =
    document.querySelector("#app");

  if (!input || !app) {
    return;
  }

  const searchTerm = input.value.trim();

  if (!searchTerm) {
    return;
  }

  try {
    searchActive = true;

    app.innerHTML = `
      <div class="py-20 text-center">
        <div class="mb-4 text-6xl">
          🔍
        </div>

        <p class="text-2xl font-bold text-white">
          Suche nach „${searchTerm}“...
        </p>
      </div>
    `;

    const movies =
      await searchMovies(searchTerm);

    if (movies.length === 0) {
      app.innerHTML = `
        <div class="py-20 text-center">
          <div class="mb-4 text-6xl">
            🎬
          </div>

          <p class="text-2xl font-bold text-white">
            Kein Film gefunden
          </p>

          <p class="mt-3 text-slate-300">
            Für „${searchTerm}“ wurden keine Treffer gefunden.
          </p>
        </div>
      `;

      updateSearchNavigation();

      return;
    }

    renderMovies(movies);

    updateSearchNavigation();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  } catch (error) {
    console.error(error);

    app.innerHTML = `
      <div class="py-20 text-center">
        <p class="text-2xl font-bold text-red-400">
          Die Filmsuche ist fehlgeschlagen.
        </p>
      </div>
    `;
  }
}

function updateMovieNavigation() {
  const previousButton =
    document.querySelector("#previous-100");

  const nextButton =
    document.querySelector("#next-100");

  const counter =
    document.querySelector("#movie-range");

  const start =
    currentBatch * 100 + 1;

  const end =
    (currentBatch + 1) * 100;

  if (counter) {
    counter.textContent =
      `${start} – ${end}`;
  }

  if (previousButton) {
    previousButton.disabled =
      currentBatch === 0;
  }

  if (nextButton) {
    nextButton.disabled =
      currentBatch >= MAX_BATCHES - 1;

    if (
      currentBatch >=
      MAX_BATCHES - 1
    ) {
      nextButton.textContent =
        "🎬 1000 Filme erreicht";
    } else {
      nextButton.textContent =
        "Nächste 100 Filme ➜";
    }
  }
}

function updateSearchNavigation() {
  const resetButton =
    document.querySelector("#reset-search");

  const previousButton =
    document.querySelector("#previous-100");

  const nextButton =
    document.querySelector("#next-100");

  const counter =
    document.querySelector("#movie-range");

  if (!resetButton) {
    return;
  }

  if (searchActive) {
    resetButton.classList.remove("hidden");

    if (previousButton) {
      previousButton.disabled = true;
    }

    if (nextButton) {
      nextButton.disabled = true;
    }

    if (counter) {
      counter.textContent = "Suche";
    }
  } else {
    resetButton.classList.add("hidden");

    updateMovieNavigation();
  }
}

function setupMovieNavigation() {
  const previousButton =
    document.querySelector("#previous-100");

  const nextButton =
    document.querySelector("#next-100");

  previousButton?.addEventListener(
    "click",
    () => {
      if (
        searchActive ||
        currentBatch <= 0
      ) {
        return;
      }

      loadMovies(currentBatch - 1);
    },
  );

  nextButton?.addEventListener(
    "click",
    () => {
      if (
        searchActive ||
        currentBatch >=
          MAX_BATCHES - 1
      ) {
        return;
      }

      loadMovies(currentBatch + 1);
    },
  );
}

function setupMovieSearch() {
  const input =
    document.querySelector("#movie-search");

  const searchButton =
    document.querySelector("#search-button");

  const resetButton =
    document.querySelector("#reset-search");

  searchButton?.addEventListener(
    "click",
    () => {
      performSearch();
    },
  );

  input?.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Enter") {
        performSearch();
      }
    },
  );

  resetButton?.addEventListener(
    "click",
    () => {
      if (input) {
        input.value = "";
      }

      loadMovies(currentBatch);
    },
  );
}

function setupCinemaIntro() {
  const intro =
    document.querySelector("#cinema-intro");

  const startButton =
    document.querySelector("#cinema-start");

  const video =
    document.querySelector("#cinema-video");

  if (!intro) {
    return;
  }

  const introAlreadyPlayed =
    sessionStorage.getItem(
      "cinemaIntroPlayed",
    );

  if (
    introAlreadyPlayed === "true"
  ) {
    intro.remove();

    return;
  }

  if (!startButton || !video) {
    intro.remove();

    return;
  }

  startButton.addEventListener(
    "click",
    async () => {
      startButton.disabled = true;

      sessionStorage.setItem(
        "cinemaIntroPlayed",
        "true",
      );

      video.currentTime = 0;
      video.volume = 0.8;

      try {
        await video.play();
      } catch (error) {
        console.error(
          "Video konnte nicht gestartet werden:",
          error,
        );
      }

      startButton.classList.add(
        "cinema-start-hide",
      );

      setTimeout(() => {
        intro.classList.add(
          "curtain-open",
        );
      }, 700);

      setTimeout(() => {
        intro.classList.add(
          "video-visible",
        );
      }, 1400);
    },
  );

  video.addEventListener(
    "ended",
    () => {
      intro.classList.add(
        "cinema-intro-fade",
      );

      setTimeout(() => {
        intro.remove();
      }, 1000);
    },
  );
}

setupCinemaIntro();
setupMovieNavigation();
setupMovieSearch();

loadMovies(0);