import type { Metadata } from 'next';
import { Topbar } from '@/components/b/Topbar';
import { Hero } from '@/components/b/Hero';
import { About } from '@/components/b/About';
import { BrutallyPermanent } from '@/components/b/BrutallyPermanent';
import { Concept } from '@/components/b/Concept';
// Temporarily disabled while we refine the v2 layout:
// import { ThreeStudies } from '@/components/b/ThreeStudies';
// import { Materiality } from '@/components/b/Materiality';
// import { Experience } from '@/components/b/Experience';
// import { Philosophy } from '@/components/b/Philosophy';
import { WaitlistB } from '@/components/b/WaitlistB';
import { FooterB } from '@/components/b/FooterB';
import legal from '@/legal.config.json';

export const metadata: Metadata = {
  title: 'Steel Naked™ — Near-future seating, brutally permanent',
  description:
    'A radical seating object folded from one continuous sheet of stainless steel. Designed and crafted in Valencia, Spain.',
  alternates: { canonical: '/' },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Steel Naked',
  url: legal.web,
  logo: `${legal.web}/images/logo.svg`,
  email: legal.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressCountry: 'ES' },
};

// Phones open on the hero photo with no text in view, but the fonts of the
// sections below (~310 KB) download at a higher priority and hold it back.
// Under 640px they wait for the load event or the first scroll; meanwhile the
// text uses the same metric-matched fallbacks `font-display: swap` shows.
// Brutally Permanent waits too, for its photo: its height is fixed (vh), so
// skipping its content moves nothing.
const belowFoldCss =
  "@media (max-width:639px) and (scripting:enabled){:root:not([data-ready]){--font-display:'graphikWide Fallback';--font-sans:'spaceGrotesk Fallback';--font-mono:'spaceMono Fallback'}:root:not([data-ready]) #brutally-permanent{content-visibility:hidden}}";
const belowFoldJs =
  "for(const e of['load','scroll'])addEventListener(e,()=>{document.documentElement.dataset.ready=''},{once:true})";

export default function Home() {
  return (
    <main className="relative">
      <style dangerouslySetInnerHTML={{ __html: belowFoldCss }} />
      <script dangerouslySetInnerHTML={{ __html: belowFoldJs }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Topbar />
      <Hero />
      <About />
      <BrutallyPermanent />
      <Concept />
      {/* <ThreeStudies /> */}
      {/* <Materiality /> */}
      {/* <Experience /> */}
      {/* <Philosophy /> */}
      <WaitlistB />
      <FooterB />
    </main>
  );
}
