import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  Hero3DSignSlab,
  Hero3DTextBlock,
  Hero3DWrapper,
} from '../components/Hero3DStage';
import { CLIENT_INDUSTRIES, CLIENTS_DIRECTORY } from '../data/clients';
import type { ClientEntry, ClientIndustry, PageRoute } from '../types';

interface ClientsPageProps {
  onNavigate: (path: PageRoute) => void;
}

function ClientLogoCard({
  client,
  index,
}: {
  client: ClientEntry;
  index: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14, rotateX: 6 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.015, 0.25) }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#202124]/10 bg-white p-5 transition-all duration-200 hover:border-[#F47735]/60 hover:shadow-lg"
    >
      {/* Subtle architectural top index & industry */}
      <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B6F76]">
        <span className="font-mono-tabular">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="truncate">{client.industry}</span>
      </div>

      {/* Pure optical logo stage */}
      <div className="my-4 flex h-24 w-full items-center justify-center rounded-lg bg-[#FAF9F6] px-4 py-3 transition-colors group-hover:bg-white">
        {!imgFailed ? (
          <img
            src={client.logoPath}
            alt={`${client.name} logo`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="max-h-16 max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="font-display text-base font-bold tracking-tight text-[#202124]">
            {client.name}
          </span>
        )}
      </div>

      {/* Crisp title footer */}
      <div className="border-t border-[#202124]/10 pt-3">
        <h2 className="font-display text-sm font-bold tracking-tight text-[#202124] transition-colors group-hover:text-[#F47735]">
          {client.name}
        </h2>
      </div>
    </motion.article>
  );
}

export function ClientsPage({ onNavigate }: ClientsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<ClientIndustry | 'All'>('All');

  const industryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of CLIENTS_DIRECTORY) {
      map[c.industry] = (map[c.industry] ?? 0) + 1;
    }
    return map;
  }, []);

  const filteredClients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLIENTS_DIRECTORY.filter((client) => {
      const matchesIndustry =
        selectedIndustry === 'All' || client.industry === selectedIndustry;
      const matchesQuery =
        !q ||
        client.name.toLowerCase().includes(q) ||
        client.industry.toLowerCase().includes(q);
      return matchesIndustry && matchesQuery;
    });
  }, [searchQuery, selectedIndustry]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedIndustry('All');
  };

  return (
    <div>
      {/* A. 3D Architectural Hero */}
      <Hero3DWrapper className="py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Hero3DTextBlock className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#F47735]">Client Portfolio</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">
              BRANDS WE&apos;VE WORKED WITH
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8CACD] sm:text-lg">
              Dream Signage delivers signage, branding and visual communication solutions for
              businesses across different industries.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#A7A9AC]">
              <span className="font-mono-tabular text-white font-semibold">
                {CLIENTS_DIRECTORY.length} Unique Brands
              </span>
              <span aria-hidden="true">·</span>
              <span>{CLIENT_INDUSTRIES.length} Industry Sectors</span>
              <span aria-hidden="true">·</span>
              <span>Supplied Brand Portfolio</span>
            </div>
          </Hero3DTextBlock>

          <div className="lg:col-span-5">
            <Hero3DSignSlab
              metricLabel="62 BRANDS · 7 SECTORS"
              title="TRUSTED ACROSS INDUSTRIES"
              subtitle="Food & Beverage, Retail, Banking, FMCG, Automotive & Institutions"
            />
          </div>
        </div>
      </Hero3DWrapper>

      {/* B, C, D. Architectural Exhibition Logo Wall on Off-White Canvas */}
      <section className="bg-[#F5F3EF] py-14 text-[#202124] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Elevated Search & Industry Control Bar */}
          <div className="rounded-xl border border-[#202124]/10 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="relative w-full max-w-md">
                <label htmlFor="client-search-input" className="sr-only">
                  Search brands by name
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A4D52]"
                  aria-hidden="true"
                />
                <input
                  id="client-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search brands by name (e.g., KFC, BYD, UBL)..."
                  className="h-11 w-full rounded-md border border-[#202124]/15 bg-[#FAF9F6] pl-10 pr-10 text-sm text-[#202124] placeholder:text-[#6B6F76] focus:border-[#F47735] focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#4A4D52] hover:text-[#202124]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-[#4A4D52]">
                <span className="font-mono-tabular font-semibold text-[#202124]">
                  Showing {filteredClients.length} of {CLIENTS_DIRECTORY.length}
                </span>
                {(searchQuery || selectedIndustry !== 'All') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="font-semibold text-[#F47735] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Filter clients by industry"
              className="mt-5 flex flex-wrap gap-2 border-t border-[#202124]/10 pt-5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedIndustry === 'All'}
                onClick={() => setSelectedIndustry('All')}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedIndustry === 'All'
                    ? 'bg-[#202124] text-white'
                    : 'border border-[#202124]/15 bg-[#FAF9F6] text-[#202124] hover:border-[#F47735]'
                }`}
              >
                All Sectors ({CLIENTS_DIRECTORY.length})
              </button>
              {CLIENT_INDUSTRIES.map((industry) => {
                const isSelected = selectedIndustry === industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#F47735] text-white'
                        : 'border border-[#202124]/15 bg-[#FAF9F6] text-[#202124] hover:border-[#F47735]'
                    }`}
                  >
                    {industry} ({industryCounts[industry] ?? 0})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Client Logo Exhibition Grid */}
          {filteredClients.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredClients.map((client, index) => (
                <ClientLogoCard key={client.id} client={client} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-[#202124]/10 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-[#202124]">
                No matching brands found
              </p>
              <p className="mt-1.5 text-sm text-[#4A4D52]">
                Try clearing your search term or switching back to all industry sectors.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-md bg-[#202124] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#F47735]"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          )}

          <p className="mt-10 text-center text-xs text-[#4A4D52]">
            Client portfolio presented from Dream Signage&apos;s supplied brand sheet (62 unique
            entries, with BYD consolidated once), subject to each organization&apos;s confirmation
            and publication permission.
          </p>
        </div>
      </section>

      {/* E. Closing CTA */}
      <section className="bg-[#202124] py-16 text-[#F5F3EF]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white text-balance">
              YOUR BRAND COULD BE NEXT.
            </h2>
            <p className="mt-2 text-sm text-[#C8CACD] sm:text-base">
              Share your storefront, office, or commercial branding brief with our Karachi team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/order')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F47735] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df6322] whitespace-nowrap shrink-0"
            >
              <span>Discuss Your Project</span>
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
