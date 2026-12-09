import AdsterraSlot from '@/components/AdsterraSlot';
import { ADSTERRA_ZONES } from '@/lib/adsterra-zones';

/**
 * Legacy layout hook for the shared ad-sync script. This site's pages are
 * custom 5-page tools, so the guide zone is rendered by PageAdBanner in the
 * root layout; this component is kept only so the shared sync can patch the
 * guide slot without failing.
 */
export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return (
    <article>
      {children}
      {/* ADSTERRA:GUIDE:START */}
      {ADSTERRA_ZONES.guide.map((zone) => (
        <AdsterraSlot key={zone.name} html={zone.html} />
      ))}
      {/* ADSTERRA:GUIDE:END */}
      {/* Verification */}
    </article>
  );
}
