import type { Joke } from "../types/joke";

interface JokeCardProps {
  joke: Joke;
}

export function JokeCard({ joke }: JokeCardProps) {
  return (
    <article className="rounded-lg border border-stone-200 bg-white p-7 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-700">Setup</p>
      <p className="mt-3 whitespace-pre-line text-2xl font-semibold leading-9 text-stone-950">
        {joke.setup}
      </p>
      <div className="my-6 h-px bg-stone-200" />
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Punchline</p>
      <p className="mt-3 whitespace-pre-line text-xl leading-8 text-stone-800">{joke.punchline}</p>
    </article>
  );
}
