import { useEffect, useState } from 'react';

// Photos live on the web server, not in this repo.
// The folder must contain a photos.json listing the files, e.g. ["roll1-01.jpg", "roll1-02.jpg"].
const PHOTOS_URL = (import.meta.env.VITE_PHOTOS_URL ?? '/photos/analog').replace(/\/$/, '');

type Photo = { src: string; name: string };

// How many photo columns fit on the screen: 1 on phones, 2 from 640px wide, 3 from 1024px wide
// (the same widths as Tailwind's `sm` and `lg`). Updates when the window is resized.
function useColumnCount() {
  const count = () => (window.matchMedia('(min-width: 1024px)').matches ? 3 : window.matchMedia('(min-width: 640px)').matches ? 2 : 1);
  const [columns, setColumns] = useState(count);
  useEffect(() => {
    const onResize = () => setColumns(count());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return columns;
}

function Gallery() {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const columnCount = useColumnCount();

  useEffect(() => {
    fetch(`${PHOTOS_URL}/photos.json`)
      .then((r) => {
        if (!r.ok) throw new Error(r.statusText);
        return r.json() as Promise<string[]>;
      })
      .then((files) =>
        setPhotos(
          files.map((file) => ({
            src: `${PHOTOS_URL}/${encodeURIComponent(file)}`,
            name: file.replace(/\.[^.]+$/, ''),
          }))
        )
      )
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    if (open === null || !photos) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i! + 1) % photos.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i! - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, photos]);

  if (error) {
    return <p className="text-neutral-500">Couldn't load photos.</p>;
  }
  if (photos === null) {
    return <p className="text-neutral-500">Loading…</p>;
  }
  if (photos.length === 0) {
    return <p className="text-neutral-500">No photos yet.</p>;
  }

  return (
    <>
      {/* Photos are dealt into the columns in turn, like cards: 1st photo left, 2nd middle, 3rd right,
          4th left again. So the order reads left to right, row by row, while each photo keeps its own height. */}
      <div className="flex gap-4">
        {Array.from({ length: columnCount }, (_, column) => (
          <div key={column} className="flex min-w-0 flex-1 flex-col gap-4">
            {photos.map((photo, i) =>
              i % columnCount === column ? (
                <button key={photo.src} onClick={() => setOpen(i)} className="block w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.name}
                    loading="lazy"
                    className="w-full transition-opacity hover:opacity-80"
                  />
                </button>
              ) : null
            )}
          </div>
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
            onClick={(e) => {
              // Don't let this click reach the overlay behind it (which would close the lightbox).
              e.stopPropagation();
              // Work out whether the click was on the left or right half of the picture.
              const rect = e.currentTarget.getBoundingClientRect();
              const clickedLeft = e.clientX - rect.left < rect.width / 2;
              if (clickedLeft) {
                setOpen((i) => (i! - 1 + photos.length) % photos.length);
              } else {
                setOpen((i) => (i! + 1) % photos.length);
              }
            }}
            className="max-h-full max-w-full object-contain cursor-pointer"
          />
        </div>
      )}
    </>
  );
}

export default Gallery;
