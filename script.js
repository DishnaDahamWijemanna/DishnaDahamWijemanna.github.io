// Each view has three board rows (up to 9 letters each) and the projects to link.
// When you add a project to index.html, add it here too.
const views = {
  name: { rows: ["DISHNA", "DAHAM", "WIJEMANNA"] },
  web: { rows: ["WEB", "3", "PROJECTS"], links: [["DailyMart POS", "dailymart"], ["ClimAct", "climact"], ["Wijemanna Tours", "tours"]] },
  java: { rows: ["JAVA", "4", "PROJECTS"], links: [["iHungry Burger Shop", "burger"], ["iCD Chat App", "chat"], ["iFriend Contact Organizer", "contacts"], ["Products API", "api"]] },
  python: { rows: ["PYTHON", "1", "PROJECT"], links: [["Airline departures", "airline"]] }
};
const COLUMNS = 9;
const board = document.getElementById("board");
const caption = document.getElementById("caption");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let timers = [];

const lettersFor = view => view.rows.flatMap(row => [...row.padEnd(COLUMNS)]);

function setTile(tile, letter) {
  tile.textContent = letter.trim();
  tile.classList.toggle("on", letter !== " ");
}

const tiles = lettersFor(views.name).map(letter => {
  const tile = document.createElement("span");
  tile.className = "tile";
  setTile(tile, letter);
  board.append(tile);
  return tile;
});

function show(key) {
  timers.forEach(clearTimeout);
  timers = [];
  lettersFor(views[key]).forEach((letter, i) => {
    const tile = tiles[i];
    tile.classList.remove("turn");
    if (tile.textContent === letter.trim()) return;
    if (still.matches) return setTile(tile, letter);
    timers.push(setTimeout(() => {
      tile.classList.add("turn");
      timers.push(setTimeout(() => setTile(tile, letter), 180)); // swap while edge-on
    }, (i % COLUMNS) * 35));
  });

  const links = views[key].links;
  caption.textContent = "";
  (links || []).forEach(([label, id], i) => {
    if (i) caption.append(", ");
    const a = document.createElement("a");
    a.href = "#" + id;
    a.textContent = label;
    caption.append(a);
  });
  document.querySelectorAll("[data-show]").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.show === key)));
}

document.querySelectorAll("[data-show]").forEach(b =>
  // Pressing the selected language again brings the name back
  b.addEventListener("click", () =>
    show(b.getAttribute("aria-pressed") === "true" ? "name" : b.dataset.show)));

// Mark the menu link for the section being read
const menu = [...document.querySelectorAll('.nav a[href^="#"]')]
  .map(link => [link, document.querySelector(link.getAttribute("href"))]);
function markCurrent() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const reached = menu.filter(([, section]) => section.getBoundingClientRect().top < innerHeight * 0.4);
  const current = atEnd ? menu.at(-1) : reached.at(-1);
  menu.forEach(entry => entry === current
    ? entry[0].setAttribute("aria-current", "true")
    : entry[0].removeAttribute("aria-current"));
}
addEventListener("scroll", markCurrent, { passive: true });
addEventListener("resize", markCurrent);
markCurrent();
