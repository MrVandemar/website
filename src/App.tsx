import { useEffect, useState } from 'react';
import Gallery from './components/Gallery';
import Projects from './components/Projects';
import CV from './components/CV';

// Each section of the home page. The nav links and the sections on the page are both built from this list,
// so adding a section here adds it in both places.
// `intro` is an optional line of text shown under the section title. Leave it as '' to show nothing.
const sections = [
  { id: 'projects', title: 'Projects', intro: '', content: <Projects /> },
  {
    id: 'analog',
    title: 'Analog Photography',
    intro: 'I love having different devices for different activities. An analog film camera is a perfect device, made for one purpose. \
    When my hands hold it, my brain knows what is going to follow. I notice that when I walk around with my camera, I tend to be more attentive\
    to my surroundings, surely my brain is already looking for that perfect frame.',
    content: <Gallery />,
  },
];

// Separate pages. Each lives at #/<id> (e.g. #/cv), so it works on any static server, refresh included.
const pages = [{ id: 'cv', title: 'CV', content: <CV /> }];

// fill top navigation with colour
const navLink =
  'block px-4 py-1 transition-colors hover:bg-accent-hover hover:text-neutral-900 focus-visible:bg-accent-hover active:bg-accent-click';

// Keeps track of the part of the URL after '#'.
function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

function App() {
  const hash = useHash();
  const page = pages.find((p) => hash === `#/${p.id}`);

  // After switching page, scroll to the right place: the top of a page, or the section that was clicked.
  useEffect(() => {
    if (page) {
      window.scrollTo(0, 0);
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, page]);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <nav className="print:hidden sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <ul className="mx-auto flex max-w-5xl justify-center gap-2 px-4 py-3 text-sm">
          <li>
            <a href="#" className={`${navLink} ${page ? 'text-neutral-600' : 'text-neutral-900'}`}>
              Home
            </a>
          </li>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className={`${navLink} text-neutral-600`}>
                {section.title}
              </a>
            </li>
          ))}
          {pages.map((p) => (
            <li key={p.id}>
              <a
                href={`#/${p.id}`}
                className={`${navLink} ${page === p ? 'text-neutral-900' : 'text-neutral-600'}`}
              >
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-16 print:p-0">
        {page ? (
          <>
            {page.content}
          </>
        ) : (
          <>
            <header className="mb-16 text-center">
              <h1 className="text-3xl font-semibold">Hello World!</h1>
              <p className="mt-2 text-neutral-600"> I am Richard Terkovic and I want to share things that bring me joy.</p>
              <p className="mx-auto mt-6 max-w-prose text-left leading-relaxed text-neutral-500">
                I've always liked making things. I have also always liked unmaking them, so that I can
                re-make them. I think it all started with watching my grandfather fix big industrial
                washing machines. Growing up, I was not encouraged to express what I like or don't like. However,
                I've found that any form of expression, such as building something in public, is the greatest gift to others and to yourself. So I say,
                build, write, sing or design! And shout about it to the world.
              </p>
            </header>

            {sections.map((section) => (
              <section key={section.id} id={section.id} className="mb-24 scroll-mt-20">
                <h2 className="mb-6 text-sm uppercase tracking-widest text-neutral-500">{section.title}</h2>
                {section.intro && <p className="-mt-2 mb-6 text-neutral-600">{section.intro}</p>}
                {section.content}
              </section>
            ))}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
