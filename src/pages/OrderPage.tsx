import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Upload,
} from 'lucide-react';
import {
  Hero3DTextBlock,
  Hero3DWrapper,
  Tilt3DFrame,
} from '../components/Hero3DStage';
import { SafeImage } from '../components/SafeImage';
import { SignagePreview3D } from '../components/SignagePreview3D';
import { BUSINESS_INFO, GENERATED_IMAGES } from '../data/siteContent';
import type {
  DimensionUnit,
  OrderFormState,
  PageRoute,
  SignageTypeOption,
} from '../types';
import {
  buildWhatsAppUrl,
  calculateSpecification,
  convertDimensionValue,
  formatWhatsAppOrderMessage,
  getCompatibleFinishes,
  getCompatibleLighting,
  INSTALLATION_OPTIONS,
  MATERIAL_OPTIONS,
  MAX_SIDE_FEET,
  MAX_SIDE_INCHES,
  SIGNAGE_TYPE_OPTIONS,
  validateOrderForm,
} from '../utils/orderCalculator';

interface OrderPageProps {
  initialType?: string | null;
  onNavigate: (path: PageRoute) => void;
}

export function OrderPage({ initialType, onNavigate }: OrderPageProps) {
  const resolvedInitialType: SignageTypeOption = SIGNAGE_TYPE_OPTIONS.includes(
    initialType as SignageTypeOption
  )
    ? (initialType as SignageTypeOption)
    : '3D LED Sign Board';

  const [form, setForm] = useState<OrderFormState>({
    signageType: resolvedInitialType,
    width: '4',
    height: '2',
    unit: 'ft',
    material: 'Acrylic',
    finish: 'Gloss Finish',
    lighting: 'Front-Lit LED',
    installation: 'Installation Required',
    installationArea: '',
    brandName: '',
    signText: '',
    preferredColor: '',
    intendedLocation: '',
    referenceImageName: '',
    additionalRequirements: '',
    customerName: '',
    contactNumber: '',
    customerBusinessName: '',
    cityArea: '',
    customerNotes: '',
    acknowledgeIllustrative: false,
  });

  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [whatsAppPreparedUrl, setWhatsAppPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (
      initialType &&
      SIGNAGE_TYPE_OPTIONS.includes(initialType as SignageTypeOption)
    ) {
      const nextType = initialType as SignageTypeOption;
      const validLighting = getCompatibleLighting(nextType);
      setForm((prev) => ({
        ...prev,
        signageType: nextType,
        lighting: validLighting.includes(prev.lighting)
          ? prev.lighting
          : validLighting[0],
      }));
    }
  }, [initialType]);

  const compatibleFinishes = useMemo(
    () => getCompatibleFinishes(form.material),
    [form.material]
  );

  const compatibleLighting = useMemo(
    () => getCompatibleLighting(form.signageType),
    [form.signageType]
  );

  const spec = useMemo(() => calculateSpecification(form), [form]);
  const validationErrors = useMemo(() => validateOrderForm(form), [form]);

  const handleSignageTypeChange = (nextType: SignageTypeOption) => {
    const nextLightingList = getCompatibleLighting(nextType);
    setForm((prev) => ({
      ...prev,
      signageType: nextType,
      lighting: nextLightingList.includes(prev.lighting)
        ? prev.lighting
        : nextLightingList[0],
    }));
  };

  const handleMaterialChange = (nextMaterial: OrderFormState['material']) => {
    const nextFinishes = getCompatibleFinishes(nextMaterial);
    setForm((prev) => ({
      ...prev,
      material: nextMaterial,
      finish: nextFinishes.includes(prev.finish) ? prev.finish : nextFinishes[0],
    }));
  };

  const handleUnitChange = (nextUnit: DimensionUnit) => {
    if (nextUnit === form.unit) return;
    setForm((prev) => ({
      ...prev,
      unit: nextUnit,
      width: convertDimensionValue(prev.width, prev.unit, nextUnit),
      height: convertDimensionValue(prev.height, prev.unit, nextUnit),
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setForm((prev) => ({
      ...prev,
      referenceImageName: file ? file.name : '',
    }));
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = document.querySelector('[data-invalid="true"]');
      if (firstErrorField instanceof HTMLElement) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const message = formatWhatsAppOrderMessage(form);
    const url = buildWhatsAppUrl(message);
    setWhatsAppPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const largeSignWhatsAppUrl = buildWhatsAppUrl(
    `Hello Dream Signage, I need a custom quotation for a larger or complex signage requirement (${form.signageType}). Please let me know how we can arrange a site visit.`
  );

  return (
    <div>
      {/* A. 3D Architectural Hero Introduction */}
      <Hero3DWrapper className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Hero3DTextBlock className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#F47735]">Custom Signage Configurator</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">
              CUSTOMIZE YOUR SIGNAGE
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8CACD] sm:text-lg">
              Every signage project is different. Tell us what you need, select your preferred
              specifications and send your request directly to our team on WhatsApp.
            </p>
          </Hero3DTextBlock>
          <Tilt3DFrame className="lg:col-span-5" maxTilt={6}>
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#16171A] shadow-2xl">
              <SafeImage
                src={GENERATED_IMAGES.acrylicMetalLetters}
                alt="Illustrative 3D illuminated channel letters crafted in acrylic and metal"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Tilt3DFrame>
        </div>
      </Hero3DWrapper>

      {/* Main Configurator & Live Preview */}
      <section className="bg-[#F5F3EF] py-12 text-[#202124] sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: 7-Step Configurator Form */}
          <form
            onSubmit={handleSubmitWhatsApp}
            noValidate
            className="space-y-8 lg:col-span-7"
          >
            {/* Step 1 — Signage Type */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <p className="font-mono-tabular text-xs font-semibold text-[#F47735]">Step 01</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#202124]">
                Choose Signage Type
              </h2>
              <div className="mt-4">
                <label
                  htmlFor="signage-type-select"
                  className="block text-sm font-medium text-[#202124]"
                >
                  Signage Category
                </label>
                <select
                  id="signage-type-select"
                  value={form.signageType}
                  onChange={(e) =>
                    handleSignageTypeChange(e.target.value as SignageTypeOption)
                  }
                  className="mt-2 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                >
                  {SIGNAGE_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 2 — Dimensions & Unit Conversion */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#F47735]">
                    Step 02
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#202124]">
                    Enter Dimensions
                  </h2>
                </div>
                <div
                  role="group"
                  aria-label="Dimension unit"
                  className="inline-flex rounded-md border border-[#202124]/15 bg-[#F5F3EF] p-1"
                >
                  <button
                    type="button"
                    onClick={() => handleUnitChange('ft')}
                    className={`rounded px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      form.unit === 'ft'
                        ? 'bg-[#202124] text-white'
                        : 'text-[#4A4D52] hover:text-[#202124]'
                    }`}
                  >
                    Feet (ft)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUnitChange('in')}
                    className={`rounded px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      form.unit === 'in'
                        ? 'bg-[#202124] text-white'
                        : 'text-[#4A4D52] hover:text-[#202124]'
                    }`}
                  >
                    Inches (in)
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div data-invalid={Boolean(spec.widthValid.error)}>
                  <label
                    htmlFor="dimension-width"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Width ({form.unit === 'ft' ? 'Feet' : 'Inches'}) *
                  </label>
                  <input
                    id="dimension-width"
                    type="number"
                    inputMode="decimal"
                    step="0.1"
                    min="0.1"
                    max={form.unit === 'ft' ? MAX_SIDE_FEET : MAX_SIDE_INCHES}
                    value={form.width}
                    onChange={(e) => setForm({ ...form, width: e.target.value })}
                    className={`mt-1.5 h-11 w-full rounded-md border px-3.5 font-mono-tabular text-sm text-[#202124] focus:outline-none ${
                      spec.widthValid.error
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-[#202124]/20 bg-white focus:border-[#F47735]'
                    }`}
                  />
                  {spec.widthValid.error && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {spec.widthValid.error}
                    </p>
                  )}
                </div>

                <div data-invalid={Boolean(spec.heightValid.error)}>
                  <label
                    htmlFor="dimension-height"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Height ({form.unit === 'ft' ? 'Feet' : 'Inches'}) *
                  </label>
                  <input
                    id="dimension-height"
                    type="number"
                    inputMode="decimal"
                    step="0.1"
                    min="0.1"
                    max={form.unit === 'ft' ? MAX_SIDE_FEET : MAX_SIDE_INCHES}
                    value={form.height}
                    onChange={(e) => setForm({ ...form, height: e.target.value })}
                    className={`mt-1.5 h-11 w-full rounded-md border px-3.5 font-mono-tabular text-sm text-[#202124] focus:outline-none ${
                      spec.heightValid.error
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-[#202124]/20 bg-white focus:border-[#F47735]'
                    }`}
                  />
                  {spec.heightValid.error && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {spec.heightValid.error}
                    </p>
                  )}
                </div>
              </div>

              <p className="mt-4 text-xs text-[#4A4D52]">
                Maximum supported dimension: 5 ft per side. For larger signage requirements,
                contact our team.
              </p>

              {spec.exceedsMaxDimensions && (
                <div className="mt-4 flex flex-col justify-between gap-3 rounded-lg border border-red-300 bg-red-50 p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-2.5 text-xs text-red-900">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                    <span>
                      Your entered dimension exceeds the 5 ft online configurator limit. Contact our
                      team directly for oversized fabrication and site survey pricing.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="shrink-0 rounded-md bg-[#202124] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#F47735]"
                  >
                    Contact Team
                  </button>
                </div>
              )}
            </div>

            {/* Step 3 — Material & Finish */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <p className="font-mono-tabular text-xs font-semibold text-[#F47735]">Step 03</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#202124]">
                Material &amp; Finish
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="material-select"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Primary Material
                  </label>
                  <select
                    id="material-select"
                    value={form.material}
                    onChange={(e) =>
                      handleMaterialChange(e.target.value as OrderFormState['material'])
                    }
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  >
                    {MATERIAL_OPTIONS.map((mat) => (
                      <option key={mat} value={mat}>
                        {mat}
                      </option>
                    ))}
                  </select>
                </div>

                {compatibleFinishes.length > 1 && (
                  <div>
                    <label
                      htmlFor="finish-select"
                      className="block text-sm font-medium text-[#202124]"
                    >
                      Surface Finish
                    </label>
                    <select
                      id="finish-select"
                      value={form.finish}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          finish: e.target.value as OrderFormState['finish'],
                        })
                      }
                      className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                    >
                      {compatibleFinishes.map((finish) => (
                        <option key={finish} value={finish}>
                          {finish}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Step 4 — Lighting */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <p className="font-mono-tabular text-xs font-semibold text-[#F47735]">Step 04</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#202124]">Lighting</h2>
              <p className="mt-1 text-xs text-[#4A4D52]">
                Showing lighting options compatible with {form.signageType}.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {compatibleLighting.map((lightOption) => {
                  const active = form.lighting === lightOption;
                  return (
                    <button
                      key={lightOption}
                      type="button"
                      onClick={() => setForm({ ...form, lighting: lightOption })}
                      className={`flex min-h-[46px] items-center justify-between rounded-md border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#F47735] bg-[#F47735]/10 text-[#202124]'
                          : 'border-[#202124]/15 bg-white text-[#4A4D52] hover:border-[#202124]/40'
                      }`}
                    >
                      <span>{lightOption}</span>
                      {active && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#F47735]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5 — Installation */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <p className="font-mono-tabular text-xs font-semibold text-[#F47735]">Step 05</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#202124]">
                Installation Preference
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {INSTALLATION_OPTIONS.map((opt) => {
                  const active = form.installation === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, installation: opt })}
                      className={`min-h-[44px] rounded-md border px-3.5 py-2 text-center text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#F47735] bg-[#F47735]/10 text-[#202124]'
                          : 'border-[#202124]/15 bg-white text-[#4A4D52] hover:border-[#202124]/40'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {form.installation === 'Installation Required' && (
                <div
                  className="mt-4"
                  data-invalid={Boolean(submitAttempted && validationErrors.installationArea)}
                >
                  <label
                    htmlFor="installation-area"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Installation City / Area *
                  </label>
                  <input
                    id="installation-area"
                    type="text"
                    value={form.installationArea}
                    onChange={(e) =>
                      setForm({ ...form, installationArea: e.target.value })
                    }
                    placeholder="e.g., Clifton Block 5, Karachi or Nazimabad"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitAttempted && validationErrors.installationArea && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {validationErrors.installationArea}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Step 6 — Design & Branding Details */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <p className="font-mono-tabular text-xs font-semibold text-[#F47735]">Step 06</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#202124]">
                Design &amp; Branding Details
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div data-invalid={Boolean(submitAttempted && validationErrors.brandName)}>
                  <label
                    htmlFor="brand-name"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Business or Brand Name *
                  </label>
                  <input
                    id="brand-name"
                    type="text"
                    value={form.brandName}
                    onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                    placeholder="e.g., Al-Rehman Traders"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitAttempted && validationErrors.brandName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {validationErrors.brandName}
                    </p>
                  )}
                </div>

                <div data-invalid={Boolean(submitAttempted && validationErrors.signText)}>
                  <label
                    htmlFor="sign-text"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Required Text for the Sign *
                  </label>
                  <input
                    id="sign-text"
                    type="text"
                    value={form.signText}
                    onChange={(e) => setForm({ ...form, signText: e.target.value })}
                    placeholder="Exact lettering to appear on sign"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitAttempted && validationErrors.signText && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {validationErrors.signText}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferred-color"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Preferred Color or Finish (Optional)
                  </label>
                  <input
                    id="preferred-color"
                    type="text"
                    value={form.preferredColor}
                    onChange={(e) =>
                      setForm({ ...form, preferredColor: e.target.value })
                    }
                    placeholder="e.g., Warm white LED on matte black ACP"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="intended-location"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Intended Installation Location (Optional)
                  </label>
                  <input
                    id="intended-location"
                    type="text"
                    value={form.intendedLocation}
                    onChange={(e) =>
                      setForm({ ...form, intendedLocation: e.target.value })
                    }
                    placeholder="e.g., Outdoor shopfront fascia, Indoor reception"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="additional-requirements"
                  className="block text-sm font-medium text-[#202124]"
                >
                  Additional Design Requirements (Optional)
                </label>
                <textarea
                  id="additional-requirements"
                  rows={2}
                  value={form.additionalRequirements}
                  onChange={(e) =>
                    setForm({ ...form, additionalRequirements: e.target.value })
                  }
                  placeholder="Logo placement, font style, or mounting surface details..."
                  className="mt-1.5 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 py-2.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="reference-image"
                  className="block text-sm font-medium text-[#202124]"
                >
                  Reference Artwork / Site Photo (Optional)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="reference-image"
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-[#202124]/20 bg-[#F5F3EF] px-4 py-2 text-xs font-semibold text-[#202124] hover:border-[#F47735]"
                  >
                    <Upload className="h-4 w-4 text-[#F47735]" aria-hidden="true" />
                    <span>
                      {form.referenceImageName
                        ? `Selected: ${form.referenceImageName}`
                        : 'Select reference file'}
                    </span>
                  </label>
                  <input
                    id="reference-image"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  {form.referenceImageName && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, referenceImageName: '' })}
                      className="text-xs font-medium text-[#4A4D52] hover:text-[#202124]"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <p className="mt-1.5 text-xs text-[#4A4D52]">
                  Note: Prefilled WhatsApp links carry text details only. After WhatsApp opens,
                  please attach your selected reference image directly in the chat.
                </p>
              </div>
            </div>

            {/* Step 7 — Customer Details */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <p className="font-mono-tabular text-xs font-semibold text-[#F47735]">Step 07</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#202124]">
                Customer Details
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div data-invalid={Boolean(submitAttempted && validationErrors.customerName)}>
                  <label
                    htmlFor="customer-name"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={form.customerName}
                    onChange={(e) =>
                      setForm({ ...form, customerName: e.target.value })
                    }
                    placeholder="Your full name"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitAttempted && validationErrors.customerName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {validationErrors.customerName}
                    </p>
                  )}
                </div>

                <div data-invalid={Boolean(submitAttempted && validationErrors.contactNumber)}>
                  <label
                    htmlFor="contact-number"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Contact Number *
                  </label>
                  <input
                    id="contact-number"
                    type="tel"
                    value={form.contactNumber}
                    onChange={(e) =>
                      setForm({ ...form, contactNumber: e.target.value })
                    }
                    placeholder="+92 300 0000000"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitAttempted && validationErrors.contactNumber && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {validationErrors.contactNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="customer-business-name"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Company / Business Name (Optional)
                  </label>
                  <input
                    id="customer-business-name"
                    type="text"
                    value={form.customerBusinessName}
                    onChange={(e) =>
                      setForm({ ...form, customerBusinessName: e.target.value })
                    }
                    placeholder="If different from sign brand name"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                </div>

                <div data-invalid={Boolean(submitAttempted && validationErrors.cityArea)}>
                  <label
                    htmlFor="city-area"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    City / Area *
                  </label>
                  <input
                    id="city-area"
                    type="text"
                    value={form.cityArea}
                    onChange={(e) => setForm({ ...form, cityArea: e.target.value })}
                    placeholder="e.g., Gulshan-e-Iqbal, Karachi"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitAttempted && validationErrors.cityArea && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {validationErrors.cityArea}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="customer-notes"
                  className="block text-sm font-medium text-[#202124]"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="customer-notes"
                  rows={2}
                  value={form.customerNotes}
                  onChange={(e) =>
                    setForm({ ...form, customerNotes: e.target.value })
                  }
                  placeholder="Preferred timeline, site access timing, or other notes..."
                  className="mt-1.5 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 py-2.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                />
              </div>
            </div>

            {/* Acknowledgment & Primary Submit */}
            <div className="rounded-xl border border-[#202124]/15 bg-white p-6 sm:p-8">
              <div
                className="flex items-start gap-3"
                data-invalid={Boolean(
                  submitAttempted && validationErrors.acknowledgeIllustrative
                )}
              >
                <input
                  id="acknowledge-illustrative"
                  type="checkbox"
                  checked={form.acknowledgeIllustrative}
                  onChange={(e) =>
                    setForm({ ...form, acknowledgeIllustrative: e.target.checked })
                  }
                  className="mt-1 h-4 w-4 rounded border-[#202124]/30 accent-[#F47735]"
                />
                <label
                  htmlFor="acknowledge-illustrative"
                  className="text-sm leading-relaxed text-[#383A3E]"
                >
                  I understand that the signage preview is illustrative only, and that final design
                  proofs, dimensions, and quotation require confirmation from Dream Signage.
                </label>
              </div>
              {submitAttempted && validationErrors.acknowledgeIllustrative && (
                <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                  {validationErrors.acknowledgeIllustrative}
                </p>
              )}

              {submitAttempted && Object.keys(validationErrors).length > 0 && (
                <div
                  role="alert"
                  className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                >
                  Please review and fix the highlighted fields above before sending your WhatsApp
                  quotation request.
                </div>
              )}

              <button
                type="submit"
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#F47735] px-6 py-3.5 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#df6322]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>SEND ORDER ON WHATSAPP</span>
              </button>

              <p className="mt-3 text-center text-xs text-[#4A4D52]">
                Clicking above opens WhatsApp ({BUSINESS_INFO.whatsappDisplay}) with your prefilled
                specifications. Please review and press Send in WhatsApp to wait for our team&apos;s
                quotation confirmation.
              </p>

              {whatsAppPreparedUrl && (
                <div className="mt-4 rounded-lg border border-[#202124]/15 bg-[#F5F3EF] p-4 text-xs text-[#202124]">
                  <p className="font-semibold">WhatsApp inquiry link ready:</p>
                  <p className="mt-1 text-[#4A4D52]">
                    If WhatsApp did not open automatically in a new tab, use the direct link below
                    to review and send your message:
                  </p>
                  <a
                    href={whatsAppPreparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#F47735] hover:underline"
                  >
                    <span>Open Prefilled WhatsApp Message</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </form>

          {/* Right Sticky Column: Live Preview + Specification Calculator + Summary */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            {/* Live Dimension Preview */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-5 sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#202124]">
                  Live Dimension Preview
                </h2>
                <span className="font-mono-tabular text-xs text-[#4A4D52]">
                  {spec.hasValidDimensions
                    ? `${spec.widthValid.feetValue?.toFixed(2).replace(/\.00$/, '')} × ${spec.heightValid.feetValue?.toFixed(2).replace(/\.00$/, '')} ft`
                    : 'Enter valid size'}
                </span>
              </div>

              <SignagePreview3D
                signText={form.signText || form.brandName || 'DREAM'}
                signageType={form.signageType}
                material={form.material}
                lighting={form.lighting}
                widthFt={spec.widthValid.feetValue}
                heightFt={spec.heightValid.feetValue}
                preferredColor={form.preferredColor}
                compact
              />

              <p className="mt-3 text-xs text-[#4A4D52]">
                Illustrative preview — final appearance may vary after design approval.
              </p>
            </div>

            {/* Configurable Cost Calculator / Specification Summary */}
            <div className="rounded-xl border border-[#202124]/10 bg-[#202124] p-6 text-[#F5F3EF]">
              <h2 className="font-display text-lg font-bold text-white">
                Specification &amp; Quotation Summary
              </h2>

              <dl className="mt-4 divide-y divide-white/10 text-sm">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A7A9AC]">Signage Type</dt>
                  <dd className="text-right font-medium text-white">{form.signageType}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A7A9AC]">Dimensions</dt>
                  <dd className="text-right font-mono-tabular font-medium text-white">
                    {spec.hasValidDimensions
                      ? `${form.width} × ${form.height} ${form.unit}`
                      : 'Invalid / pending'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A7A9AC]">Calculated Area</dt>
                  <dd className="text-right font-mono-tabular font-medium text-white">
                    {spec.areaSqFt !== null ? `${spec.areaSqFt} sq.ft` : '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A7A9AC]">Material &amp; Finish</dt>
                  <dd className="text-right font-medium text-white">
                    {form.material} · {form.finish}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A7A9AC]">Lighting</dt>
                  <dd className="text-right font-medium text-white">{form.lighting}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A7A9AC]">Installation</dt>
                  <dd className="text-right font-medium text-white">{form.installation}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A7A9AC]">Sign Text</dt>
                  <dd className="text-right font-medium text-white">
                    {form.signText.trim() || 'Not entered'}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 rounded-lg border border-[#F47735]/40 bg-[#292B2E] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#A7A9AC]">Estimated Price</span>
                  <span className="font-display text-base font-bold text-[#F47735]">
                    {spec.quotationStatus === 'estimated' && spec.estimatedAmountPkr !== null
                      ? `PKR ${spec.estimatedAmountPkr.toLocaleString()}`
                      : 'Quotation required'}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#C8CACD]">
                  Final price depends on material gauge, lighting specification, fabrication
                  complexity, and site installation requirements. Submit your configuration via
                  WhatsApp to receive an official quotation.
                </p>
              </div>
            </div>

            {/* G. Larger / Complex Sign Secondary CTA */}
            <div className="rounded-xl border border-[#202124]/15 bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#202124]">
                NEED A LARGER OR COMPLEX SIGN?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A4D52]">
                For building facades exceeding 5 ft per side, multi-sign commercial rollouts, or
                custom structural mounting, contact our team directly.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={largeSignWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#202124] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#F47735]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex min-h-[40px] items-center rounded-md border border-[#202124]/20 px-4 py-2 text-xs font-semibold text-[#202124] hover:border-[#202124]"
                >
                  Contact Page
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
