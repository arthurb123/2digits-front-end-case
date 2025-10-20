import type { LucideIcon } from 'lucide-react';

type IconButtonProps = {
  icon: LucideIcon;
  onClick?: () => void;
  size?: number;
  className?: string;
};

export function IconButton({ icon: Icon, onClick, size = 40, className = '' }: IconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center text-background-dull transition hover:opacity-90 ${className} `}>
      <Icon size={size} />
    </button>
  );
}
