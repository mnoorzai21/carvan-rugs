import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <Image
        src="/carvan-logo.png"
        alt="Carvan Rugs & Jewelry"
        width={1152}
        height={640}
        priority
        className="h-auto w-64"
      />
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
        Hand-knotted in Afghanistan
      </p>
      <h1 className="font-serif text-5xl font-semibold">
        Rugs and jewelry with a story
      </h1>
      <p className="max-w-md text-stone-600">
        Our new website is coming soon.
      </p>
    </main>
  );
}