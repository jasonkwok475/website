// Every topic here becomes a filter on the projects page.
export const TOPICS = [
  'Robotics',
  'Computer vision',
  'Machine learning',
  'Controls',
  'Mechanical design',
  'Energy',
  'Materials',
  'Biomedical',
  'Software',
] as const;

export const PROJECT_TYPES = ['research', 'engineering', 'prototype'] as const;

export type Topic = (typeof TOPICS)[number];
export type ProjectType = (typeof PROJECT_TYPES)[number];

export const TYPE_LABELS: Record<ProjectType, string> = {
  research: 'Research',
  engineering: 'Engineering systems',
  prototype: 'Prototypes',
};
