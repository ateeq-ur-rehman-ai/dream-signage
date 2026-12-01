import { ArrowRight } from 'lucide-react';
import {
  Hero3DTextBlock,
  Hero3DWrapper,
  Tilt3DFrame,
} from '../components/Hero3DStage';
import { SafeImage } from '../components/SafeImage';
import { ABOUT_CONTENT, BUSINESS_INFO, GENERATED_IMAGES } from '../data/siteContent';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (path: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* A. 3D Architectural Hero */}
      <Hero3DWrapper className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Hero3DTextBlock className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#F47735]">
              Established {BUSINESS_INFO.established} · Nazimabad, Karachi
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">
              {ABOUT_CONTENT.heroHeading}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#C8CACD]">
              {ABOUT_CONTENT.heroSubheading}
            </p>
          </Hero3DTextBlock>
          <Tilt3DFrame className="lg:col-span-6" maxTilt={6}>
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#16171A] shadow-2xl">
              <SafeImage
                src={GENERATED_IMAGES.fabricationStudio}
                alt="Dream Signage workshop craftsmanship assembling illuminated 3D channel letters"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Tilt3DFrame>
        </div>
      </Hero3DWrapper>

      {/* B. About Us Editorial Story */}
      <section className="bg-[#F5F3EF] py-16 text-[#202124] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-[#F47735]">Our Story</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#202124] text-balance">
                Craftsmanship, Branding &amp; Execution Under One Roof
              </h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-[#383A3E] sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C & D. Mission & Vision Side-by-Side */}
      <section className="bg-white py-16 text-[#202124] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-[#202124]/10 bg-[#202124] p-8 text-[#F5F3EF] sm:p-10">
              <p className="text-xs font-semibold tracking-wide text-[#F47735]">01</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {ABOUT_CONTENT.missionHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#C8CACD]">
                {ABOUT_CONTENT.missionText}
              </p>
            </div>

            <div className="rounded-xl border border-[#202124]/15 bg-[#F5F3EF] p-8 text-[#202124] sm:p-10">
              <p className="text-xs font-semibold tracking-wide text-[#F47735]">02</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#202124] sm:text-3xl">
                {ABOUT_CONTENT.visionHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4D52]">
                {ABOUT_CONTENT.visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* E. What We Stand For */}
      <section className="bg-[#292B2E] py-16 text-[#F5F3EF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F47735]">Core Principles</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              What We Stand For
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.principles.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-white/10 bg-[#202124] p-6"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#F47735]">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C8CACD]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Brand Statement */}
      <section className="bg-[#F5F3EF] py-16 text-[#202124] sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#202124] text-balance sm:text-4xl">
              EVERY BRAND DESERVES TO STAND OUT.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4A4D52]">
              Explore our signage categories across 3D LED boards, acrylic and stainless steel
              lettering, ACP facades, and interior branding.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F47735] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df6322] whitespace-nowrap shrink-0"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/order')}
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#202124]/25 bg-white px-6 py-3 text-sm font-semibold text-[#202124] transition-colors hover:border-[#202124] whitespace-nowrap shrink-0"
              >
                Customize Your Signage
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#202124]/10 bg-[#202124]">
              <SafeImage
                src={GENERATED_IMAGES.acrylicMetalLetters}
                alt="Illustrative close-up of illuminated 3D brushed stainless steel and acrylic letters"
                lazy
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
