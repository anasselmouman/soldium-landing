import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, "..", "public", "assets");

const jobs = [
  { input: "robot-hero.png", output: "robot-hero.webp", width: 1600, quality: 80 },
  { input: "logo-3d.png", output: "logo-3d.webp", width: 512, quality: 82 },
  { input: "logo.png", output: "logo.webp", width: 128, quality: 85 },
];

async function optimize({ input, output, width, quality }) {
  const inputPath = path.join(assetsDir, input);
  const outputPath = path.join(assetsDir, output);

  await sharp(inputPath)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(outputPath);

  const [srcStat, outStat] = await Promise.all([
    fs.stat(inputPath),
    fs.stat(outputPath),
  ]);

  console.log(
    `${output}: ${(outStat.size / 1024).toFixed(1)} KB (from ${(srcStat.size / 1024).toFixed(1)} KB)`,
  );
}

for (const job of jobs) {
  await optimize(job);
}

console.log("Done.");
