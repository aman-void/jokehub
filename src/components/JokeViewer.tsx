import type { Joke } from "../types/joke";
import { Button } from "./Button";
import { JokeCard } from "./JokeCard";

interface JokeViewerProps {
  joke: Joke | undefined;
  onNext: () => void;
}

export function JokeViewer({ joke, onNext }: JokeViewerProps) {
  if (!joke) {
    return (
      <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-stone-600">
        No jokes are available right now.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <JokeCard joke={joke} />
      <div className="flex justify-center">
        <Button onClick={onNext}>Next joke</Button>
      </div>
    </div>
  );
}
