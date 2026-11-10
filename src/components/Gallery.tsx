import { useEffect, useState } from 'react';

// Drop .jpg/.jpeg/.png/.webp files into src/assets/analog/ and they show up here.
const photos = Object.entries(
  import.meta.glob('../assets/analog/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({ src, name: path.split('/').pop()!.replace(/\.[^.]+$/, '') }));

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i! + 1) % photos.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i! - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (photos.length === 0) {
    return <p className="text-neutral-500">No photos yet — add some to src/assets/analog/.</p>;
  }

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            onClick={() => setOpen(i)}
            className="mb-4 block w-full break-inside-avoid overflow-hidden"
          >
            <img
              src={photo.src}
              alt={photo.name}
              loading="lazy"
              className="w-full transition-opacity hover:opacity-80"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <img
            src={photos[open].src}
            alt={photos[open].name}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </>
  );
}

export default Gallery;
