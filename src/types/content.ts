/** A live website we built: shown with a real homepage screenshot and a link. */
export type LiveProject = {
  title: string;
  slug: string; // image file prefix in /public/assets/work
  url: string;
  domain: string;
  category: string;
  client: string; // what the client business does
  built: string; // what ClavarTech built
  highlights: string[]; // features visible on the live site
  technologies: string[];
};

export type AppVisualKind = 'hrms' | 'crm' | 'retail' | 'quickcommerce';

/** An application we built (no public URL), shown with a code-drawn illustration. */
export type AppProject = {
  title: string;
  category: string;
  visual: AppVisualKind;
  description: string;
  features: string[];
  technologies?: string[];
};

export type ServiceMotif = 'web' | 'webapp' | 'mobile' | 'uiux' | 'software' | 'crm' | 'commerce';

export type Service = {
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  motif: ServiceMotif;
};

export type Fact = {
  value: string;
  label: string;
};
