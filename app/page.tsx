import { Hero } from "@/components/Hero";
import { LeadForm } from "@/components/LeadForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <section className="w-full px-6 sm:px-8 md:px-16 lg:px-24 py-24 md:py-32 border-t border-neutral-200">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-4">
            Apply
          </h2>
          <p className="text-base font-light text-neutral-600 mb-16 max-w-lg leading-relaxed">
            Provide your social media handles. We will contact you for an interview.
          </p>
          <LeadForm />
        </div>
      </section>
      <footer className="w-full px-6 sm:px-8 md:px-16 lg:px-24 py-12 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-sm font-light text-neutral-500">
          <span>IMG Models</span>
          <a
            href="/privacy"
            className="underline underline-offset-4 hover:text-black transition-colors duration-300"
          >
            Privacy Policy
          </a>
        </div>
      </footer>
    </main>
  );
}
