"use client";

export function Hero() {
  return (
    <section className="relative min-h-[70vh] flex flex-col justify-center px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto w-full">
        <div
          className="opacity-20 absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-400 via-transparent to-transparent"
          aria-hidden
        />
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-stone-900 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          IMG Models
        </h1>
        <p
          className="mt-6 md:mt-8 text-lg md:text-xl text-stone-600 max-w-md animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          Model agency with an editorial approach. We discover and nurture talent.
        </p>
        <p
          className="mt-4 text-sm text-stone-500 animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          Apply below — we&apos;ll be in touch.
        </p>
      </div>
    </section>
  );
}
