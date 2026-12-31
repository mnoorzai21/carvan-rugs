export default function DetailSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading…
      </p>
      <div aria-hidden="true" className="flex flex-col gap-10">
        <div className="h-4 w-48 bg-sand" />
        <div className="grid gap-10 md:grid-cols-2">
          <div className="aspect-[4/5] w-full bg-sand motion-safe:animate-pulse" />
          <div className="flex flex-col gap-4">
            <div className="h-12 w-3/4 bg-sand motion-safe:animate-pulse" />
            <div className="h-8 w-1/3 bg-sand" />
            <div className="flex gap-3">
              <div className="h-12 flex-1 bg-sand" />
              <div className="h-12 flex-1 bg-sand" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-10 bg-sand" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}