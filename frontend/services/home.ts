export interface StatItem {
  id: string;
  label: string;
  value: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  iconName: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  technologies: string[];
}

export interface BlogPostPreview {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  slug: string;
}

export const MOCK_STATS: StatItem[] = [
  {
    id: '1',
    label: 'Years Experience',
    value: '7+',
    description: 'Specializing in Cloud Architecture & DevOps Engineering',
  },
  {
    id: '2',
    label: 'Projects Delivered',
    value: '35+',
    description: 'Production microservices, K8s clusters, & IaC pipelines',
  },
  {
    id: '3',
    label: 'Core Technologies',
    value: '20+',
    description: 'AWS, GCP, Kubernetes, Terraform, Docker, Go, TypeScript',
  },
  {
    id: '4',
    label: 'Certifications',
    value: '4x',
    description: 'AWS Solutions Architect Professional, CKS, CKA, Terraform Certified',
  },
];

export const MOCK_SKILLS: SkillCategory[] = [
  {
    id: 'cloud',
    category: 'Cloud Infrastructure',
    iconName: 'Cloud',
    skills: ['AWS (EC2, EKS, S3, RDS, Lambda)', 'GCP (GKE, Cloud Run, BigQuery)', 'Azure Cloud', 'Multi-Cloud Architecture'],
  },
  {
    id: 'cicd',
    category: 'CI/CD & Release Engineering',
    iconName: 'GitBranch',
    skills: ['GitHub Actions', 'GitLab CI', 'Jenkins Pipelines', 'ArgoCD (GitOps)', 'Helm Charts'],
  },
  {
    id: 'containers',
    category: 'Containers & Orchestration',
    iconName: 'Box',
    skills: ['Kubernetes (EKS, GKE, Bare Metal)', 'Docker & Podman', 'Containerd', 'Istio Service Mesh'],
  },
  {
    id: 'iac',
    category: 'Infrastructure as Code',
    iconName: 'FileCode2',
    skills: ['Terraform & OpenTofu', 'AWS CDK', 'Pulumi (TypeScript)', 'Ansible Playbooks'],
  },
  {
    id: 'monitoring',
    category: 'Observability & Monitoring',
    iconName: 'Activity',
    skills: ['Prometheus & Grafana', 'OpenTelemetry (OTel)', 'Datadog', 'EFK / ELK Stack'],
  },
  {
    id: 'databases',
    category: 'Databases & Storage',
    iconName: 'Database',
    skills: ['PostgreSQL & CockroachDB', 'Redis Caching', 'MongoDB', 'AWS DynamoDB'],
  },
  {
    id: 'os',
    category: 'Operating Systems & Security',
    iconName: 'Terminal',
    skills: ['Linux Kernel Tuning (Ubuntu, RHEL)', 'Bash / Shell Scripting', 'HashiCorp Vault', 'Trivy & Falco Security'],
  },
];

export const MOCK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'Vercel / Cloud Infrastructure Team',
    role: 'Staff DevOps & Cloud Architect',
    duration: '2024 — Present',
    location: 'San Francisco, CA (Remote)',
    description: 'Architecting zero-downtime multi-region Kubernetes infrastructure handling 10B+ monthly HTTP requests. Reduced cloud spend by 32% via automated pod autoscaling and spot instance fleets.',
    technologies: ['Kubernetes', 'AWS', 'Terraform', 'Go', 'Prometheus', 'ArgoCD'],
  },
  {
    id: 'exp-2',
    company: 'Stripe Ecosystem',
    role: 'Senior Reliability & Infrastructure Engineer',
    duration: '2021 — 2024',
    location: 'New York, NY',
    description: 'Designed PCI-DSS compliant GitOps deployment pipelines and automated infrastructure provisioning for microservices processing millions in daily transactions.',
    technologies: ['AWS', 'Docker', 'Ansible', 'Datadog', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'exp-3',
    company: 'GitHub Cloud Systems',
    role: 'DevOps Systems Engineer',
    duration: '2019 — 2021',
    location: 'Austin, TX',
    description: 'Managed hybrid Kubernetes clusters, container registries, and automated CI/CD security scanning tools across 150+ developer repositories.',
    technologies: ['Linux', 'Kubernetes', 'Helm', 'Python', 'HashiCorp Vault', 'Docker'],
  },
];

export const MOCK_BLOG_POSTS: BlogPostPreview[] = [
  {
    id: 'blog-1',
    title: 'Architecting Production Multi-Region Kubernetes Clusters with Terraform',
    excerpt: 'Deep dive into zero-downtime blue/green K8s deployments, cross-region failover, and automated Helm releases.',
    date: 'Aug 04, 2026',
    readTime: '6 min read',
    category: 'Infrastructure',
    slug: 'architecting-multi-region-kubernetes',
  },
  {
    id: 'blog-2',
    title: 'GitOps Engineering: Continuous Delivery with ArgoCD & Sealed Secrets',
    excerpt: 'How to implement enterprise GitOps workflows, automated secret encryption, and immediate drift detection.',
    date: 'Jul 28, 2026',
    readTime: '8 min read',
    category: 'DevOps & CI/CD',
    slug: 'gitops-engineering-argocd-secrets',
  },
  {
    id: 'blog-3',
    title: 'High-Performance Observability: Prometheus Metrics & Grafana Dashboards',
    excerpt: 'Designing low-overhead telemetry pipelines with OpenTelemetry collector and real-time alert routing.',
    date: 'Jul 15, 2026',
    readTime: '5 min read',
    category: 'Observability',
    slug: 'high-performance-observability-grafana',
  },
];

/**
 * Service function fetching home page showcase data.
 * Ready to be connected to backend APIs.
 */
export async function getHomePageData() {
  // Simulating network latency for async API compatibility
  return {
    stats: MOCK_STATS,
    skills: MOCK_SKILLS,
    experience: MOCK_EXPERIENCE,
    posts: MOCK_BLOG_POSTS,
  };
}
