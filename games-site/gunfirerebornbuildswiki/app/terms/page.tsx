import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Gunfire Reborn Builds.',
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 prose prose-invert">
      <h1>Terms of Service</h1>
      <p className="text-gray-400">Last updated: December 9, 2026</p>

      <h2>1. Acceptance</h2>
      <p>By using Gunfire Reborn Builds, you agree to these terms. If you do not agree, do not use the site.</p>

      <h2>2. Unofficial Fan Site</h2>
      <p>
        This is an unofficial fan-made guide for the video game Gunfire Reborn. We are not affiliated with, endorsed by, or connected to Gunfire Reborn Studio or Duoyi Games.
        All game names, trademarks and content belong to their respective owners.
      </p>

      <h2>3. Content and Accuracy</h2>
      <p>
        Builds, tier placements and planner suggestions are community starting points, not official data. Game updates can change skills, weapons and numbers. We do not warrant that
        every page is current or error-free.
      </p>

      <h2>4. Acceptable Use</h2>
      <ul>
        <li>Do not attempt to gain unauthorized access to the site or its infrastructure.</li>
        <li>Do not use automated scraping that degrades the service.</li>
        <li>Do not reproduce substantial portions of the site without permission.</li>
      </ul>

      <h2>5. Third-Party Links and Ads</h2>
      <p>We may link to Steam, wikis or advertisers. We are not responsible for their content, policies or practices.</p>

      <h2>6. Limitation of Liability</h2>
      <p>The site is provided &quot;as is&quot;. We are not liable for damages arising from its use, including decisions made from a build or tier page.</p>

      <h2>7. Changes</h2>
      <p>We may update these terms. The date at the top shows the latest revision.</p>
    </div>
  );
}
