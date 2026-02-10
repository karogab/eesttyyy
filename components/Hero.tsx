"use client";

export function Hero() {
  return (
    <section className="relative w-full min-h-[85vh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto w-full">
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-black animate-fade-in"
          style={{ animationDelay: "0.05s" }}
        >
          IMG Models
        </h1>
        <p
          className="mt-8 md:mt-12 text-lg md:text-xl font-light text-neutral-600 max-w-xl leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Model agency with an editorial approach. We discover and nurture talent.
        </p>
        <p
          className="mt-4 text-base font-light text-neutral-500 animate-fade-in"
          style={{ animationDelay: "0.35s" }}
        >
          Apply below — we&apos;ll be in touch.
        </p>
      </div>
    </section>
  );
}
