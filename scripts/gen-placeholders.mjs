/**
 * Generates neutral placeholder SVGs so the build has real image files.
 * Replace these with real art later; delete this script once you do.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function svg({ w, h, label, seed }) {
  const hue = (seed * 47) % 360;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${hue} 30% 16%)"/>
      <stop offset="1" stop-color="hsl(${(hue + 40) % 360} 28% 10%)"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <circle cx="${w * 0.8}" cy="${h * 0.2}" r="${h * 0.28}" fill="hsl(${hue} 40% 22%)" opacity="0.5"/>
  <text x="50%" y="50%" fill="hsl(${hue} 20% 70%)" font-family="monospace" font-size="${Math.round(h / 16)}" text-anchor="middle" dominant-baseline="middle">${label}</text>
</svg>`;
}

const files = [
  ["public/images/profile/avatar.svg", 480, 480, "Marcus Bennett"],
  ["public/images/profile/gallery-1.svg", 720, 540, "System design"],
  ["public/images/profile/gallery-2.svg", 720, 540, "Build session"],
  ["public/images/profile/gallery-3.svg", 720, 540, "mono"],
  ["public/images/projects/atlas-analytics.svg", 640, 400, "Atlas Analytics"],
  ["public/images/projects/relay-api-gateway.svg", 640, 400, "Relay API Gateway"],
  ["public/images/projects/scholar-assistant.svg", 640, 400, "Scholar Assistant"],
  ["public/images/projects/ledger-billing.svg", 640, 400, "Ledger Billing"],
  ["public/images/projects/mono-labs.svg", 640, 400, "mono Labs"],
  ["public/og.svg", 1200, 630, "Marcus Bennett — Software Engineer"],
];

for (const [rel, w, h, label] of files) {
  const path = join(root, rel);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, svg({ w, h, label, seed: label.length }));
  console.log("wrote", rel);
}
