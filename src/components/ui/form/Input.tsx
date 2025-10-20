export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({
  ref,
  className,
  ...props
}: InputProps & { ref?: React.RefObject<HTMLInputElement | null> }) {
  return (
    <input
      ref={ref}
      className={`w-full rounded-md border-2 bg-white px-3 py-2 font-semibold text-primary-foreground focus:border-black ${className ?? ''} `}
      {...props}
    />
  );
}
