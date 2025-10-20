export type TagProps = {
  text: string;
};

export function Tag({ text }: TagProps) {
  return (
    <div className="rounded-md border bg-background-muted px-4 py-2 text-sm font-semibold uppercase text-primary-foreground">
      <span>{text}</span>
    </div>
  );
}
