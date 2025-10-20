import { ArrowRight } from 'lucide-react';

export type LabelButtonProps = {
  text: string;
  onClick: () => void;
};

export function LabelButton({ text, onClick }: LabelButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-4 font-medium text-secondary transition hover:opacity-80">
      <span>{text}</span>

      <ArrowRight size={18} strokeWidth={2} />
    </button>
  );
}
