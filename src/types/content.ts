import type { IconType } from 'react-icons';

export type CaseStudy = {
  title: string;
  category: string;
  cover: string;
  problem: string;
  solution: string;
  technologies: string[];
  results: string[];
};

export type Service = {
  title: string;
  description: string;
  icon: IconType;
};

export type Metric = {
  value: string;
  label: string;
  detail: string;
};
