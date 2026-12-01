import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  Hero3DTextBlock,
  Hero3DWrapper,
  Tilt3DFrame,
} from '../components/Hero3DStage';
import { SafeImage } from '../components/SafeImage';
import { WorkSpecimenVisual } from '../components/SignagePreview3D';
import {
  GENERATED_IMAGES,
  WORK_CATEGORIES,
  WORK_SHOWCASE_ITEMS,
} from '../data/siteContent';
import type { PageRoute, WorkCategoryId, WorkShowcaseItem } from '../types';

interface WorkPageProps {
  initialCategory?: WorkCategoryId;
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function WorkPage({ initialCategory = 'all', onNavigate }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategoryId>(initialCategory);
  const [selectedItem, setSelectedItem] = useState<WorkShowcaseItem | null>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedItem) {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const activeCategoryMeta =
    activeCategory === 'all'
      ? null
      : WORK_CATEGORIES.find((c) => c.id === activeCategory) ?? null;

  const filteredItems =
    activeCategory === 'all'
      ? WORK_SHOWCASE_ITEMS
      : WORK_SHOWCASE_ITEMS.filter((item) => item.categoryId === activeCategory);

  return (
    <div>
      {/* A. 3D Architectural Hero Banner */}
      <Hero3DWrapper className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Hero3DTextBlock className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#F47735]">Portfolio &amp; Capabilities</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">
              OUR WORK
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8CACD] sm:text-lg">
              Explore signage, lettering, lighting and branding solutions created for different
              business environments.
            </p>
            <p className="mt-4 text-xs text-[#A7A9AC]">
              Note: Visuals below are illustrative category examples representing Dream Signage
              fabrication formats pending site-specific client project photography.
            </p>
          </Hero3DTextBlock>
          <Tilt3DFrame className="lg:col-span-5" maxTilt={6}>
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#16171A] shadow-2xl">
              <SafeImage
                src={GENERATED_IMAGES.acpCommercialFacade}
                alt="Illustrative commercial signage and ACP building facade installation"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Tilt3DFrame>
        </div>
      </Hero3DWrapper>

      {/* B. Working Category Filters & C. Gallery */}
      <section className="bg-[#F5F3EF] py-14 text-[#202124] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Signage category filters"
            className="flex flex-wrap gap-2 border-b border-[#202124]/10 pb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                activeCategory === 'all'
                  ? 'bg-[#202124] text-white'
                  : 'border border-[#202124]/15 bg-white text-[#202124] hover:border-[#F47735]'
              }`}
            >
              All Work ({WORK_SHOWCASE_ITEMS.length})
            </button>
            {WORK_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    isSelected
                      ? 'bg-[#F47735] text-white'
                      : 'border border-[#202124]/15 bg-white text-[#202124] hover:border-[#F47735]'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* Active Category Context */}
          {activeCategoryMeta && (
            <div className="mt-6 flex flex-col justify-between gap-3 rounded-lg border border-[#202124]/10 bg-white px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-lg font-bold text-[#202124]">
                  {activeCategoryMeta.name}
                </h2>
                <p className="text-sm text-[#4A4D52]">{activeCategoryMeta.shortDescription}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="text-xs font-semibold text-[#F47735] hover:underline self-start sm:self-auto whitespace-nowrap shrink-0"
              >
                Show all categories
              </button>
            </div>
          )}

          {/* Asymmetrical Masonry-Style Gallery */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
            {filteredItems.map((item) => {
              const colSpan =
                filteredItems.length === 1
                  ? 'md:col-span-8 md:col-start-3'
                  : item.aspectVariant === 'wide'
                  ? 'md:col-span-7'
                  : 'md:col-span-5';
              return (
                <article
                  key={item.id}
                  className={`group flex flex-col overflow-hidden rounded-xl border border-[#202124]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47735]/60 hover:shadow-md ${colSpan}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="flex flex-1 flex-col text-left focus-visible:outline-none"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#202124]">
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

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A4D52]">
                          <span className="font-semibold text-[#F47735]">
                            {item.categoryName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Illustrative visual</span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-bold text-[#202124] transition-colors group-hover:text-[#F47735]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A4D52]">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#202124]/10 pt-4 text-xs font-semibold text-[#202124]">
                        <span>View technical details</span>
                        <ArrowRight className="h-4 w-4 text-[#F47735]" aria-hidden="true" />
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Conversion CTA */}
      <section className="bg-[#202124] py-16 text-[#F5F3EF]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white text-balance">
              HAVE A SIGNAGE PROJECT IN MIND?
            </h2>
            <p className="mt-2 text-sm text-[#C8CACD] sm:text-base">
              Configure your dimensions, material, and illumination preferences for a custom quote.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/order')}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F47735] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df6322] whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Accessible Project Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/15 bg-[#202124] text-[#F5F3EF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-[#16171A]/90 text-white transition-colors hover:border-[#F47735] hover:text-[#F47735]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#16171A]">
              {selectedItem.image ? (
                <SafeImage
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt}
                  className="h-full w-full object-cover"
                />
              ) : (
                <WorkSpecimenVisual
                  styleType={selectedItem.specimenStyle ?? 'backlit-halo'}
                  label={selectedItem.specimenLabel ?? selectedItem.categoryName}
                />
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A7A9AC]">
                <span className="font-semibold text-[#F47735]">
                  {selectedItem.categoryName}
                </span>
                <span aria-hidden="true">·</span>
                <span>Illustrative capability visual</span>
              </div>
              <h3
                id="work-modal-title"
                className="mt-2 font-display text-2xl font-bold text-white"
              >
                {selectedItem.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C8CACD]">
                {selectedItem.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-[#A7A9AC]">Typical Materials</p>
                  <ul className="mt-2 space-y-1 text-sm text-white">
                    {selectedItem.typicalMaterials.map((mat) => (
                      <li key={mat}>· {mat}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#A7A9AC]">Supported Lighting</p>
                  <ul className="mt-2 space-y-1 text-sm text-white">
                    {selectedItem.illuminationOptions.map((light) => (
                      <li key={light}>· {light}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="min-h-[42px] rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-[#C8CACD] hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const targetType = selectedItem.recommendedOrderType;
                    setSelectedItem(null);
                    onNavigate('/order', `?type=${encodeURIComponent(targetType)}`);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#F47735] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#df6322]"
                >
                  <span>Customize This Signage</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
