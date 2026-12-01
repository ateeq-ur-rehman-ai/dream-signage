export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/work'
  | '/clients'
  | '/order'
  | '/contact';

export interface NavItem {
  label: string;
  path: PageRoute;
  isPrimaryCta?: boolean;
  title: string;
  description: string;
}

export type WorkCategoryId =
  | 'all'
  | '3d-led-sign-boards'
  | '3d-acrylic-letters'
  | 'acp-sign-boards'
  | 'stainless-steel-metal-letters'
  | 'led-neon-signs'
  | 'backlit-front-lit-signs'
  | 'led-light-boxes-glow-signs'
  | 'office-reception-signs'
  | 'outdoor-building-signage'
  | 'flex-printed-sign-boards';

export interface WorkCategory {
  id: Exclude<WorkCategoryId, 'all'>;
  name: string;
  shortDescription: string;
  featuredOnHome?: boolean;
}

export interface WorkShowcaseItem {
  id: string;
  title: string;
  categoryId: Exclude<WorkCategoryId, 'all'>;
  categoryName: string;
  image?: string;
  imageAlt: string;
  specimenStyle?: 'backlit-halo' | 'lightbox-glow' | 'outdoor-building' | 'flex-printed';
  specimenLabel?: string;
  summary: string;
  typicalMaterials: string[];
  illuminationOptions: string[];
  recommendedOrderType: SignageTypeOption;
  aspectVariant: 'wide' | 'tall' | 'standard';
  isIllustrative: boolean;
}

export type ClientIndustry =
  | 'Food & Beverage'
  | 'Retail & Fashion'
  | 'Corporate & Banking'
  | 'FMCG & Healthcare'
  | 'Automotive, Energy & Logistics'
  | 'Defense & Institutions'
  | 'Tech, Media & Real Estate';

export interface ClientEntry {
  id: string;
  name: string;
  industry: ClientIndustry;
  logoPath: string;
  featuredOnHome?: boolean;
}

export type SignageTypeOption =
  | '3D LED Sign Board'
  | '3D Acrylic Letters'
  | 'ACP Sign Board'
  | 'Stainless Steel / Metal Letters'
  | 'Front-Lit Signage'
  | 'Backlit / Halo-Lit Signage'
  | 'LED Neon Sign'
  | 'LED Light Box / Glow Sign'
  | 'Office / Reception Sign'
  | 'Outdoor / Building Signage'
  | 'Flex / Printed Sign Board'
  | 'Other / Custom Requirement';

export type DimensionUnit = 'ft' | 'in';

export type MaterialOption =
  | 'Acrylic'
  | 'Stainless Steel'
  | 'Aluminium / Metal'
  | 'ACP Panel'
  | 'Other / Discuss with Team';

export type FinishOption =
  | 'Gloss Finish'
  | 'Matte Finish'
  | 'Brushed Metallic'
  | 'Mirror Metallic'
  | 'Satin / Powder-Coated'
  | 'Discuss with Team';

export type LightingOption =
  | 'Front-Lit LED'
  | 'Backlit / Halo-Lit'
  | 'Non-Illuminated'
  | 'Neon-Style LED'
  | 'Not Sure — Recommend for Me';

export type InstallationOption =
  | 'Installation Required'
  | 'Supply Only'
  | 'Discuss with Team';

export interface OrderFormState {
  signageType: SignageTypeOption;
  width: string;
  height: string;
  unit: DimensionUnit;
  material: MaterialOption;
  finish: FinishOption;
  lighting: LightingOption;
  installation: InstallationOption;
  installationArea: string;
  brandName: string;
  signText: string;
  preferredColor: string;
  intendedLocation: string;
  referenceImageName: string;
  additionalRequirements: string;
  customerName: string;
  contactNumber: string;
  customerBusinessName: string;
  cityArea: string;
  customerNotes: string;
  acknowledgeIllustrative: boolean;
}
