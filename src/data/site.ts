/**
 * Darpin: central site data.
 *
 * This is the single source of truth for company details, navigation, and
 * contracting credentials. See README.md ("Updating content") for guidance.
 *
 * Rules for this file:
 *  - Do not add a credential, certification, award, customer, or past
 *    performance claim unless it has been verified and documented.
 *  - Credentials below default to `null`. A `null` value hides the item
 *    everywhere on the site automatically.
 */

export const company = {
  name: "Darpin",
  legalName: "Darpin", // Update to the full registered legal entity name.
  domain: "darpin.io",
  url: "https://darpin.io",
  tagline: "Engineering for the Mission.",
  description:
    "Darpin builds secure, resilient, and modern technology solutions for defense, intelligence, and federal government environments.",
  /**
   * Public contact address. Make sure this mailbox exists before launch.
   * Set to `null` to hide the address and show only the contact guidance.
   */
  email: "contact@darpin.io" as string | null,
  location: null as string | null, // e.g. "Los Angeles, California"
} as const;

/**
 * Contracting credentials.
 *
 * Every value is `null` until verified. Fill in a value only when the
 * registration or status is active and documentable. Items with a `null`
 * value are not rendered.
 */
export interface Credentials {
  uei: string | null;
  cageCode: string | null;
  samStatus: string | null;
  primaryNaics: { code: string; title: string }[];
  facilityClearance: string | null;
  smallBusinessStatuses: string[];
  capabilityStatementUrl: string | null;
}

export const credentials: Credentials = {
  uei: null,
  cageCode: null,
  samStatus: null,
  primaryNaics: [],
  facilityClearance: null,
  smallBusinessStatuses: [],
  capabilityStatementUrl: null, // e.g. "/documents/darpin-capability-statement.pdf"
};

export const hasAnyCredential =
  !!credentials.uei ||
  !!credentials.cageCode ||
  !!credentials.samStatus ||
  credentials.primaryNaics.length > 0 ||
  !!credentials.facilityClearance ||
  credentials.smallBusinessStatuses.length > 0;

export interface NavItem {
  label: string;
  href: string;
}

export const navigation: NavItem[] = [
  { label: "Capabilities", href: "/capabilities" },
  { label: "Mission Areas", href: "/mission-areas" },
  { label: "About", href: "/about" },
  { label: "Contracting", href: "/contracting" },
];

export const footerNavigation: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Capabilities",
    items: [
      { label: "Data Engineering & Intelligence", href: "/capabilities/data-engineering" },
      { label: "Cloud & Platform Engineering", href: "/capabilities/cloud-platform" },
      { label: "Software & Systems Engineering", href: "/capabilities/software-systems" },
      { label: "DevSecOps & Cyber Resilience", href: "/capabilities/devsecops" },
      { label: "AI & Applied Analytics", href: "/capabilities/ai-analytics" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Mission Areas", href: "/mission-areas" },
      { label: "Contracting", href: "/contracting" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export interface Capability {
  slug: string;
  index: string;
  title: string;
  short: string;
  summary: string;
  /** Short statement of the problem this discipline addresses. */
  problem: string;
  offerings: { title: string; body: string }[];
  outcomes: string[];
  practices: string[];
}

export const capabilities: Capability[] = [
  {
    slug: "data-engineering",
    index: "01",
    title: "Data Engineering & Intelligence",
    short: "Data Engineering",
    summary:
      "Data platforms and pipelines that make mission data usable across systems, organizations, and classification boundaries of responsibility.",
    problem:
      "Mission data is frequently locked inside stovepiped systems, inconsistent formats, and undocumented interfaces. Decision-makers cannot act on what they cannot reliably reach.",
    offerings: [
      {
        title: "Enterprise data platforms",
        body: "Design and implementation of governed storage, processing, and serving layers sized to the operational environment, from cloud to disconnected deployments.",
      },
      {
        title: "Distributed data processing",
        body: "Batch and stream processing architectures built for volume, fault tolerance, and reproducible results.",
      },
      {
        title: "Integration and interoperability",
        body: "Interface and schema work that connects existing systems through open standards instead of one-off point-to-point links.",
      },
      {
        title: "Real-time data pipelines",
        body: "Event-driven ingestion and delivery with defined latency, ordering, and delivery guarantees.",
      },
      {
        title: "Data governance and architecture",
        body: "Lineage, cataloging, access policy, and quality controls designed into the platform rather than layered on afterward.",
      },
      {
        title: "Operational analytics and modernization",
        body: "Analytics tied to operational questions, and phased migration of legacy data stores to maintainable platforms.",
      },
    ],
    outcomes: [
      "Authoritative data that multiple organizations can trust and reuse",
      "Reduced manual reconciliation and reporting effort",
      "Interfaces documented and testable, not tribal knowledge",
    ],
    practices: [
      "Open data formats and documented schemas",
      "Lineage and provenance captured by default",
      "Pipelines defined as code and tested in CI",
    ],
  },
  {
    slug: "cloud-platform",
    index: "02",
    title: "Cloud & Platform Engineering",
    short: "Cloud & Platform",
    summary:
      "Cloud-native, hybrid, and edge platforms that give mission teams a consistent, automated foundation to build and operate on.",
    problem:
      "Programs often inherit hand-built environments that are difficult to reproduce, patch, or move. Every new deployment becomes a bespoke integration effort.",
    offerings: [
      {
        title: "Kubernetes and container orchestration",
        body: "Cluster design, workload standards, and lifecycle management for container platforms in connected and constrained environments.",
      },
      {
        title: "Cloud-native architecture",
        body: "Service design for portability, horizontal scale, and failure isolation across commercial and government cloud regions.",
      },
      {
        title: "Hybrid and on-premises infrastructure",
        body: "Platforms that run consistently in the data center, in the cloud, and across the boundary between them.",
      },
      {
        title: "Infrastructure as Code",
        body: "Environments declared, versioned, reviewed, and rebuilt from source, so configuration is auditable and repeatable.",
      },
      {
        title: "Platform engineering",
        body: "Internal developer platforms and golden paths that let mission teams ship without rebuilding the toolchain.",
      },
      {
        title: "Edge computing and modernization",
        body: "Compute at the point of need, with managed fleets, intermittent connectivity, and staged infrastructure modernization.",
      },
    ],
    outcomes: [
      "Environments that can be rebuilt from source on demand",
      "Faster, lower-risk onboarding of new mission applications",
      "Workloads that move between environments without rewrites",
    ],
    practices: [
      "Everything declarative, versioned, and peer-reviewed",
      "Portable by default; provider-specific services used deliberately",
      "Operational runbooks written alongside the platform",
    ],
  },
  {
    slug: "software-systems",
    index: "03",
    title: "Software & Systems Engineering",
    short: "Software & Systems",
    summary:
      "Mission-support software and system integration, engineered for maintainability over the long life of government programs.",
    problem:
      "Government systems outlive their original teams and technology choices. Software that cannot be understood, tested, and changed becomes a liability.",
    offerings: [
      {
        title: "Distributed systems",
        body: "Services designed with explicit consistency, failure, and scaling behavior rather than assumptions.",
      },
      {
        title: "Mission-support applications",
        body: "Application development grounded in operator workflows and the constraints of the deployment environment.",
      },
      {
        title: "API development and integration",
        body: "Well-versioned, documented APIs and the integration work needed to connect them to existing systems.",
      },
      {
        title: "Enterprise software architecture",
        body: "Architecture decisions recorded, reviewed, and revisited, with attention to coupling and long-term cost.",
      },
      {
        title: "Legacy system modernization",
        body: "Incremental replacement and encapsulation of aging systems, preserving behavior while reducing risk.",
      },
      {
        title: "Systems integration and automation",
        body: "End-to-end integration testing and engineering automation that removes repetitive manual steps.",
      },
    ],
    outcomes: [
      "Software that new engineers can read, test, and extend",
      "Integration risk surfaced early through automated testing",
      "Modernization delivered in stages, without big-bang cutovers",
    ],
    practices: [
      "Modular design with explicit interface boundaries",
      "Automated tests as a condition of merge",
      "Architecture decision records kept with the code",
    ],
  },
  {
    slug: "devsecops",
    index: "04",
    title: "DevSecOps & Cyber Resilience",
    short: "DevSecOps",
    summary:
      "Secure delivery pipelines and resilient operations, so systems ship quickly and keep working under stress.",
    problem:
      "Security added at the end of a program is expensive and incomplete. Systems that cannot be observed or recovered fail in ways that are hard to diagnose.",
    offerings: [
      {
        title: "Secure software delivery and CI/CD",
        body: "Pipelines that build, test, scan, sign, and promote software with an auditable record of every step.",
      },
      {
        title: "Infrastructure security",
        body: "Hardened baselines, least-privilege access, and segmentation applied consistently through automation.",
      },
      {
        title: "Software supply chain security",
        body: "Dependency governance, provenance, and software bills of materials as a routine part of the build.",
      },
      {
        title: "Observability and monitoring",
        body: "Metrics, logs, and traces designed so operators can answer what is happening and why.",
      },
      {
        title: "Site reliability engineering",
        body: "Service-level objectives, incident practice, and capacity planning applied to mission-critical services.",
      },
      {
        title: "Resilient system architecture",
        body: "Designs that degrade gracefully, recover predictably, and are exercised before they are needed.",
      },
    ],
    outcomes: [
      "Security evidence generated continuously, not assembled at review time",
      "Shorter detection and recovery times when failures occur",
      "A clear record of what is running and where it came from",
    ],
    practices: [
      "Security controls expressed as code and tested in the pipeline",
      "Least privilege and defense in depth as defaults",
      "Failure rehearsed through game days and recovery testing",
    ],
  },
  {
    slug: "ai-analytics",
    index: "05",
    title: "AI & Applied Analytics",
    short: "AI & Analytics",
    summary:
      "Machine learning infrastructure and decision-support analytics, engineered with the same rigor as any other production system.",
    problem:
      "Models that cannot be reproduced, monitored, or explained are hard to trust in operational settings. Most AI risk is an engineering and governance problem.",
    offerings: [
      {
        title: "Machine learning infrastructure",
        body: "Training, evaluation, and serving infrastructure that is reproducible and sized to the environment.",
      },
      {
        title: "MLOps",
        body: "Versioned data, models, and experiments, with automated promotion and monitoring in production.",
      },
      {
        title: "AI-enabled decision support",
        body: "Analytical tools that present evidence, uncertainty, and provenance so people remain accountable for decisions.",
      },
      {
        title: "AI integration",
        body: "Embedding models into existing systems and workflows with defined fallbacks and human oversight.",
      },
      {
        title: "Advanced analytics",
        body: "Statistical and geospatial analysis applied to operational questions, with methods documented and repeatable.",
      },
      {
        title: "Responsible AI engineering",
        body: "Evaluation, testing, and documentation practices that make model behavior and limits explicit.",
      },
    ],
    outcomes: [
      "Models that can be reproduced, audited, and rolled back",
      "Decision support with stated limits and clear provenance",
      "A human accountable for every consequential decision",
    ],
    practices: [
      "Data, code, and models versioned together",
      "Evaluation against defined acceptance criteria before deployment",
      "Monitoring for drift and degradation in production",
    ],
  },
];

export interface MissionArea {
  slug: string;
  title: string;
  challenge: string;
  approach: string;
  capabilities: string[];
}

export const missionAreas: MissionArea[] = [
  {
    slug: "digital-modernization",
    title: "Defense digital modernization",
    challenge:
      "Long-lived systems and fragmented toolchains slow delivery and raise sustainment cost.",
    approach:
      "Incremental modernization: encapsulate, replace, and retire in stages, with automation and open interfaces so each step lowers risk instead of adding it.",
    capabilities: ["Software & Systems", "Cloud & Platform", "DevSecOps"],
  },
  {
    slug: "mission-support-systems",
    title: "Mission-support systems",
    challenge:
      "Operators depend on applications that must stay available and understandable under pressure.",
    approach:
      "Applications designed around operator workflows, with observability and recovery engineered in from the first release.",
    capabilities: ["Software & Systems", "DevSecOps"],
  },
  {
    slug: "data-interoperability",
    title: "Enterprise data interoperability",
    challenge:
      "Organizations hold data in incompatible formats, so shared awareness depends on manual effort.",
    approach:
      "Open standards, documented schemas, and governed pipelines that let systems exchange data without bespoke integrations.",
    capabilities: ["Data Engineering", "Software & Systems"],
  },
  {
    slug: "operational-readiness",
    title: "Operational readiness",
    challenge:
      "Leaders need timely, trustworthy readiness information drawn from many sources.",
    approach:
      "Pipelines and analytics that consolidate source data, preserve provenance, and show how conclusions were reached.",
    capabilities: ["Data Engineering", "AI & Analytics"],
  },
  {
    slug: "resilient-infrastructure",
    title: "Resilient infrastructure",
    challenge:
      "Infrastructure must keep working through failure, degraded connectivity, and contested conditions.",
    approach:
      "Reproducible platforms, edge-capable architectures, and recovery procedures that are tested before they are needed.",
    capabilities: ["Cloud & Platform", "DevSecOps"],
  },
  {
    slug: "logistics-sustainment",
    title: "Logistics and sustainment technology",
    challenge:
      "Sustainment decisions rely on data spread across supply, maintenance, and financial systems.",
    approach:
      "Integrated data foundations and analytics that connect those sources and support planning with documented methods.",
    capabilities: ["Data Engineering", "AI & Analytics", "Software & Systems"],
  },
  {
    slug: "secure-information-environments",
    title: "Secure information environments",
    challenge:
      "Mission systems must be built and operated so that security is continuous and demonstrable.",
    approach:
      "Hardened, automated environments that generate security evidence continuously and minimize manual configuration.",
    capabilities: ["DevSecOps", "Cloud & Platform"],
  },
];

export const principles = [
  {
    title: "Engineering first",
    body: "Technical decisions are made by engineers, recorded, and open to review. We choose the sound option over the fashionable one.",
  },
  {
    title: "Security-conscious architecture",
    body: "Security is a design constraint from the first diagram, not a phase at the end of a schedule.",
  },
  {
    title: "Open standards and interoperability",
    body: "We favor documented, widely supported standards so systems can connect and be replaced without rework.",
  },
  {
    title: "Modular, maintainable systems",
    body: "Clear boundaries and honest simplicity, so the next team can understand, test, and change what we build.",
  },
  {
    title: "Technical accountability",
    body: "We state assumptions, limits, and risks plainly. If we do not know, we say so and find out.",
  },
  {
    title: "Operational resilience",
    body: "Systems are designed for failure: observable, recoverable, and exercised before they are needed.",
  },
  {
    title: "Automation and reproducibility",
    body: "Builds, environments, and results that can be regenerated from source. Manual steps are defects to be removed.",
  },
  {
    title: "Long-term sustainability",
    body: "We design for the life of the program, with attention to total cost of ownership over launch-day impressions.",
  },
  {
    title: "Reduced vendor lock-in",
    body: "Portable, standards-based designs that preserve the customer's options as requirements and markets change.",
  },
];
