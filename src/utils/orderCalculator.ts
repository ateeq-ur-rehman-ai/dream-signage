import type {
  DimensionUnit,
  FinishOption,
  InstallationOption,
  LightingOption,
  MaterialOption,
  OrderFormState,
  SignageTypeOption,
} from '../types';
import { BUSINESS_INFO } from '../data/siteContent';

export const SIGNAGE_TYPE_OPTIONS: SignageTypeOption[] = [
  '3D LED Sign Board',
  '3D Acrylic Letters',
  'ACP Sign Board',
  'Stainless Steel / Metal Letters',
  'Front-Lit Signage',
  'Backlit / Halo-Lit Signage',
  'LED Neon Sign',
  'LED Light Box / Glow Sign',
  'Office / Reception Sign',
  'Outdoor / Building Signage',
  'Flex / Printed Sign Board',
  'Other / Custom Requirement',
];

export const MATERIAL_OPTIONS: MaterialOption[] = [
  'Acrylic',
  'Stainless Steel',
  'Aluminium / Metal',
  'ACP Panel',
  'Other / Discuss with Team',
];

export const INSTALLATION_OPTIONS: InstallationOption[] = [
  'Installation Required',
  'Supply Only',
  'Discuss with Team',
];

export const MAX_SIDE_FEET = 5;
export const MAX_SIDE_INCHES = 60;

/**
 * Configurable quotation pricing schema.
 * Left null until Dream Signage supplies verified per-sq-ft rates, material multipliers,
 * lighting surcharges, and installation fee rules. Never invent prices.
 */
export interface PricingRateTable {
  currency: 'PKR';
  baseRatePerSqFt: Partial<Record<SignageTypeOption, number>>;
  lightingAddPerSqFt: Partial<Record<LightingOption, number>>;
  installationFlatOrPerSqFt: number | null;
}

export const VERIFIED_PRICING_CONFIG: PricingRateTable | null = null;

export function getCompatibleFinishes(material: MaterialOption): FinishOption[] {
  switch (material) {
    case 'Acrylic':
      return ['Gloss Finish', 'Matte Finish', 'Discuss with Team'];
    case 'Stainless Steel':
      return ['Brushed Metallic', 'Mirror Metallic', 'Matte Finish', 'Discuss with Team'];
    case 'Aluminium / Metal':
      return ['Brushed Metallic', 'Satin / Powder-Coated', 'Matte Finish', 'Discuss with Team'];
    case 'ACP Panel':
      return ['Matte Finish', 'Gloss Finish', 'Brushed Metallic', 'Discuss with Team'];
    case 'Other / Discuss with Team':
    default:
      return ['Discuss with Team'];
  }
}

export function getCompatibleLighting(signageType: SignageTypeOption): LightingOption[] {
  switch (signageType) {
    case 'LED Neon Sign':
      return ['Neon-Style LED', 'Not Sure — Recommend for Me'];
    case 'Front-Lit Signage':
      return ['Front-Lit LED', 'Not Sure — Recommend for Me'];
    case 'Backlit / Halo-Lit Signage':
      return ['Backlit / Halo-Lit', 'Not Sure — Recommend for Me'];
    case 'LED Light Box / Glow Sign':
      return ['Front-Lit LED', 'Backlit / Halo-Lit', 'Not Sure — Recommend for Me'];
    case 'Flex / Printed Sign Board':
      return ['Front-Lit LED', 'Non-Illuminated', 'Not Sure — Recommend for Me'];
    case 'Stainless Steel / Metal Letters':
      return ['Backlit / Halo-Lit', 'Front-Lit LED', 'Non-Illuminated', 'Not Sure — Recommend for Me'];
    case '3D Acrylic Letters':
    case 'Office / Reception Sign':
      return [
        'Front-Lit LED',
        'Backlit / Halo-Lit',
        'Non-Illuminated',
        'Not Sure — Recommend for Me',
      ];
    case '3D LED Sign Board':
      return ['Front-Lit LED', 'Backlit / Halo-Lit', 'Neon-Style LED', 'Not Sure — Recommend for Me'];
    default:
      return [
        'Front-Lit LED',
        'Backlit / Halo-Lit',
        'Non-Illuminated',
        'Neon-Style LED',
        'Not Sure — Recommend for Me',
      ];
  }
}

export function convertDimensionValue(
  rawValue: string,
  fromUnit: DimensionUnit,
  toUnit: DimensionUnit
): string {
  if (fromUnit === toUnit) return rawValue;
  const trimmed = rawValue.trim();
  if (!trimmed) return '';
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) return rawValue;

  const converted = fromUnit === 'ft' ? num * 12 : num / 12;
  const rounded = Math.round(converted * 100) / 100;
  return String(rounded);
}

export interface DimensionValidation {
  isValid: boolean;
  exceedsMax: boolean;
  error: string | null;
  feetValue: number | null;
  inchesValue: number | null;
}

export function validateSingleDimension(
  rawValue: string,
  unit: DimensionUnit,
  label: 'Width' | 'Height'
): DimensionValidation {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return {
      isValid: false,
      exceedsMax: false,
      error: `${label} is required.`,
      feetValue: null,
      inchesValue: null,
    };
  }

  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return {
      isValid: false,
      exceedsMax: false,
      error: `${label} must be a positive number greater than zero.`,
      feetValue: null,
      inchesValue: null,
    };
  }

  const feetValue = unit === 'ft' ? numeric : numeric / 12;
  const inchesValue = unit === 'in' ? numeric : numeric * 12;
  const maxForUnit = unit === 'ft' ? MAX_SIDE_FEET : MAX_SIDE_INCHES;
  const unitName = unit === 'ft' ? 'ft' : 'in';

  if (feetValue > MAX_SIDE_FEET + 1e-6) {
    return {
      isValid: false,
      exceedsMax: true,
      error: `${label} exceeds the maximum supported ${MAX_SIDE_FEET} ft (${MAX_SIDE_INCHES} in) per side. Maximum allowed: ${maxForUnit} ${unitName}.`,
      feetValue,
      inchesValue,
    };
  }

  return {
    isValid: true,
    exceedsMax: false,
    error: null,
    feetValue,
    inchesValue,
  };
}

export interface CalculatedSpecification {
  widthValid: DimensionValidation;
  heightValid: DimensionValidation;
  hasValidDimensions: boolean;
  exceedsMaxDimensions: boolean;
  areaSqFt: number | null;
  areaSqIn: number | null;
  quotationStatus: 'quotation_required' | 'estimated';
  estimatedAmountPkr: number | null;
}

export function calculateSpecification(state: OrderFormState): CalculatedSpecification {
  const widthValid = validateSingleDimension(state.width, state.unit, 'Width');
  const heightValid = validateSingleDimension(state.height, state.unit, 'Height');

  const hasValidDimensions = widthValid.isValid && heightValid.isValid;
  const exceedsMaxDimensions = widthValid.exceedsMax || heightValid.exceedsMax;

  let areaSqFt: number | null = null;
  let areaSqIn: number | null = null;

  if (
    hasValidDimensions &&
    widthValid.feetValue !== null &&
    heightValid.feetValue !== null &&
    widthValid.inchesValue !== null &&
    heightValid.inchesValue !== null
  ) {
    areaSqFt = Math.round(widthValid.feetValue * heightValid.feetValue * 100) / 100;
    areaSqIn = Math.round(widthValid.inchesValue * heightValid.inchesValue * 100) / 100;
  }

  if (VERIFIED_PRICING_CONFIG && areaSqFt !== null) {
    const baseRate = VERIFIED_PRICING_CONFIG.baseRatePerSqFt[state.signageType];
    if (typeof baseRate === 'number') {
      const lightingRate = VERIFIED_PRICING_CONFIG.lightingAddPerSqFt[state.lighting] ?? 0;
      const estimatedAmountPkr = Math.round(areaSqFt * (baseRate + lightingRate));
      return {
        widthValid,
        heightValid,
        hasValidDimensions,
        exceedsMaxDimensions,
        areaSqFt,
        areaSqIn,
        quotationStatus: 'estimated',
        estimatedAmountPkr,
      };
    }
  }

  return {
    widthValid,
    heightValid,
    hasValidDimensions,
    exceedsMaxDimensions,
    areaSqFt,
    areaSqIn,
    quotationStatus: 'quotation_required',
    estimatedAmountPkr: null,
  };
}

export interface OrderValidationErrors {
  width?: string;
  height?: string;
  installationArea?: string;
  brandName?: string;
  signText?: string;
  customerName?: string;
  contactNumber?: string;
  cityArea?: string;
  acknowledgeIllustrative?: string;
}

export function validateOrderForm(state: OrderFormState): OrderValidationErrors {
  const errors: OrderValidationErrors = {};
  const widthCheck = validateSingleDimension(state.width, state.unit, 'Width');
  const heightCheck = validateSingleDimension(state.height, state.unit, 'Height');

  if (!widthCheck.isValid && widthCheck.error) {
    errors.width = widthCheck.error;
  }
  if (!heightCheck.isValid && heightCheck.error) {
    errors.height = heightCheck.error;
  }
  if (state.installation === 'Installation Required' && !state.installationArea.trim()) {
    errors.installationArea = 'Please enter the installation city or area.';
  }
  if (!state.brandName.trim()) {
    errors.brandName = 'Please enter your business or brand name.';
  }
  if (!state.signText.trim()) {
    errors.signText = 'Please enter the required text for the signage.';
  }
  if (!state.customerName.trim()) {
    errors.customerName = 'Please enter your full name.';
  }
  const phoneDigits = state.contactNumber.replace(/\D/g, '');
  if (!state.contactNumber.trim() || phoneDigits.length < 7) {
    errors.contactNumber = 'Please enter a valid contact number.';
  }
  if (!state.cityArea.trim()) {
    errors.cityArea = 'Please enter your city or area.';
  }
  if (!state.acknowledgeIllustrative) {
    errors.acknowledgeIllustrative =
      'Please acknowledge that the preview is illustrative and final quotation and design require confirmation.';
  }

  return errors;
}

export function formatWhatsAppOrderMessage(state: OrderFormState): string {
  const unitLabel = state.unit === 'ft' ? 'ft' : 'in';
  const lines: string[] = [
    'Hello Dream Signage,',
    '',
    'I would like to request a quotation for customized signage.',
    '',
    `Customer Name: ${state.customerName.trim()}`,
    `Contact Number: ${state.contactNumber.trim()}`,
  ];

  const effectiveBusinessName =
    state.customerBusinessName.trim() || state.brandName.trim();
  if (effectiveBusinessName) {
    lines.push(`Business Name: ${effectiveBusinessName}`);
  }

  lines.push(`Signage Type: ${state.signageType}`);
  lines.push(`Width: ${state.width.trim()} ${unitLabel}`);
  lines.push(`Height: ${state.height.trim()} ${unitLabel}`);
  lines.push(`Material: ${state.material}`);
  lines.push(`Finish: ${state.finish}`);
  lines.push(`Lighting: ${state.lighting}`);
  lines.push(`Installation: ${state.installation}`);

  const areaForInstall =
    state.installation === 'Installation Required'
      ? state.installationArea.trim() || state.cityArea.trim()
      : state.cityArea.trim();
  if (areaForInstall) {
    lines.push(`Installation Area: ${areaForInstall}`);
  }

  lines.push(`Required Text: ${state.signText.trim()}`);

  if (state.preferredColor.trim()) {
    lines.push(`Preferred Color / Finish: ${state.preferredColor.trim()}`);
  }
  if (state.intendedLocation.trim()) {
    lines.push(`Intended Location: ${state.intendedLocation.trim()}`);
  }

  const combinedNotes = [
    state.additionalRequirements.trim(),
    state.customerNotes.trim(),
  ]
    .filter(Boolean)
    .join(' | ');

  if (combinedNotes) {
    lines.push(`Additional Requirements: ${combinedNotes}`);
  }

  if (state.referenceImageName.trim()) {
    lines.push(
      `Reference Image: I have a reference image (${state.referenceImageName.trim()}) that I will attach in this WhatsApp chat.`
    );
  }

  lines.push('');
  lines.push('Please review my requirements and share a quotation.');
  lines.push('');
  lines.push('Thank you.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
