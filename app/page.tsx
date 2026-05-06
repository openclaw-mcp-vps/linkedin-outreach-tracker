export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Chrome Extension + Dashboard
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track LinkedIn Outreach<br />
          <span className="text-[#58a6ff]">Response Rates That Matter</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Know exactly which connection messages get accepted. Our Chrome extension monitors your LinkedIn campaigns and syncs real-time acceptance data to your analytics dashboard.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Tracking — $12/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Works on LinkedIn Free, Premium &amp; Sales Navigator.</p>

        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl font-bold text-[#58a6ff]">3.2x</div>
            <div className="text-sm text-[#8b949e] mt-1">Higher acceptance with optimized messages</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl font-bold text-[#58a6ff]">100%</div>
            <div className="text-sm text-[#8b949e] mt-1">Automatic tracking, no manual logging</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl font-bold text-[#58a6ff]">&lt;2min</div>
            <div className="text-sm text-[#8b949e] mt-1">Setup time to start collecting data</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Chrome extension with LinkedIn injection',
              'Unlimited campaign tracking',
              'Message-type A/B analytics',
              'Real-time acceptance rate dashboard',
              'CSV export for reporting',
              'Email support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started Now
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">Secure checkout via Lemon Squeezy. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Does this violate LinkedIn's terms of service?</h3>
            <p className="text-[#8b949e] text-sm">The extension only reads data already visible to you on LinkedIn — it does not automate actions or scrape profiles. It tracks your own outreach activity, similar to how you'd log it manually in a spreadsheet.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which LinkedIn plans are supported?</h3>
            <p className="text-[#8b949e] text-sm">LinkedIn Outreach Tracker works with all LinkedIn account types: Free, Career, Business, Sales Navigator, and Recruiter Lite.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How is my data stored and kept private?</h3>
            <p className="text-[#8b949e] text-sm">All data is stored in your private dashboard account. We never sell or share your outreach data. You can export or delete your data at any time.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} LinkedIn Outreach Tracker. Not affiliated with LinkedIn Corporation.
      </footer>
    </main>
  )
}
