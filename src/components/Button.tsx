interface ButtonProps {
  children: string;
  disabled?: boolean;
  onClick: () => void;
}

export function Button({ children, disabled = false, onClick }: ButtonProps) {
  return (
    <button
      className="rounded-md bg-indigo-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:bg-stone-300"
      type="button"
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
