import { IMAGE_URL } from "./config.js";
import { addMovieToStorage } from "./storage.js"; //Speichert die Filme im Local Storage

export function renderMovies(movies) {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <main>
      <h2
        id="movie-title"
        class="
          mx-auto max-w-7xl cursor-pointer px-5 pt-20
          text-center text-8xl font-black uppercase tracking-widest
          text-blue-800
          drop-shadow-[0_0_8px_rgba(59,130,246,0.7)]
          transition-all duration-500
          hover:scale-180
          hover:text-red-600
          hover:drop-shadow-[0_0_25px_rgba(0,191,255,1)]
        "
      >
        🎬 Movie Top 10 🍿
      </h2>

      <section
        class="
          mx-auto grid max-w-375 grid-cols-1 gap-6
          px-5 py-55
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5
        "
      >
        ${movies
          .map(
            (movie) => `
              <article class="movie-card min-h-155">
            <div class="movie-card-inner">

              <!-- Vorderseite -->
              <div
                class="
                  movie-card-front absolute inset-0
                  flex flex-col overflow-hidden rounded-xl
                  border border-white/10
                  bg-slate-900/90
                  shadow-xl
                "
    >
      <img
        class="aspect-2/3 w-full object-cover"
        src="${IMAGE_URL}${movie.poster_path}"
        alt="${movie.title}"
        loading="lazy"
      />

      <h3 class="min-h-12 px-3 pt-3 font-semibold">
        ${movie.title}
      </h3>

      <p class="mt-auto px-3 pb-4 pt-1 text-sm text-amber-400">
        ⭐ ${movie.vote_average.toFixed(1)}
      </p>
    </div>

    <!-- Rückseite -->
    <div
      class="
        movie-card-back absolute inset-0
        flex flex-col rounded-xl
        border border-white/10
        bg-slate-900
        p-5
      "
    >
      <h3 class="mb-4 text-xl font-bold">
        ${movie.title}
      </h3>

      <p class="overflow-hidden text-sm leading-relaxed text-slate-300">
        ${movie.overview || "Keine Beschreibung vorhanden."}
      </p>

      <div class="mt-auto pt-5">
        <p class="mb-3 text-amber-400">
          ⭐ ${movie.vote_average.toFixed(1)}
        </p>

        <button
          data-movie-id="${movie.id}"
          class="
            w-full rounded-lg
            bg-red-600 px-3 py-2
            font-semibold text-white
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

  </div>
</article>
            `,
          )
          .join("")}
      </section>
    </main>
  `;

  const buttons = app.querySelectorAll("[data-movie-id]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const movieId = Number(button.dataset.movieId);

      const movie = movies.find((movie) => movie.id === movieId);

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

export function renderJournal(movies) {
  const app = document.querySelector("#app");

  if (movies.length === 0) {
    app.innerHTML = `
      <p class="py-10 text-center text-xl">
        Noch keine Filme im Tagebuch gespeichert.
      </p>
    `;

    return;
  }

  app.innerHTML = `
    <section
      class="
        mx-auto grid max-w-[1500px] grid-cols-1 gap-6
        px-6 py-10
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
                overflow-hidden rounded-xl
                border border-white/10
                bg-slate-900/90
              "
            >
              <img
                class="aspect-2/3 w-full object-cover"
                src="${IMAGE_URL}${movie.poster_path}"
                alt="${movie.title}"
              />

              <h3 class="px-3 pt-3 font-semibold">
                ${movie.title}
              </h3>

              <p class="px-3 pb-4 pt-1 text-amber-400">
                ⭐ ${movie.vote_average.toFixed(1)}
              </p>
            </article>
          `,
        )
        .join("")}
    </section>
  `;
}
