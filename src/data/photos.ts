import type { ImageMetadata } from 'astro';

// Every image in src/assets/photos, sorted by file name.
// Prefix files with numbers (01-, 02-, ...) to control the order.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export const photos: Photo[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => {
    // "02-kitchen-white-oak-island.jpg" -> "Kitchen white oak island"
    const name = path
      .split('/')
      .pop()!
      .replace(/\.[^.]+$/, '')
      .replace(/^\d+[-_]/, '')
      .replace(/[-_]+/g, ' ');
    return { src: mod.default, alt: name.charAt(0).toUpperCase() + name.slice(1) };
  });
