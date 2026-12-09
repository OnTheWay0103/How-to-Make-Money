import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Gunfire Reborn Builds — what data is collected and how it is used.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 prose prose-invert">
      <h1>Privacy Policy</h1>
      <p className="text-gray-400">Last updated: December 9, 2026</p>

      <h2>1. Introduction</h2>
      <p>
        Gunfire Reborn Builds (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is an unofficial fan guide. This policy explains what data is collected when you visit
        <strong> gunfirerebornbuilds.vercel.app</strong>.
      </p>

      <h2>2. Information We Collect</h2>
      <ul>
        <li><strong>Usage data:</strong> pages visited, referring URL, browser type and approximate region, if analytics is enabled.</li>
        <li><strong>Cookies:</strong> analytics and advertising partners may set cookies. You can block cookies in your browser.</li>
        <li><strong>Planner data:</strong> the build planner stores selections only in the page URL. We do not receive or store them on a server.</li>
      </ul>

      <h2>3. How We Use Information</h2>
      <ul>
        <li>Understand which pages are useful and improve the guide.</li>
        <li>Serve advertising, where advertising is enabled.</li>
        <li>Maintain site security and diagnose errors.</li>
      </ul>

      <h2>4. Analytics and Advertising</h2>
      <p>
        We may use Google Analytics and third-party advertising networks such as Adsterra. These partners may use cookies or similar technologies to measure traffic and serve ads.
        You can opt out of personalized advertising through your browser settings or the partner&apos;s opt-out page.
      </p>

      <h2>5. Data Retention</h2>
      <p>Analytics data is retained according to the provider&apos;s policy. We do not maintain our own user database.</p>

      <h2>6. Your Rights</h2>
      <p>Depending on your jurisdiction, you may request access to or deletion of personal data, or object to processing. Contact us using the feedback email in the footer.</p>

      <h2>7. Children&apos;s Privacy</h2>
      <p>This site is not directed at children under 13. We do not knowingly collect personal information from children.</p>

      <h2>8. Changes</h2>
      <p>We may update this policy. The date at the top shows the latest revision.</p>

      <h2>9. Contact</h2>
      <p>Use the feedback email in the site footer.</p>
    </div>
  );
}
