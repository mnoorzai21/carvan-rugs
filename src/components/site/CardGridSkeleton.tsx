export default function CardGridSkeleton({
  count = 8,
  aspect = "aspect-[4/5]",
}: {
  count?: number;
  aspect?: string;
}) {
  return (
    <div className="min-h-screen">
      <p role="status" className="sr-only">
        Loading…
      </p>
      <div aria-hidden="true" className="flex flex-col gap-8">
        <div className="h-40 border-y border-line bg-sand/50 motion-safe:animate-pulse sm:h-24" />
        <div className="h-4 w-20 bg-sand" />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {Array.from({ length: count }, (_, i) => (
            <li key={i} className="flex flex-col gap-3">
              <div className={`${aspect} w-full bg-sand motion-safe:animate-pulse`} />
              <div className="h-5 w-3/4 bg-sand" />
              <div className="h-4 w-1/2 bg-sand" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}