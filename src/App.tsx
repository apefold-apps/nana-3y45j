import { COIN } from './lib/coin'

const FACTS = [
  {
    n: '01',
    title: 'Bananas are berries',
    body: 'Botanically speaking, a banana is a berry. A strawberry is not. Nature has a sense of humor.',
  },
  {
    n: '02',
    title: 'Peel first, think later',
    body: 'The peel is about a third of the fruit by weight. Holders peel, hold, and repeat.',
  },
  {
    n: '03',
    title: 'Every bunch is one plant',
    body: 'A banana plant is a giant herb, not a tree, and it fruits once before it is cut down and replaced by a shoot.',
  },
]

export function App() {
  return (
    <div className="min-h-screen bg-[#ffe135] text-[#1a1700] font-sans">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <span className="font-display text-xl font-extrabold tracking-tight">${COIN.symbol}</span>
        <span className="rounded-full border-2 border-[#1a1700] px-3 py-1 text-xs font-bold uppercase tracking-widest">
          Fold live
        </span>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <section className="pb-16 pt-10 sm:pt-20">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em]">Banana Republic</p>
          <h1 className="font-display text-6xl font-extrabold leading-[0.92] tracking-tighter sm:text-8xl">
            Peel. Hold.
            <br />
            <span className="inline-block rounded-2xl bg-[#1a1700] px-4 text-[#ffe135]">Repeat.</span>
          </h1>
          <p className="mt-8 max-w-xl text-xl font-semibold leading-snug sm:text-2xl">
            {COIN.description || 'A banana-themed memecoin for people who like their tokens ripe.'}
          </p>
        </section>

        <section className="grid gap-6 pb-20 sm:grid-cols-3">
          {FACTS.map((f) => (
            <article
              key={f.n}
              className="rounded-3xl border-2 border-[#1a1700] bg-[#fff6a8] p-6 shadow-[6px_6px_0_#1a1700]"
            >
              <p className="font-mono text-sm font-bold">{f.n}</p>
              <h2 className="mt-6 font-display text-2xl font-extrabold leading-tight">{f.title}</h2>
              <p className="mt-3 text-base leading-relaxed">{f.body}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t-2 border-[#1a1700]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <p className="text-sm font-bold">${COIN.symbol} · Banana Republic</p>
          <a href="https://apefold.app" className="flex items-center gap-2 text-sm font-bold">
            <img src="/apefold/ape.png" alt="" className="h-6 w-6" />
            Built on ApeFold
          </a>
        </div>
      </footer>
    </div>
  )
}
