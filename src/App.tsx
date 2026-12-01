import Gallery from './components/Gallery';
import Projects from './components/Projects';

// Each section of the site. The nav links and the sections on the page are both built from this list,
// so adding a section here adds it in both places.
const sections = [
  { id: 'projects', title: 'Projects', content: <Projects /> },
  { id: 'analog', title: 'Analog Photography', content: <Gallery /> },
];

function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <nav className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <ul className="mx-auto flex max-w-5xl justify-center gap-8 px-4 py-4 text-sm">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-neutral-600 hover:text-neutral-900">
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-16">
        <header className="mb-16 text-center">
          <h1 className="text-3xl font-semibold">Hello World!</h1>
          <p className="mt-2 text-neutral-600"> I am Richard Terkovic and I want to share things that bring me joy.</p>
          <p className="mx-auto mt-6 max-w-prose text-left leading-relaxed text-neutral-500">
          I've always liked making things. I have also always liked unmaking them, so that I can
          re-make them. I think it all started with watching my grandfather fix big industrial
          machines. For various reasons, I was afraid of showing people what I liked. But more recently,
          I've found that building something in public is the greatest gift to others and to yourself. So I say,
          build, write, sing or design! And shout about it to the world.
        </p>

        </header>

        {sections.map((section) => (
          <section key={section.id} id={section.id} className="mb-24 scroll-mt-20">
            <h2 className="mb-6 text-sm uppercase tracking-widest text-neutral-500">{section.title}</h2>
            {section.content}
          </section>
        ))}
      </main>
    </div>
  );
}

export default App;
