export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          For Engineering Managers &amp; Project Leads
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Turn messy Slack threads into{' '}
          <span className="text-[#58a6ff]">visual timelines</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Stop scrolling through hundreds of messages. Instantly convert any Slack thread into a clean timeline with decisions and action items highlighted.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No credit card required to try.</p>

        {/* Mock timeline preview */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#6e7681] mb-4 uppercase tracking-wider">Thread: #backend-migration — 47 messages</p>
          <div className="space-y-4">
            {[
              { time: '9:02 AM', type: 'message', text: 'Kicked off the DB migration discussion', color: 'bg-[#30363d]' },
              { time: '9:18 AM', type: 'decision', text: '✅ Decision: Use Postgres 15 for the new cluster', color: 'bg-[#1f3a1f] border border-[#2ea043]' },
              { time: '10:45 AM', type: 'action', text: '📌 Action: @alice to set up staging environment by Friday', color: 'bg-[#1a2a3a] border border-[#58a6ff]' },
              { time: '11:30 AM', type: 'decision', text: '✅ Decision: Roll back plan approved by team', color: 'bg-[#1f3a1f] border border-[#2ea043]' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <span className="text-xs text-[#6e7681] w-16 shrink-0 pt-1">{item.time}</span>
                <div className={`flex-1 rounded-lg px-4 py-2 text-sm ${item.color}`}>{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#6e7681] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              'Unlimited thread visualizations',
              'AI-powered decision extraction',
              'Action item highlighting',
              'Slack OAuth integration',
              'Export to PDF or Notion',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#2ea043]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does it connect to Slack?',
              a: 'We use Slack OAuth so you authorize access securely. We only read threads you explicitly share — no bulk access to your workspace.'
            },
            {
              q: 'What counts as a decision or action item?',
              a: 'Our AI model identifies language patterns like agreements, approvals, and task assignments. You can also manually tag items after the timeline is generated.'
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Cancel from your account dashboard at any time. You keep access until the end of your billing period with no questions asked.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Slack Thread Timeline Visualizer. All rights reserved.
      </footer>
    </main>
  )
}
