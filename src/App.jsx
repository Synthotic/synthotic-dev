import './index.css'

export default function App() {
  return (
    <div className="bg-base min-h-screen font-sans text-gray-200 relative">

      <header className="absolute top-8 left-8">
        <span className="font-mono text-muted text-sm tracking-widest">synthotic</span>
      </header>

      <main className="flex items-center justify-center min-h-screen">
        <div className="max-w-2xl w-full px-8 space-y-6">

          <h1 className="font-mono text-7xl font-bold tracking-tight text-gray-100">
            @Synthotic
          </h1>

          <p className="font-sans text-lg text-gray-300 leading-relaxed">
            Building local-first AI tools for developers who want to stay in the loop.
            <span className="cursor-blink">|</span>
          </p>

          <p className="font-sans text-sm text-muted">
            Framework-free. Human-in-the-loop by default. Learning in public.
          </p>

          <div className="flex gap-8 pt-2">
            <a
              href="https://github.com/Synthotic"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-muted hover:text-primary transition-colors duration-150"
            >
              GitHub
            </a>
            <a
              href="https://x.com/Synthotic"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-muted hover:text-primary transition-colors duration-150"
            >
              X
            </a>
          </div>

        </div>
      </main>

    </div>
  )
}
