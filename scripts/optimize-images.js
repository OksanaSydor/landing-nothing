import sharp from 'sharp';
import { readdir, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const sourceDir = path.join(projectRoot, 'src/assets/images/original');

const outputDir = path.join(projectRoot, 'public/assets/images/nothing');

// Ширини адаптивних зображень
const targetWidths = [320, 400, 640, 744, 800, 1260, 1488, 2520];

async function optimizeImages() {
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });

  const files = (await readdir(sourceDir)).filter((file) => /\.(png|jpe?g)$/i.test(file));

  if (files.length === 0) {
    throw new Error('У папці original немає зображень.');
  }

  let generatedCount = 0;

  for (const file of files) {
    const inputPath = path.join(sourceDir, file);
    const name = path.parse(file).name;

    const metadata = await sharp(inputPath).metadata();

    const stats = await sharp(inputPath).stats();

    const hasTransparency = metadata.hasAlpha && stats.channels.at(-1).min < 255;

    const fallbackFormat = hasTransparency ? 'png' : 'jpg';

    if (!metadata.width) {
      throw new Error(`Не вдалося прочитати розмір: ${file}`);
    }

    // Не збільшуємо зображення вище оригінальної ширини
    const widths = [
      ...new Set([...targetWidths.filter((width) => width <= metadata.width), metadata.width]),
    ].sort((a, b) => a - b);

    // PNG fallback потрібен для зображень із прозорістю

    for (const width of widths) {
      const createImage = () =>
        sharp(inputPath).resize({
          width,
          withoutEnlargement: true,
        });

      const prefix = path.join(outputDir, `${name}-${width}`);

      await createImage().avif({ quality: 50, effort: 6 }).toFile(`${prefix}.avif`);

      await createImage().webp({ quality: 80, effort: 5 }).toFile(`${prefix}.webp`);

      if (hasTransparency) {
        await createImage().png({ compressionLevel: 9 }).toFile(`${prefix}.png`);
      } else {
        await createImage().jpeg({ quality: 85, mozjpeg: true }).toFile(`${prefix}.jpg`);
      }

      generatedCount += 3;
    }

    console.log(`✓ ${file}: ${widths.join(', ')} px | fallback: ${fallbackFormat}`);
  }

  console.log(`\nГотово! Створено ${generatedCount} файлів.`);
  console.log(`Результат: ${outputDir}`);
}

optimizeImages().catch((error) => {
  console.error('Помилка оптимізації:', error);
  process.exitCode = 1;
});
