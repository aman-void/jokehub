import { useEffect, useMemo, useState } from "react";
import { ErrorState } from "../components/ErrorState";
import { JokeViewer } from "../components/JokeViewer";
import { Loader } from "../components/Loader";
import { fetchJokes } from "../services/api";
import type { Joke } from "../types/joke";

export function JokePage() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const activeJoke = useMemo(() => jokes[activeIndex], [jokes, activeIndex]);

  async function loadJokes() {
    setIsLoading(true);
    setError(null);

    try {
      const nextJokes = await fetchJokes();
      setJokes(nextJokes);
      setActiveIndex(0);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to load jokes.");
    } finally {
      setIsLoading(false);
    }
  }

  function showNextJoke() {
    if (jokes.length < 2) {
      void loadJokes();
      return;
    }

    setActiveIndex((currentIndex) => (currentIndex + 1) % jokes.length);
  }

  useEffect(() => {
    let shouldUpdate = true;

    fetchJokes()
      .then((nextJokes) => {
        if (!shouldUpdate) {
          return;
        }

        setJokes(nextJokes);
        setActiveIndex(0);
      })
      .catch((caughtError: unknown) => {
        if (!shouldUpdate) {
          return;
        }

        setError(caughtError instanceof Error ? caughtError.message : "Unable to load jokes.");
      })
      .finally(() => {
        if (shouldUpdate) {
          setIsLoading(false);
        }
      });

    return () => {
      shouldUpdate = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f1e8] px-5 py-10">
      <section className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-700">
            JokeHub
          </p>
          <h1 className="mt-3 text-4xl font-bold text-stone-950">One clean laugh at a time.</h1>
        </div>

        {isLoading && <Loader label="Loading jokes" />}
        {error && !isLoading && <ErrorState message={error} onRetry={loadJokes} />}
        {!isLoading && !error && <JokeViewer joke={activeJoke} onNext={showNextJoke} />}
      </section>
    </main>
  );
}
