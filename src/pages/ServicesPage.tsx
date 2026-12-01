import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  Hero3DSignSlab,
  Hero3DTextBlock,
  Hero3DWrapper,
} from '../components/Hero3DStage';
import { SafeImage } from '../components/SafeImage';
import { MAIN_SERVICES_DETAIL, WORK_PROCESS_STEPS } from '../data/siteContent';
import type { PageRoute } from '../types';

interface ServicesPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* A. 3D Architectural Hero */}
      <Hero3DWrapper className="py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Hero3DTextBlock className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#F47735]">Signage &amp; Branding Services</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">
              OUR SERVICES
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8CACD] sm:text-lg">
              From the initial consultation to final installation, we provide coordinated signage
              and branding solutions designed around your requirements.
            </p>
          </Hero3DTextBlock>
          <div className="lg:col-span-5">
            <Hero3DSignSlab
              metricLabel="01 — 06 CAPABILITIES"
              title="DESIGN · FABRICATE · INSTALL"
              subtitle="Coordinated 3D Signage, Interiors, Branding & Printing"
            />
          </div>
        </div>
      </Hero3DWrapper>

      {/* B. Main Services */}
      <section className="bg-[#F5F3EF] py-16 text-[#202124] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {MAIN_SERVICES_DETAIL.map((service) => (
              <article
                key={service.number}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#202124]/10 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#F47735]/60 hover:shadow-lg"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#202124]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    lazy
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="font-mono-tabular text-xs font-semibold text-[#F47735]">
                      {service.number}
                    </span>
                    <h2 className="mt-2 font-display text-xl font-bold text-[#202124]">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A4D52]">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#202124]/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          '/order',
                          `?type=${encodeURIComponent(service.orderType)}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202124] transition-colors hover:text-[#F47735]"
                    >
                      <span>Request quote for this service</span>
                      <ArrowRight className="h-4 w-4 text-[#F47735]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. Work Process 01 - 05 */}
      <section className="bg-[#292B2E] py-16 text-[#F5F3EF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F47735]">Production Workflow</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Our Five-Stage Work Process
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C8CACD]">
              Every custom project moves through structured technical verification and customer
              sign-off before manufacturing begins.
            </p>
          </div>

          <div className="mt-12 space-y-5">
            {WORK_PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#202124] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-4 lg:col-span-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[#F47735]/60 bg-[#292B2E] font-mono-tabular text-base font-bold text-[#F47735]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{step.title}</h3>
                    <p className="text-xs text-[#A7A9AC]">{step.shortLabel}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#C8CACD] sm:text-base lg:col-span-8">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. How the Process Works Progression */}
      <section className="bg-white py-14 text-[#202124] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#202124]/10 bg-[#F5F3EF] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#F47735]">
              Approval-Gated Delivery
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-semibold text-[#202124] sm:text-base">
              {WORK_PROCESS_STEPS.map((step, index) => (
                <div key={step.number} className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#F47735]" aria-hidden="true" />
                    <span>{step.shortLabel}</span>
                  </span>
                  {index < WORK_PROCESS_STEPS.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-[#A7A9AC]" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#4A4D52]">
              Fabrication begins only after technical measurements and design proofs are approved by
              the customer.
            </p>
          </div>
        </div>
      </section>

      {/* E. CTA */}
      <section className="bg-[#202124] py-16 text-[#F5F3EF]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white text-balance">
              READY TO START YOUR SIGNAGE PROJECT?
            </h2>
            <p className="mt-2 text-sm text-[#C8CACD] sm:text-base">
              Configure your specifications online or speak with our team in Karachi.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/order')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F47735] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df6322] whitespace-nowrap shrink-0"
            >
              <span>Customize Your Order</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[46px] items-center rounded-md border border-white/25 bg-[#292B2E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F47735] whitespace-nowrap shrink-0"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
