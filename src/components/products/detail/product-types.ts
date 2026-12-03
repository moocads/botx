export type ProductHighlight = {
  title: string;
  description?: string;
  icon: string;
};

export type ProductStat = {
  value: string;
  label: string;
};

export type ProductMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
};

export type ProductFeature = {
  eyebrow?: string;
  title: string;
  description: string;
  media: ProductMedia;
  stats?: ProductStat[];
  bullets?: string[];
};

export type ProductSpecification = [string, string];
