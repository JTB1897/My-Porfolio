import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  CaseStudy,
  Contact,
  ExperienceHighlight,
  Service,
  SkillCategory,
  SummaryArea,
} from './portfolio.models';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly summaryAreas: readonly SummaryArea[] = [
    {
      title: 'Build',
      description: 'Application services, APIs, databases, and hosting environments.',
    },
    {
      title: 'Operate',
      description: 'Monitoring, issue diagnosis, production support, and release validation.',
    },
    {
      title: 'Improve',
      description: 'Automation, performance tuning, repeatable delivery, and documentation.',
    },
  ];

  protected readonly skillCategories: readonly SkillCategory[] = [
    {
      name: 'Cloud & Operations',
      skills: [
        'AWS alarm monitoring',
        'Production environment support',
        'Azure-focused migration planning',
      ],
    },
    {
      name: 'Hosting & Delivery',
      skills: [
        'IIS deployments',
        'UAT and Pre-UAT releases',
        'Git coordination',
        'Deployment coordination',
      ],
    },
    {
      name: 'Reliability',
      skills: [
        'Troubleshooting',
        'Monitoring concepts',
        'Incident-oriented investigation',
        'Production fixes',
      ],
    },
    {
      name: 'Data Platforms',
      skills: [
        'Microsoft SQL Server',
        'MySQL',
        'PL/SQL',
        'Stored procedures',
        'Triggers',
        'Indexes',
        'Database optimization',
      ],
    },
    {
      name: 'Application Services',
      skills: [
        'C#',
        '.NET',
        'ASP.NET Core',
        'ASP.NET MVC',
        'Web API',
        'REST services',
        'Kafka integration',
      ],
    },
    {
      name: 'Automation & Quality',
      skills: [
        'Selenium',
        'xUnit',
        'NUnit',
        'Testing utilities',
        'Repeatable validation',
      ],
    },
  ];

  protected readonly caseStudies: readonly CaseStudy[] = [
    {
      name: 'Cloud Data Migration Planning & Validation',
      date: 'January 2026',
      summary:
        'Planned an enterprise application migration from a legacy cloud-hosting model to a modern virtual-machine-scale environment.',
      context:
        'Multiple application services required a structured approach for moving table and blob data while protecting production availability.',
      responsibilities: [
        'Prepared a migration strategy using Azure Data Factory concepts.',
        'Documented service dependencies, migration options, constraints, and validation points.',
        'Analyzed concurrency behavior and identified risks and rollback considerations.',
        'Used certificate-environment testing findings to inform production planning.',
      ],
      deliverables: [
        'Executive summary and pipeline architecture',
        'Per-service data assessment',
        'Migration option comparison and risk register',
        'Monitoring checkpoints and decision blockers',
      ],
      technologies: [
        'Azure Data Factory',
        'Azure Table Storage',
        'Azure Blob Storage',
        'Parallel copy planning',
        'Environment comparison',
        'Cutover risk analysis',
      ],
    },
    {
      name: 'Agentic Engineering for Development & Operations',
      date: 'August 2026',
      summary:
        'Presented practical ways AI-assisted engineering can support development, technical support, operations, and knowledge sharing.',
      context:
        'The work translated emerging agent capabilities into governed workflows across the software delivery and support lifecycle.',
      responsibilities: [
        'Presented workflows for code discovery, implementation, test generation, and pull request preparation.',
        'Covered ticket triage, root-cause assistance, incident summaries, and alert analysis.',
        'Demonstrated runbook assistance, status reporting, and documentation retrieval.',
        'Emphasized human approval before production fixes and operational actions.',
      ],
      deliverables: [
        'Technical team presentation',
        'Development and operations workflow examples',
        'Human-in-the-loop governance guidance',
        'Documentation ownership and review principles',
      ],
      technologies: [
        'GitHub Copilot CLI',
        'Cloud coding tools',
        'Azure DevOps integrations',
        'APIs',
        'Repositories',
        'Portable skills and connectors',
      ],
    },
    {
      name: 'Engineering Work-Tracking Process Map',
      date: 'August 2026',
      summary:
        'Created an end-to-end process map connecting work intake, planning, implementation, review, testing, deployment, monitoring, and closure.',
      context:
        'The process improves traceability from request through production instead of relying on disconnected conversations and documents.',
      responsibilities: [
        'Mapped intake, analysis, prioritization, and development readiness.',
        'Connected implementation with pull request review and testing evidence.',
        'Defined release preparation, production deployment, and validation activities.',
        'Included documentation, metrics, monitoring, and formal closure.',
      ],
      deliverables: [
        'Controlled change workflow',
        'Requirements and approval traceability',
        'Deployment and monitoring checkpoints',
        'Final documentation and closure model',
      ],
      technologies: [
        'Application deployments',
        'Environment changes',
        'Migration initiatives',
        'Operational improvements',
        'Service-support work',
      ],
    },
  ];

  protected readonly experienceHighlights: readonly ExperienceHighlight[] = [
    {
      title: 'Production Cloud Monitoring',
      accomplishments: [
        'Monitored AWS alarms and production environments.',
        'Supported troubleshooting and application fixes.',
      ],
    },
    {
      title: 'Application Hosting',
      accomplishments: [
        'Deployed UAT and Pre-UAT systems through IIS.',
        'Supported application releases and environment validation.',
      ],
    },
    {
      title: 'API & Integration Services',
      accomplishments: [
        'Built C#/.NET backend services and REST APIs.',
        'Built a Kafka-based email-processing solution.',
      ],
    },
    {
      title: 'Database Engineering',
      accomplishments: [
        'Created stored procedures, triggers, functions, and indexes.',
        'Optimized SQL queries across production applications.',
      ],
    },
    {
      title: 'Quality Automation',
      accomplishments: [
        'Built and maintained Selenium automation scripts and testing tools.',
        'Supported regression and operational support workflows.',
      ],
    },
    {
      title: 'Operational Dashboards',
      accomplishments: [
        'Developed analytics dashboards using Pyramid and Bold BI.',
        'Improved operational visibility and reporting.',
      ],
    },
  ];

  protected readonly services: readonly Service[] = [
    {
      title: 'Hosting Foundation',
      description: 'Define and document the application and cloud hosting foundation.',
    },
    {
      title: 'Repeatable Delivery',
      description:
        'Set up deployment and environment-management practices that teams can operate consistently.',
    },
    {
      title: 'Application Services',
      description:
        'Build and support APIs, databases, business applications, and service integrations.',
    },
    {
      title: 'Reliable Operations',
      description:
        'Establish monitoring, troubleshooting, validation, and production-support workflows.',
    },
    {
      title: 'Operational Automation',
      description: 'Automate testing, releases, operational checks, and reporting.',
    },
    {
      title: 'Technical Documentation',
      description:
        'Create process maps, runbooks, change records, and durable operational guidance.',
    },
  ];

  protected readonly contacts: readonly Contact[] = [
    {
      label: 'Email',
      value: 'bermudezjerosamie18@gmail.com',
      link: 'mailto:bermudezjerosamie18@gmail.com',
    },
    {
      label: 'Phone',
      value: '09993018761',
      link: 'tel:09993018761',
    },
  ];
}
