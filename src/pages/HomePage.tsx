import { Link } from 'react-router-dom';

const CARDS = [
  {
    to: '/text',
    title: 'Text to Sign',
    body: 'Type English and see it translated into gloss, rule by rule, then signed.',
  },
  {
    to: '/signs',
    title: 'Sign Library',
    body: 'What the app can sign, what it fingerspells, and how to add more signs.',
  },
] as const;

export default function HomePage() {
  return (
    <div>
      <section className="max-w-3xl">
        <h1 className="font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
          English to <span className="text-brand-500">Sign Language</span>, by the rules of
          its grammar
        </h1>
        <p className="mt-4 max-w-prose text-lg text-ink-soft">
          Type in English. The engine tags each word, applies the grammar rules of the sign
          language one at a time, and plays the resulting gloss as signs. Every step is
          written out as rules you can read and test.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/text"
            className="rounded-md bg-brand-500 px-6 py-3 font-medium text-white transition-colors hover:bg-brand-600"
          >
            Translate some text
          </Link>
          <Link
            to="/signs"
            className="rounded-md bg-white px-6 py-3 font-medium text-brand-600 ring-1 ring-brand-200 transition-colors hover:bg-brand-50"
          >
            Browse the signs
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-xl font-semibold text-ink">What's inside</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {CARDS.map(({ to, title, body }) => (
            <Link
              key={to}
              to={to}
              className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
            >
              <h3 className="font-display font-semibold text-brand-600">{title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{body}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
