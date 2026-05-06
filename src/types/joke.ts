export interface Joke {
  id: string;
  setup: string;
  punchline: string;
}

export interface JokeApiItem {
  _id?: string | null;
  id?: string | number | null;
  setup?: string | null;
  punchline?: string | null;
  content?: string | null;
  joke?: string | null;
}

export interface JokesApiResponse {
  data?: {
    data?: JokeApiItem[] | null;
  } | JokeApiItem[] | JokeApiItem | null;
  message?: string;
  success?: boolean;
}
