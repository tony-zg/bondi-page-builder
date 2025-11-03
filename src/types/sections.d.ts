export interface HeroSectionType {
  type: 'hero';
  heading: string;
  subheading: string;
  image: string;
  cta?: {
    text: string;
    link: string;
  };
}

export interface TextBlockType {
  type: 'textBlock';
  heading: string;
  body: string;
}

export interface Feature {
  icon?: string;
  title: string;
  description: string;
}

export interface FeatureGridType {
  type: 'featureGrid';
  heading: string;
  features: Feature[];
}

export interface TestimonialItem {
  name: string;
  company: string;
  quote: string;
}

export interface TestimonialType {
  type: 'testimonial';
  heading: string;
  testimonials: TestimonialItem[];
}

export interface CtaBannerType {
  type: 'ctaBanner';
  heading: string;
  buttonText: string;
  link: string;
}

export type Section =
  | HeroSectionType
  | TextBlockType
  | FeatureGridType
  | TestimonialType
  | CtaBannerType;

export interface PageData {
  title: string;
  slug: string;
  sections: Section[];
}
