export default function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
        {eyebrow}
      </p>
      <h1 className="font-serif text-5xl font-semibold">{title}</h1>
      {children && <div className="max-w-xl text-stone-600">{children}</div>}
    </div>
  );
}