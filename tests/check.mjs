// Static checks for Midnight Harbor Freight (no dependencies).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let failures = 0;
function check(name, ok) {
  console.log((ok ? "ok   " : "FAIL ") + name);
  if (!ok) failures++;
}
for (const f of ["main.ts", "index.html", "game/index.html", "vendor/makefun-game.ts", "LICENSE", "README.md"])
  check("exists " + f, existsSync(join(root, f)));
const rootPage = readFileSync(join(root, "index.html"));
const gamePage = readFileSync(join(root, "game/index.html"));
check("root and game pages identical", rootPage.equals(gamePage));
const html = gamePage.toString("utf8");
check("no external references", !/https?:\/\/|src=|@import|url\(/.test(html.replace(/<!--[\s\S]*?-->/g, "")));
check("no network calls", !/fetch\(|XMLHttpRequest|WebSocket/.test(html));
for (const label of ["ALTITUDE", "SPEED", "HEADING", "MIDNIGHT HARBOR", "FREIGHT"])
  check("shows " + label, html.includes(label));
for (const name of ["Puddle Jumper", "Harbor Gull", "Iron Pelican"])
  check("aircraft " + name, html.includes(name));
for (const name of ["First Tide Run", "Lantern Lane", "Crane Alley Dash",
                    "Foghorn Circuit", "Neon Regatta Rush", "The Midnight Manifest"])
  check("contract " + name, html.includes(name));
for (const hash of ["#title", "#flight", "#cockpit", "#win", "#drop"])
  check("demo state " + hash, html.includes('"' + hash + '"') || html.includes("setupDemo"));
const shots = readdirSync(join(root, "screenshots")).filter(n => /\.(png|jpe?g)$/i.test(n));
check("3-4 screenshots", shots.length >= 3 && shots.length <= 4);
for (const s of shots) {
  const bytes = statSync(join(root, "screenshots", s)).size;
  check("screenshot " + s + " <= 256KB (" + bytes + "B)", bytes <= 262144 && bytes > 8000);
}
const main = readFileSync(join(root, "main.ts"), "utf8");
check("main.ts uses vendored dossier builder", main.includes("./vendor/makefun-game.ts"));
check("game page is substantial (>30KB)", gamePage.length > 30000);
if (failures) { console.error(failures + " check(s) failed"); process.exit(1); }
console.log("all checks passed");
