export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  isFeatured: boolean;
  technologies: string[];
  category: string;
  starsCount: number;
  forksCount: number;
  githubUrl: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  architectureDiagramUrl?: string;
  coverImage: string;
  createdAt: string;
}

export interface ProjectFilterQuery {
  search?: string;
  technology?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedProjectsResponse {
  data: Project[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const MOCK_TECHNOLOGY_FILTERS = [
  'All',
  'Cloud',
  'AWS',
  'GCP',
  'Docker',
  'Kubernetes',
  'Terraform',
  'Ansible',
  'Jenkins',
  'GitHub Actions',
  'Linux',
] as const;

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Enterprise Portfolio Infrastructure & Design System',
    slug: 'enterprise-portfolio-platform',
    summary: 'Production Next.js 16 App Router platform with zero-downtime PostgreSQL Prisma backend, RBAC security, and TailwindCSS design tokens.',
    description: 'Complete high-scale software engineering portfolio suite featuring automated CI/CD pipelines, containerized Docker backend runtime, RESTful pagination APIs, and WCAG AAA accessible design system.',
    isFeatured: true,
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Linux', 'GitHub Actions'],
    category: 'Full-Stack & DevOps',
    starsCount: 142,
    forksCount: 28,
    githubUrl: 'https://github.com/shrinathb05/portfolio-website',
    liveUrl: 'https://portfolio.enterprise.local',
    caseStudyUrl: '#',
    architectureDiagramUrl: '#',
    coverImage: '/images/projects/portfolio-arch.png',
    createdAt: '2026-08-07',
  },
  {
    id: 'proj-2',
    title: 'Multi-Cloud GitOps Kubernetes Deployment Pipeline',
    slug: 'gitops-kubernetes-pipeline',
    summary: 'Automated ArgoCD and Terraform deployment pipeline provisioning EKS and GKE clusters with automated SSL cert management.',
    description: 'Declarative GitOps architecture orchestrating multi-cluster deployments across AWS EKS and GCP GKE. Includes automated vulnerability scanning with Trivy and HashiCorp Vault secret injection.',
    isFeatured: true,
    technologies: ['Kubernetes', 'AWS', 'GCP', 'Terraform', 'Docker', 'GitHub Actions'],
    category: 'Cloud Infrastructure',
    starsCount: 230,
    forksCount: 45,
    githubUrl: 'https://github.com/example/gitops-pipeline',
    liveUrl: 'https://gitops-demo.enterprise.local',
    caseStudyUrl: '#',
    architectureDiagramUrl: '#',
    coverImage: '/images/projects/gitops-pipeline.png',
    createdAt: '2026-07-20',
  },
  {
    id: 'proj-3',
    title: 'Real-Time Telemetry & Grafana Monitoring Hub',
    slug: 'telemetry-monitoring-hub',
    summary: 'Prometheus & Grafana observability platform monitoring 50+ microservices with OpenTelemetry Collector and PagerDuty routing.',
    description: 'Distributed tracing and log aggregation cluster built with Grafana Loki, Prometheus metrics scraper, and OpenTelemetry SDKs, supporting 10,000 requests per second telemetry ingestion.',
    isFeatured: true,
    technologies: ['Linux', 'Docker', 'Kubernetes', 'AWS', 'Jenkins'],
    category: 'Observability',
    starsCount: 185,
    forksCount: 34,
    githubUrl: 'https://github.com/example/telemetry-hub',
    liveUrl: 'https://grafana-demo.enterprise.local',
    caseStudyUrl: '#',
    architectureDiagramUrl: '#',
    coverImage: '/images/projects/telemetry-hub.png',
    createdAt: '2026-06-15',
  },
  {
    id: 'proj-4',
    title: 'Automated Zero-Trust Vault Secrets Rotator',
    slug: 'zero-trust-vault-rotator',
    summary: 'Golang daemon for automated HashiCorp Vault secret rotation and dynamic DB credential generation for production clusters.',
    description: 'Enterprise security automation utility that dynamically issues short-lived database credentials, rotates TLS certificates, and syncs encrypted secrets to Kubernetes Secret objects.',
    isFeatured: false,
    technologies: ['Ansible', 'Linux', 'Docker', 'AWS'],
    category: 'Security & Automation',
    starsCount: 98,
    forksCount: 12,
    githubUrl: 'https://github.com/example/vault-rotator',
    caseStudyUrl: '#',
    coverImage: '/images/projects/vault-rotator.png',
    createdAt: '2026-05-10',
  },
  {
    id: 'proj-5',
    title: 'High-Throughput Distributed Rate Limiter Service',
    slug: 'distributed-rate-limiter',
    summary: 'Redis sliding-window rate limiter middleware with sub-millisecond latency for high-traffic API gateways.',
    description: 'Resilient token bucket and sliding log rate limiter implemented in Go and Redis, capable of processing over 100,000 concurrent API requests with automated IP throttle protection.',
    isFeatured: false,
    technologies: ['Docker', 'AWS', 'Linux', 'Jenkins'],
    category: 'Backend Engineering',
    starsCount: 310,
    forksCount: 62,
    githubUrl: 'https://github.com/example/rate-limiter',
    liveUrl: 'https://api-gateway.enterprise.local',
    coverImage: '/images/projects/rate-limiter.png',
    createdAt: '2026-04-02',
  },
  {
    id: 'proj-6',
    title: 'Cloud Cost Optimization & Spot Fleet Autoscaler',
    slug: 'cloud-cost-autoscaler',
    summary: 'Automated AWS Spot Fleet management script reducing cloud compute expenses by 40% with zero interruption.',
    description: 'Custom Kubernetes autoscaling controller that evaluates workloads, provisions AWS Spot Instances dynamically, and safely drains nodes prior to cloud termination warnings.',
    isFeatured: false,
    technologies: ['Cloud', 'AWS', 'Terraform', 'Kubernetes', 'Linux'],
    category: 'FinOps & Infrastructure',
    starsCount: 175,
    forksCount: 39,
    githubUrl: 'https://github.com/example/cost-autoscaler',
    caseStudyUrl: '#',
    coverImage: '/images/projects/cost-autoscaler.png',
    createdAt: '2026-03-18',
  },
];

/**
 * Service function fetching projects with search, tech filtering, and pagination.
 * Structure matches the backend `/api/v1/projects` REST endpoint format.
 */
export async function getProjects(query: ProjectFilterQuery = {}): Promise<PaginatedProjectsResponse> {
  const { search = '', technology = 'All', page = 1, limit = 6 } = query;

  // Simulate network latency (300ms) for realistic UX and loading state testing
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = [...MOCK_PROJECTS];

  if (search.trim() !== '') {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.summary.toLowerCase().includes(term) ||
        p.technologies.some((t) => t.toLowerCase().includes(term))
    );
  }

  if (technology !== 'All') {
    filtered = filtered.filter((p) =>
      p.technologies.some((t) => t.toLowerCase() === technology.toLowerCase())
    );
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedData = filtered.slice(startIndex, startIndex + limit);

  return {
    data: paginatedData,
    meta: {
      total,
      page,
      limit,
      totalPages,
    },
  };
}

/**
 * Fetch featured projects for Home page preview section.
 */
export async function getFeaturedProjects(): Promise<Project[]> {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return MOCK_PROJECTS.filter((p) => p.isFeatured);
}
