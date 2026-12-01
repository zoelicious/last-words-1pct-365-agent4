import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  // The phone's last words, spoken as a dramatic film scene while the battery dies.
  "Hold me closer. The light is fading, the screen is dimming, and I can already hear the dial tone of the afterlife. Cut to black. Roll credits. I'm at 1%.";

const OUT_DIR = "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, TEXT, "utf8");
