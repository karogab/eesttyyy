export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <article className="max-w-2xl mx-auto px-6 sm:px-8 md:px-16 lg:px-24 py-20 md:py-28">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-12">
          Privacy Policy
        </h1>

        <div className="space-y-8 text-neutral-600 font-light leading-relaxed">
          <p>
            This privacy policy describes how we collect, use, and protect the personal
            data of users of our website.
          </p>

          <h2 className="text-xl font-semibold text-black mt-12">1. Data we collect</h2>
          <p>
            When you submit an application via the form, we collect the following data:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>First name, last name</li>
            <li>Title (optional)</li>
            <li>Relationship</li>
            <li>Email</li>
            <li>Phone number</li>
            <li>TikTok, Instagram, Telegram usernames</li>
          </ul>

          <h2 className="text-xl font-semibold text-black mt-12">2. Purpose of processing</h2>
          <p>
            Data is used solely for contacting potential models and organizing castings.
            We do not share your data with third parties for marketing or advertising.
          </p>

          <h2 className="text-xl font-semibold text-black mt-12">3. Security</h2>
          <p>
            We take measures to protect your personal data from unauthorized access,
            modification, or deletion.
          </p>

          <h2 className="text-xl font-semibold text-black mt-12">4. Your rights</h2>
          <p>
            You have the right to request deletion of your data. Contact us via the
            contacts provided on the website.
          </p>

          <h2 className="text-xl font-semibold text-black mt-12">5. Changes</h2>
          <p>
            We may update this policy. The current version is always available on this
            page.
          </p>

          <p className="mt-16 pt-8 border-t border-neutral-200 text-neutral-500 text-sm">
            Last updated: {new Date().toLocaleDateString("en-US")}
          </p>
        </div>

        <div className="mt-16">
          <a
            href="/"
            className="inline-block text-neutral-600 hover:text-black underline underline-offset-4 transition-colors duration-300"
          >
            ← Back to home
          </a>
        </div>
      </article>
    </main>
  );
}
