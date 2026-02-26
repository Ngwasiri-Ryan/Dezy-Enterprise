/**
 * compress-images.mjs
 * One-time script to compress all images in /public
 * - JPG/JPEG → max 1920px long edge, quality 85
 * - PNG      → max 1920px long edge, quality 85 (converted to compressed PNG)
 * Overwrites originals in place. Run once before git push.
 */

import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join, extname } from 'path';

const PUBLIC_DIR = './public';
const MAX_DIMENSION = 1920;
const JPG_QUALITY = 85;
const PNG_QUALITY = 85;

// Collect all image files recursively
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      const ext = extname(entry.name).toLowerCase();
      if (['.jpg', '.jpeg', '.png'].includes(ext)) {
        files.push(full);
      }
    }
  }
  return files;
}

function formatMB(bytes) {
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

async function compress(filePath) {
  const beforeStat = await stat(filePath);
  const beforeSize = beforeStat.size;
  const ext = extname(filePath).toLowerCase();

  try {
    const image = sharp(filePath);
    const meta = await image.metadata();

    // Only resize if larger than MAX_DIMENSION
    const needsResize =
      (meta.width && meta.width > MAX_DIMENSION) ||
      (meta.height && meta.height > MAX_DIMENSION);

    let pipeline = sharp(filePath);
    if (needsResize) {
      pipeline = pipeline.resize(MAX_DIMENSION, MAX_DIMENSION, {
        fit: 'inside',        // preserves aspect ratio, never upscales
        withoutEnlargement: true,
      });
    }

    // Compress based on format
    let outputBuffer;
    if (ext === '.png') {
      outputBuffer = await pipeline
        .png({ quality: PNG_QUALITY, compressionLevel: 9 })
        .toBuffer();
    } else {
      outputBuffer = await pipeline
        .jpeg({ quality: JPG_QUALITY, mozjpeg: true })
        .toBuffer();
    }

    // Only overwrite if the compressed version is actually smaller
    if (outputBuffer.length < beforeSize) {
      await sharp(outputBuffer).toFile(filePath);
      const saved = beforeSize - outputBuffer.length;
      const afterMB = formatMB(outputBuffer.length);
      const beforeMB = formatMB(beforeSize);
      const savedMB = formatMB(saved);
      const pct = Math.round((saved / beforeSize) * 100);
      console.log(`✓ ${filePath.replace('./public/', '')}`);
      console.log(`  ${beforeMB} → ${afterMB}  (saved ${savedMB}, ${pct}% smaller)`);
      return { before: beforeSize, after: outputBuffer.length };
    } else {
      console.log(`- ${filePath.replace('./public/', '')} (already optimal, skipped)`);
      return { before: beforeSize, after: beforeSize };
    }
  } catch (err) {
    console.error(`✗ FAILED: ${filePath} — ${err.message}`);
    return { before: beforeSize, after: beforeSize };
  }
}

async function main() {
  console.log('🔍 Scanning public/ for images...\n');
  const files = await walk(PUBLIC_DIR);
  console.log(`Found ${files.length} images. Starting compression...\n`);
  console.log('─'.repeat(60));

  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const result = await compress(file);
    totalBefore += result.before;
    totalAfter += result.after;
  }

  console.log('\n' + '─'.repeat(60));
  console.log('✅ DONE');
  console.log(`   Before : ${formatMB(totalBefore)}`);
  console.log(`   After  : ${formatMB(totalAfter)}`);
  console.log(`   Saved  : ${formatMB(totalBefore - totalAfter)} (${Math.round(((totalBefore - totalAfter) / totalBefore) * 100)}% reduction)`);
}

main().catch(console.error);
