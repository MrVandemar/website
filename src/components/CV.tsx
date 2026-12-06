import { Download } from 'lucide-react';
import { experience, education, skills, summary, type CVEntry } from '../data/cv';

// Opens the browser's print window, where "Save as PDF" turns this page into a PDF.
// The tab title becomes the suggested file name, so it is changed while the print window is open.
function savePdf() {
  const oldTitle = document.title;
  document.title = 'CV_Terkovic';
  window.addEventListener('afterprint', () => (document.title = oldTitle), { once: true });
  window.print();
}

// Turns text like 'operate [the machine](https://example.com)' into text with a clickable link.
function withLinks(text: string) {
  // split() with a capture group returns: text, link text, url, text, link text, url, ..., text
  const parts = text.split(/\[([^\]]+)\]\(([^)\s]+)\)/g);
  return parts.map((part, i) => {
    if (i % 3 === 1) {
      return (
        <a key={i} href={parts[i + 1]} target="_blank" rel="noreferrer" className="underline hover:text-neutral-900">
          {part}
        </a>
      );
    }
    return i % 3 === 0 ? part : null; // i % 3 === 2 is the url, already used above
  });
}

// One group of entries (e.g. Experience). The date (and logo, if there is one) sits in a narrow
// left column on wider screens and above the title on phones.
function Timeline({ heading, entries }: { heading: string; entries: CVEntry[] }) {
  if (entries.length === 0) return null;

  return (
    <div>
      <h3 className="mb-4 break-after-avoid font-medium">{heading}</h3>
      <ul className="space-y-8 border-l border-neutral-200 pl-6">
        {entries.map((entry) => (
          <li key={entry.title + entry.place} className="break-inside-avoid sm:grid sm:grid-cols-[9rem_1fr] sm:gap-6">
            <div>
              <p className="text-sm text-neutral-500">{entry.period}</p>
              {entry.logo && (
                // Never stretched: it fits inside an 8rem by 3.5rem box (the date column is 9rem wide).
                <img src={entry.logo} alt={entry.place} className="mt-2 max-h-14 max-w-32 object-contain" />
              )}
            </div>
            <div>
              <p className="text-lg font-bold">{entry.title}</p>
              <p className="whitespace-pre-line font-semibold text-neutral-800">{entry.place}</p>
              {entry.points && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-600">
                  {entry.points.map((point) => (
                    <li key={point}>{withLinks(point)}</li>
                  ))}
                </ul>
              )}
              {entry.parts && (
                // Smaller blocks inside the entry, e.g. one per semester.
                <div className="mt-3 space-y-3">
                  {entry.partsHeading && <p className="text-neutral-800 underline">{entry.partsHeading}</p>}
                  {entry.parts.map((part) => (
                    <div key={part.heading}>
                      <p className="text-neutral-800 font-semibold">{part.heading}</p>
                      {part.label && <p className="text-sm text-neutral-500">{part.label}</p>}
                      {part.points && (
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-600">
                          {part.points.map((point) => (
                            <li key={point}>{withLinks(point)}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CVPage() {
  return (
    <div className="space-y-12">
      {/* Name, key facts and summary on the left, download button on the right.
          They are one block, so the big gap between page sections does not split them up. */}
      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div className="space-y-3">
          <div>
            <p className="text-2xl font-bold">Richard Terkovic</p>
            <p className="text-sm text-neutral-500">8 years of experience · Right to work: EU &amp; UK</p>
          </div>
          {summary && <p className="max-w-prose text-neutral-600">{summary}</p>}
        </div>
        {/* The button is hidden in the PDF itself; the summary stays. */}
        <button
          type="button"
          onClick={savePdf}
          className="flex shrink-0 items-center gap-2 self-end border border-neutral-200 px-4 py-2 text-sm text-neutral-600 transition-colors hover:bg-accent-hover hover:text-neutral-900 active:bg-accent-click print:hidden sm:self-auto"
        >
          <Download size={16} />
          Download PDF
        </button>
      </div>

      {skills.length > 0 && (
        <div>
          <h3 className="mb-4 font-medium">Skillset</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill} className="border border-neutral-200 px-3 py-1 text-sm text-neutral-600">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Timeline heading="Experience" entries={experience} />
      <Timeline heading="Education" entries={education} />

      
    </div>
  );
}

export default CVPage;
