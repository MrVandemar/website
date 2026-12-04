import { experience, education, skills, type CVEntry } from '../data/cv';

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

// One group of entries (e.g. Experience). The date sits in a narrow left column on wider
// screens and above the title on phones.
function Timeline({ heading, entries }: { heading: string; entries: CVEntry[] }) {
  if (entries.length === 0) return null;

  return (
    <div>
      <h3 className="mb-4 font-medium">{heading}</h3>
      <ul className="space-y-8 border-l border-neutral-200 pl-6">
        {entries.map((entry) => (
          <li key={entry.title + entry.place} className="sm:grid sm:grid-cols-[9rem_1fr] sm:gap-6">
            <p className="text-sm text-neutral-500">{entry.period}</p>
            <div>
              <p className="font-medium">{entry.title}</p>
              <p className="text-neutral-600">{entry.place}</p>
              {entry.points && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-600">
                  {entry.points.map((point) => (
                    <li key={point}>{withLinks(point)}</li>
                  ))}
                </ul>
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
      <Timeline heading="Experience" entries={experience} />
      <Timeline heading="Education" entries={education} />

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
    </div>
  );
}

export default CVPage;
