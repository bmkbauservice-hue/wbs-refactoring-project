import "./styles/main.css";

import { getPopularMovies } from "./modules/api.js";
import { renderMovies } from "./modules/ui.js";


async function init() {
  const movies = (await getPopularMovies()).slice(0, 10);

  renderMovies(movies);
}

init();