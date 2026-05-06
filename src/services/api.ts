import type { Joke, JokeApiItem, JokesApiResponse } from "../types/joke";

const JOKES_ENDPOINT = "https://api.freeapi.app/api/v1/public/randomjokes";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

function extractItems(response: JokesApiResponse): JokeApiItem[] {
  if (Array.isArray(response.data)) {
    return response.data;
  }

  if (response.data && !Array.isArray(response.data)) {
    const payload = response.data;

    if ("data" in payload && Array.isArray(payload.data)) {
      return payload.data;
    }

    return [payload as JokeApiItem];
  }

  return [];
}

function splitJokeText(text: string): Pick<Joke, "setup" | "punchline"> {
  const parts = text
    .split(/\n+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    return {
      setup: parts[0],
      punchline: parts.slice(1).join("\n"),
    };
  }

  return {
    setup: text,
    punchline: "Refresh for another punchline.",
  };
}

function normalizeJoke(item: JokeApiItem, index: number): Joke | null {
  const setup = getString(item.setup);
  const punchline = getString(item.punchline);

  if (setup && punchline) {
    return {
      id: getString(item._id) ?? getString(item.id) ?? `joke-${index}`,
      setup,
      punchline,
    };
  }

  const content = getString(item.content) ?? getString(item.joke);

  if (!content) {
    return null;
  }

  return {
    id: getString(item._id) ?? getString(item.id) ?? `joke-${index}`,
    ...splitJokeText(content),
  };
}

export async function fetchJokes(): Promise<Joke[]> {
  const response = await fetch(JOKES_ENDPOINT);

  if (!response.ok) {
    throw new Error("Unable to load jokes. Please try again.");
  }

  const json: unknown = await response.json();

  if (!isRecord(json)) {
    throw new Error("The jokes response was not valid.");
  }

  const items = extractItems(json as JokesApiResponse);
  return items
    .map((item, index) => normalizeJoke(item, index))
    .filter((joke): joke is Joke => joke !== null);
}
