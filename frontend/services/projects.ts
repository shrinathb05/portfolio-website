import rawProjectsData from '@content/profile/projects.json';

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
  'Jenkins',
  'HCL DevOps',
  'Git',
  'GitHub',
  'AWS',
  'Docker',
  'Linux',
  'Bash Shell Scripting',
  'SQL',
  'Oracle',
  'PostgreSQL',
] as const;

export function getProjectsData(): Project[] {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('admin_projects_data');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch {
        // Fallback
      }
    }
  }
  return rawProjectsData as Project[];
}

export async function getProjects(query: ProjectFilterQuery = {}): Promise<PaginatedProjectsResponse> {
  const { search = '', technology = 'All', page = 1, limit = 6 } = query;

  await new Promise((resolve) => setTimeout(resolve, 50));

  const allProjects = getProjectsData();
  let filtered = [...allProjects];

  if (search.trim() !== '') {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        (p.summary && p.summary.toLowerCase().includes(term)) ||
        (p.description && p.description.toLowerCase().includes(term)) ||
        (p.technologies && p.technologies.some((t) => t.toLowerCase().includes(term)))
    );
  }

  if (technology !== 'All') {
    filtered = filtered.filter((p) =>
      p.technologies && p.technologies.some((t) => t.toLowerCase() === technology.toLowerCase())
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

export async function getFeaturedProjects(): Promise<Project[]> {
  const allProjects = getProjectsData();
  return allProjects.filter((p) => p.isFeatured);
}
