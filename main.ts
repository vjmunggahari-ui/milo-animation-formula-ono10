import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MILO RAIN-LANTERN FORMULA — paste per scene: [CAT] Milo, small orange tabby, 38cm at shoulder, ginger fur #E8821E, cream belly #F5D9A8, amber eyes #D97B29, round pupils, pink nose, white chest patch, dark tail tip. Same sheet every shot, no drift. [SHOTS] S1 wide rainy street, Milo alone, low 35mm; S2 close-up, lantern found glowing in a puddle; S3 tracking shot, Milo carries lantern, wet cobbles reflect; S4 crane up, lantern glow warms the whole street. [SOUND] Rain loop -18dB steady, lantern hum 220Hz sine -24dB, sparse minor piano, no voiceover, one soft meow S2 only. [LOOK] 35mm, f/2.8, teal shadows #1E3A4A, warm lantern light #FFB347, 24fps, film grain 8%. [TOOLS] Storyboard in Krita; video Gen-4, motion 5, seed 42 locked; upscale 2x; grade in DaVinci, shadows +0.2, warm highlights. [RULE] Copy CAT+SOUND+LOOK verbatim into every prompt; change only the SHOT action; match frame 1 to last frame before the next scene.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
