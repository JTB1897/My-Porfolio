export interface SummaryArea {
  readonly title: string;
  readonly description: string;
}

export interface SkillCategory {
  readonly name: string;
  readonly skills: readonly string[];
}

export interface CaseStudy {
  readonly name: string;
  readonly date: string;
  readonly summary: string;
  readonly context: string;
  readonly responsibilities: readonly string[];
  readonly deliverables: readonly string[];
  readonly technologies: readonly string[];
}

export interface ExperienceHighlight {
  readonly title: string;
  readonly accomplishments: readonly string[];
}

export interface Service {
  readonly title: string;
  readonly description: string;
}

export interface Contact {
  readonly label: string;
  readonly value: string;
  readonly link: string;
}
