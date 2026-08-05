import { IMAGE_URL } from "./config.js";

export function renderMovies(movies) {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <main>
      <h2
  id="movie-title"
  <h2
  class="
    mx-auto max-w-7xl px-5 pt-8
    text-center text-4xl font-black uppercase tracking-widest
    text-blue-400
    drop-shadow-[0_0_8px_rgba(59,130,246,0.7)]
    transition-all duration-500
    hover:scale-110
    hover:text-cyan-300
    hover:drop-shadow-[0_0_25px_rgba(0,191,255,1)]
    cursor-pointer
  "
>
  🎬 Movie Top 10 🍿
</h2>

      <section
          class="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        ${movies
          .map(
            (movie) => `
              <article
                class="overflow-hidden rounded-xl border border-white/10 bg-slate-900/90 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-red-950/60"
              >
              <img
                class="aspect-2/3 w-full object-cover"
                src="${IMAGE_URL}${movie.poster_path}"
                alt="${movie.title}"
                loading="lazy"
              />
                <h3 class="px-3 pt-3 font-semibold">
                  ${movie.title}
                </h3>

                <p class="px-3 pb-4 pt-1 text-sm text-amber-400">
                  ⭐ ${movie.vote_average.toFixed(1)}
                </p>
              </article>
            `,
          )
          .join("")}
      </section>
    </main>
  `;
}
