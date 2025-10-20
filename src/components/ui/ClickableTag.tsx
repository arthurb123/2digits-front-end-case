import { tv } from 'tailwind-variants';

const tag = tv({
  base: `rounded-md border px-4 py-2 text-sm font-semibold uppercase transition-colors duration-200`,
  variants: {
    active: {
      true: `border-transparent text-secondary-foreground`,
      false: `bg-background text-primary-foreground`,
    },
    bg: {
      secondary: '',
      tertiary: '',
    },
    border: {
      secondary: 'border-2 hover:border-secondary',
      tertiary: 'border-2 hover:border-tertiary',
    },
  },
  compoundVariants: [
    { active: true, bg: 'secondary', class: 'bg-secondary' },
    { active: true, bg: 'tertiary', class: 'bg-tertiary' },
    { active: true, class: 'hover:opacity-90' },
  ],
  defaultVariants: {
    active: false,
    bg: 'secondary',
    border: 'secondary',
  },
});

export type ClickableTagProps = {
  active: boolean;
  text: string;
  onClick: () => void;
  bg?: 'secondary' | 'tertiary';
  border?: 'secondary' | 'tertiary';
};

export function ClickableTag({ active, text, onClick, bg, border }: ClickableTagProps) {
  return (
    <button type="button" onClick={onClick} className={tag({ active, bg, border })}>
      {text}
    </button>
  );
}
