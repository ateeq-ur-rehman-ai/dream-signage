import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Hero3DTextBlock, Hero3DWrapper, Tilt3DFrame } from '../components/Hero3DStage';
import { SafeImage } from '../components/SafeImage';
import { WorkSpecimenVisual } from '../components/SignagePreview3D';
import { CLIENTS_DIRECTORY } from '../data/clients';
import {
  BUSINESS_INFO,
  GENERATED_IMAGES,
  SERVICES_OVERVIEW_HOME,
  WORK_CATEGORIES,
  WORK_PROCESS_STEPS,
  WORK_SHOWCASE_ITEMS,
} from '../data/siteContent';
import type { PageRoute, WorkCategoryId } from '../types';

interface HomePageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredCategories = WORK_CATEGORIES.filter((c) => c.featuredOnHome);
  const selectedWork = WORK_SHOWCASE_ITEMS.slice(0, 4);
  const featuredClients = CLIENTS_DIRECTORY.filter((c) => c.featuredOnHome).slice(0, 10);

  const categoryVisualMap: Record<
    string,
    { image?: string; specimen?: 'lightbox-glow'; alt: string }
  > = {
    '3d-led-sign-boards': {
      image: GENERATED_IMAGES.hero3dSignboard,
      alt: 'Illustrative illuminated 3D LED signboard on a commercial facade',
    },
    '3d-acrylic-letters': {
      image: GENERATED_IMAGES.acrylicMetalLetters,
      alt: 'Illustrative raised 3D acrylic and brushed steel lettering',
    },
    'acp-sign-boards': {
      image: GENERATED_IMAGES.acpCommercialFacade,
      alt: 'Illustrative ACP cladding signboard on a commercial showroom exterior',
    },
    'stainless-steel-metal-letters': {
      image: GENERATED_IMAGES.officeReceptionSignage,
      alt: 'Illustrative metallic reception lettering on a dark slate feature wall',
    },
    'led-neon-signs': {
      image: GENERATED_IMAGES.ledNeonLightbox,
      alt: 'Illustrative warm amber LED neon sign in an interior retail setting',
    },
    'led-light-boxes-glow-signs': {
      specimen: 'lightbox-glow',
      alt: 'Illustrative slimline illuminated LED light box glow sign',
    },
  };

  return (
    <div>
      {/* 1. Hero / Business Introduction with 3D Architectural Depth */}
      <Hero3DWrapper>
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <Hero3DTextBlock className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-[#F47735]">
              {BUSINESS_INFO.tagline}
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              MAKE YOUR BRAND IMPOSSIBLE TO IGNORE.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C8CACD] sm:text-lg">
              From illuminated 3D signage to complete branding and printing solutions, Dream Signage
              transforms business identities into impactful visual experiences.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F47735] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df6322] whitespace-nowrap shrink-0"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/order')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/25 bg-[#292B2E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F47735] hover:bg-[#313337] whitespace-nowrap shrink-0"
              >
                <span>Get a Quote</span>
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-6 text-xs text-[#A7A9AC]">
              <span>Nazimabad, Karachi</span>
              <span aria-hidden="true">·</span>
              <span>3D LED Sign Boards</span>
              <span aria-hidden="true">·</span>
              <span>Interiors &amp; Printing</span>
            </div>
          </Hero3DTextBlock>

          <Tilt3DFrame className="flex flex-col justify-between lg:col-span-6" maxTilt={6}>
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#16171A] shadow-2xl lg:h-full">
              <SafeImage
                src={GENERATED_IMAGES.hero3dSignboard}
                alt="Illuminated 3D LED channel-letter storefront signboard on dark charcoal ACP cladding"
                className="h-full min-h-[300px] w-full object-cover sm:min-h-[380px] lg:min-h-[460px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16171A]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium text-[#F47735]">
                    Illustrative Visual · 3D LED Channel Fascia
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Front-lit &amp; halo-illuminated architectural storefront signage
                  </p>
                </div>
              </div>
            </div>
          </Tilt3DFrame>
        </div>
      </Hero3DWrapper>

      {/* 2. Featured Categories */}
      <section className="bg-[#F5F3EF] py-16 text-[#202124] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#202124]/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-[#F47735]">Signage Capabilities</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#202124] text-balance sm:text-4xl">
                Featured Signage Categories
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202124] transition-colors hover:text-[#F47735] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Browse all 10 categories</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCategories.map((cat, idx) => {
              const visual = categoryVisualMap[cat.id];
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  initial={{ opacity: 0, y: 18, rotateX: 6 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  onClick={() => onNavigate('/work', `?category=${cat.id as WorkCategoryId}`)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#202124]/10 bg-white text-left transition-shadow duration-200 hover:border-[#F47735]/60 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#202124]">
                    {visual?.image ? (
                      <SafeImage
                        src={visual.image}
                        alt={visual.alt}
                        lazy
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <WorkSpecimenVisual
                        styleType="lightbox-glow"
                        label="Illustrative Category Preview"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#202124] transition-colors group-hover:text-[#F47735]">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A4D52]">
                        {cat.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#202124]/10 pt-4 text-xs font-semibold text-[#202124]">
                      <span>Explore in Work</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#F47735] transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. About Dream Signage Preview */}
      <section className="bg-white py-16 text-[#202124] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-xl border border-[#202124]/10 bg-[#202124]">
              <SafeImage
                src={GENERATED_IMAGES.fabricationStudio}
                alt="Dream Signage craftspeople fabricating and wiring 3D illuminated channel letters"
                lazy
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold text-[#F47735]">About Dream Signage</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202124] text-balance sm:text-4xl">
              Turning Ideas Into Visible Impact
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4A4D52]">
              Since 2016, Dream Signage has delivered innovative signage, branding, and visual
              merchandising solutions from Nazimabad, Karachi. Today, we stand as a one-stop
              provider for signage, branding, interior, and printing requirements.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#4A4D52]">
              From initial concept and site measurements to custom fabrication and on-site
              installation, our team focuses on precision, creativity, and reliable customer
              satisfaction.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#202124] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F47735] whitespace-nowrap shrink-0"
              >
                <span>Discover Dream Signage</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="bg-[#292B2E] py-16 text-[#F5F3EF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F47735]">End-to-End Execution</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Comprehensive Signage &amp; Branding Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 bg-[#202124] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F47735] hover:text-[#F47735] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View Full Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_OVERVIEW_HOME.map((service, idx) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#202124] p-6 transition-colors hover:border-[#F47735]/50"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-medium text-[#F47735]">
                    {service.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C8CACD]">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Selected Work / Portfolio */}
      <section className="bg-[#F5F3EF] py-16 text-[#202124] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#202124]/10 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F47735]">Selected Showcase</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#202124] text-balance sm:text-4xl">
                Built for Visibility &amp; Scale
              </h2>
              <p className="mt-2 text-sm text-[#4A4D52]">
                Illustrative category examples demonstrating fabrication finishes and lighting styles
                offered by Dream Signage.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#202124] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F47735] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
            {selectedWork.map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onClick={() => onNavigate('/work', `?category=${item.categoryId}`)}
                  className={`group relative overflow-hidden rounded-xl border border-[#202124]/10 bg-[#202124] text-left ${spanClass}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    {item.image ? (
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        lazy
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <WorkSpecimenVisual
                        styleType={item.specimenStyle ?? 'backlit-halo'}
                        label={item.specimenLabel ?? item.categoryName}
                      />
                    )}
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16171A]/90 via-[#16171A]/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#F47735]">
                      <span className="font-semibold">{item.categoryName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#C8CACD]">Illustrative visual</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Client Logo Preview with Authentic Supplied Logos */}
      <section className="bg-white py-16 text-[#202124] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F47735]">Client Portfolio</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#202124] text-balance sm:text-4xl">
                Brands We&apos;ve Worked With
              </h2>
              <p className="mt-2 text-sm text-[#4A4D52]">
                A curated selection from Dream Signage&apos;s supplied client portfolio across
                retail, hospitality, banking, energy, and FMCG.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/clients')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202124] transition-colors hover:text-[#F47735] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Explore All {CLIENTS_DIRECTORY.length} Clients</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {featuredClients.map((client, idx) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                whileHover={{ y: -3 }}
                className="group flex flex-col items-center justify-between rounded-xl border border-[#202124]/10 bg-[#F5F3EF] p-5 text-center transition-all duration-200 hover:border-[#F47735]/50 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-16 w-full items-center justify-center rounded-lg bg-white px-3 py-2">
                  <img
                    src={client.logoPath}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-12 max-w-[110px] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 font-display text-xs font-semibold text-[#202124]">
                  {client.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Work Process Preview */}
      <section className="bg-[#202124] py-16 text-[#F5F3EF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F47735]">How We Deliver</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Five-Step Signage Workflow
            </h2>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px bg-white/15 lg:block"
            />
            {WORK_PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-row items-start gap-4 rounded-xl border border-white/10 bg-[#292B2E] p-5 lg:flex-col lg:gap-3"
              >
                <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#F47735]/60 bg-[#202124] font-mono-tabular text-sm font-semibold text-[#F47735]">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#C8CACD]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Call to Action */}
      <section className="bg-[#F5F3EF] py-16 text-[#202124] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#202124]/15 bg-white p-8 shadow-sm md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#202124] text-balance sm:text-4xl">
                LET&apos;S BUILD SOMETHING THAT STANDS OUT.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A4D52]">
                Tell us about your space, signage requirements and preferred dimensions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/order')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F47735] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df6322] whitespace-nowrap shrink-0"
              >
                <span>Start Your Order</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex min-h-[46px] items-center rounded-md border border-[#202124]/25 bg-white px-6 py-3 text-sm font-semibold text-[#202124] transition-colors hover:border-[#202124] hover:bg-[#F5F3EF] whitespace-nowrap shrink-0"
              >
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
