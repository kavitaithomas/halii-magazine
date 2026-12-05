import Film from "@/components/bios/FilmStrip";
export default function ArchivePage() {
  return (
    <main className="bg-cream overflow-x-hidden pt-16">
      <Film />
      <section className="mt-16 max-w-6xl mx-auto px-6 py-16">
        <header className="mb-12">
          <div className="flex flex-col">
            <p className="text-xs font-serif tracking-widest text-black/80 uppercase mb-2">
              contributors
            </p>

            <h1 className="font-coterie text-4xl text-black md:text-5xl">
              the people
            </h1>
          </div>
        </header>
      </section>
    </main>
  );
}
