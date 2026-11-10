import Gallery from './components/Gallery';

function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <main className="mx-auto max-w-5xl px-4 py-16">
        <header className="mb-16 text-center">
          <h1 className="text-3xl font-semibold">Hello World!</h1>
          <p className="mt-2 text-neutral-600"> I am Richard Terkovic and I want to share things that bring me joy.</p>
        </header>

        <section id="analog">
          <h2 className="mb-6 text-sm uppercase tracking-widest text-neutral-500">Analog</h2>
          <Gallery />
        </section>
      </main>

      <footer className="mx-auto max-w-5xl px-4 py-8 text-sm text-neutral-500">
        <a href="mailto:you@example.com" className="hover:text-neutral-900">Email</a>
      </footer>
    </div>
  );
}

export default App;
