import "./styles/main.css";

import { getMoviesFromStorage } from "./modules/storage.js";
import { renderJournal } from "./modules/ui.js";

const movies = getMoviesFromStorage();

renderJournal(movies);
