// Midnight Harbor Freight — night seaplane freight entry (Node 22, stdlib only).
//
// The game is one self-contained page at game/index.html (identical copy at
// the repo root as index.html): 3 seaplanes, 6 contracts, checkpoint rings
// plus cargo drops onto ship decks over a neon harbor, combo multiplier,
// reputation meter, wind gusts, hull/fuel, medals and a career log.
// No network, no external assets, keyboard and mouse.
//
// Running this program hands the entry in: it copies game/ and
// screenshots/ from beside this file into MAKEFUN_OUTPUT_DIR (the grader's
// /output) and writes dossier.json there with the vendored make.fun
// library, so it behaves identically from any working directory,
// including /.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts   # hand in / self-check
//   SERVE=1 node main.ts                  # play locally on 127.0.0.1:8142

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here: string = fileURLToPath(new URL(".", import.meta.url));
const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps, mirrored so a local run refuses exactly what the
// grader would refuse (screenshot count/bytes, game tree size, paths).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn(): void {
  for (const required of ["game/index.html", "index.html", "screenshots"]) {
    if (!existsSync(join(here, required))) {
      throw new Error(`missing ${required} beside main.ts`);
    }
  }
  // The root page and the handed-in page are one and the same game.
  if (!readFileSync(join(here, "index.html")).equals(
        readFileSync(join(here, "game", "index.html")))) {
    throw new Error("index.html and game/index.html differ; keep them identical");
  }
  const shots = readdirSync(join(here, "screenshots"))
    .filter((name) => /\.(png|jpe?g)$/i.test(name))
    .sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`need 3 or 4 screenshots, found ${shots.length}`);
  }
  for (const name of shots) {
    const bytes = statSync(join(here, "screenshots", name)).size;
    if (bytes > 262144) throw new Error(`screenshots/${name} is ${bytes} bytes (max 262144)`);
  }
  mkdirSync(out, { recursive: true });
  cpSync(join(here, "game"), join(out, "game"), { recursive: true });
  mkdirSync(join(out, "screenshots"), { recursive: true });
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log(
    `Midnight Harbor Freight: handed in game/ + ${shots.length} screenshots ` +
    `(${shots.join(", ")}) + dossier.json -> ${out}`,
  );
}

if (process.env.SERVE === "1") {
  // Optional local play server; never started by the grader.
  const { createServer } = await import("node:http");
  const { readFile } = await import("node:fs/promises");
  const port = Number(process.env.PORT ?? 8142);
  createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (url.pathname !== "/" && url.pathname !== "/index.html") {
        res.writeHead(404, { "content-type": "text/plain" }).end("Not found");
        return;
      }
      const body = await readFile(join(here, "game", "index.html"));
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(body);
    } catch {
      res.writeHead(500, { "content-type": "text/plain" }).end("Server error");
    }
  }).listen(port, "127.0.0.1", () => {
    console.log(`Midnight Harbor Freight at http://127.0.0.1:${port}/`);
  });
} else {
  handIn();
}
