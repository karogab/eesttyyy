export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <article className="max-w-2xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-light text-stone-900 mb-8">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-stone-600 leading-relaxed">
          <p>
            This privacy policy describes how we collect, use, and protect the personal
            data of users of our website.
          </p>

          <h2 className="text-xl font-medium text-stone-800 mt-8">1. Data we collect</h2>
          <p>
            When you submit an application via the form, we collect the following data:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>TikTok username</li>
            <li>Instagram username</li>
            <li>Telegram username</li>
            <li>Name (optional)</li>
          </ul>

          <h2 className="text-xl font-medium text-stone-800 mt-8">2. Purpose of processing</h2>
          <p>
            Data is used solely for contacting potential models and organizing castings.
            We do not share your data with third parties for marketing or advertising.
          </p>

          <h2 className="text-xl font-medium text-stone-800 mt-8">3. Security</h2>
          <p>
            We take measures to protect your personal data from unauthorized access,
            modification, or deletion.
          </p>

          <h2 className="text-xl font-medium text-stone-800 mt-8">4. Your rights</h2>
          <p>
            You have the right to request deletion of your data. Contact us via the
            contacts provided on the website.
          </p>

          <h2 className="text-xl font-medium text-stone-800 mt-8">5. Changes</h2>
          <p>
            We may update this policy. The current version is always available on this
            page.
          </p>

          <p className="mt-12 pt-8 border-t border-stone-200 text-stone-500 text-sm">
            Last updated: {new Date().toLocaleDateString("en-US")}
          </p>
        </div>

        <div className="mt-12">
          <a
            href="/"
            className="inline-block text-stone-600 hover:text-stone-900 underline"
          >
            ← Back to home
          </a>
        </div>
      </article>
    </main>
  );
}
