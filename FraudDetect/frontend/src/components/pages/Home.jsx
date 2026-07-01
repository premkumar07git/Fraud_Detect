import React from 'react'
import { useNavigate } from 'react-router-dom'

const highlights = [
  { value: '50+', label: 'reviews scanned in one run' },
  { value: '3', label: 'core signals combined' },
  { value: '1 click', label: 'to open the analysis view' },
]

const steps = [
  {
    title: 'Paste a product link or upload a CSV',
    text: 'Start with a supported Flipkart review page or a prepared review file.',
  },
  {
    title: 'Scraper collects the review data',
    text: 'The backend extracts review text, ratings, and product metadata from the page.',
  },
  {
    title: 'Model returns a product trust score',
    text: 'The classifier converts review text into a genuine, likely fake, or fake outcome.',
  },
]

const featureCards = [
  {
    title: 'Visual analytics first',
    text: 'The design mirrors the data dashboard theme in your image, with cards, charts, and trust metrics.',
  },
  {
    title: 'Fast analysis flow',
    text: 'The important action stays front and center so users can test the model without extra clutter.',
  },
  {
    title: 'Focused on one task',
    text: 'About, FAQ, blogs, and contact pages are removed to keep the experience direct and clean.',
  },
]

const Home = () => {
  const navigate = useNavigate()

  return (
    <main className="bg-[#07141d] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(249,115,22,0.18),_transparent_28%),linear-gradient(180deg,_#0d2431_0%,_#07141d_100%)]" />
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-24 lg:py-28">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-100">
              Fraud Detect
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight text-white md:text-6xl">
              Turn review noise into a clear product trust signal.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              Fraud Detect gives a quick trust score from reviews and ratings.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/modeltryitout')}
                className="inline-flex items-center gap-2 rounded-full bg-[#ff8a34] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-orange-950/30 transition hover:-translate-y-0.5 hover:bg-[#ff9b51]"
              >
                Open analysis page
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
                  <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <a
                href="#overview"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                Explore the layout
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <p className="text-2xl font-black text-white">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-white/65">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-8 hidden h-24 w-24 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 blur-0 md:block" />
            <div className="absolute -right-4 bottom-8 hidden h-20 w-20 rounded-3xl border border-orange-300/20 bg-orange-300/10 md:block" />

            <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="rounded-[1.6rem] border border-white/10 bg-[#0b1e2b] p-4">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Detection dashboard</p>
                    <h2 className="mt-1 text-lg font-semibold text-white">Built for review intelligence</h2>
                  </div>
                  <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                    Live-ready UI
                  </div>
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="rounded-[1.5rem] bg-[#10283a] p-4 ring-1 ring-white/5">
                    <img
                      src="/hero-analytics-illustration.png"
                      alt="Analytics illustration"
                      className="h-full w-full rounded-[1.2rem] object-cover shadow-lg shadow-black/30"
                    />
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-[1.25rem] bg-white/6 p-4 ring-1 ring-white/5">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-white">Signal summary</p>
                        <span className="rounded-full bg-orange-400/15 px-3 py-1 text-xs font-semibold text-orange-200">76% confidence</span>
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-3">
                        <div className="rounded-2xl bg-[#132d42] p-3 text-center">
                          <p className="text-xs text-white/55">Ratings</p>
                          <p className="mt-2 text-lg font-bold text-white">4.2</p>
                        </div>
                        <div className="rounded-2xl bg-[#132d42] p-3 text-center">
                          <p className="text-xs text-white/55">Review mix</p>
                          <p className="mt-2 text-lg font-bold text-white">Balanced</p>
                        </div>
                        <div className="rounded-2xl bg-[#132d42] p-3 text-center">
                          <p className="text-xs text-white/55">Status</p>
                          <p className="mt-2 text-lg font-bold text-orange-300">Watch</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[1.25rem] bg-[#1c3550] p-4 ring-1 ring-white/5">
                        <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/60">Analysis path</p>
                        <p className="mt-3 text-sm leading-6 text-white/80">Scrape, clean, vectorize, classify.</p>
                      </div>
                      <div className="rounded-[1.25rem] bg-[#1c3550] p-4 ring-1 ring-white/5">
                        <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/60">Result type</p>
                        <p className="mt-3 text-sm leading-6 text-white/80">Genuine, likely fake, or fake.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {featureCards.map((card, index) => (
            <article key={card.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-orange-400 text-lg font-black text-[#07141d]">
                0{index + 1}
              </div>
              <h3 className="text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Workflow</p>
            <h2 className="mt-3 text-3xl font-bold text-white">A cleaner path from link to verdict.</h2>
            <p className="mt-4 text-sm leading-7 text-white/65">
              The site now focuses on one user journey: discover the landing page, open the analyzer, and see the model decision. No About, Contact, FAQ, or blog distractions.
            </p>
            <button
              onClick={() => navigate('/modeltryitout')}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#07141d] transition hover:-translate-y-0.5"
            >
              Try the analyzer
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-[1.5rem] border border-white/10 bg-[#0b1e2b] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-400 text-sm font-black text-[#07141d]">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14 pt-8 md:px-8 md:pb-24">
        <div className="rounded-[2.25rem] border border-white/10 bg-gradient-to-r from-[#10283a] via-[#0d2330] to-[#10283a] p-8 md:p-12">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Next action</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Open the analyzer and test a product link or CSV.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
                The backend stays unchanged. This redesign only reshapes the front end into a focused, polished experience that uses your provided analytics illustration.
              </p>
            </div>
            <button
              onClick={() => navigate('/modeltryitout')}
              className="inline-flex items-center justify-center rounded-full bg-[#ff8a34] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-orange-950/30 transition hover:-translate-y-0.5 hover:bg-[#ff9b51]"
            >
              Launch analyzer
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
