import { Hero } from "@/components/Hero";
import { LeadForm } from "@/components/LeadForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <Hero />
      <section className="px-6 md:px-12 lg:px-24 py-16 md:py-24 border-t border-stone-200/60">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-2">
            Apply
          </h2>
          <p className="text-stone-600 mb-12 max-w-lg">
            Provide your social media handles. We will contact you for an interview.
          </p>
          <LeadForm />
        </div>
      </section>
      <footer className="px-6 md:px-12 lg:px-24 py-8 border-t border-stone-200/60">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
          <span>IMG Models</span>
          <a href="/privacy" className="underline hover:text-stone-700">
            Privacy Policy
          </a>
        </div>
      </footer>
    </main>
  );
}
