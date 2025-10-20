export type OutlineButtonProps = {
  text: string;
  onClick: () => void;
};

export function OutlineButton({ text, onClick }: OutlineButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-md border-2 bg-background px-6 py-2 font-medium text-primary-foreground transition hover:opacity-80 focus:border-black">
      {text}
    </button>
  );
}
