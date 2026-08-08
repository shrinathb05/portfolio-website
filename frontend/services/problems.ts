import rawProblemsData from '@content/profile/problems.json';

export interface ProblemCaseStudy {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  technologies: string[];
  problem: string;
  context: string;
  investigation: string;
  rootCause: string;
  solution: string;
  implementation: string[];
  result: string;
  lessonsLearned: string[];
  relatedProjects?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProblemFilterQuery {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedProblemsResponse {
  data: ProblemCaseStudy[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const PROBLEMS_DATA: ProblemCaseStudy[] = rawProblemsData as ProblemCaseStudy[];

export async function getProblems(query: ProblemFilterQuery = {}): Promise<PaginatedProblemsResponse> {
  const { search = '', category = 'All', page = 1, limit = 6 } = query;

  await new Promise((resolve) => setTimeout(resolve, 150));

  let filtered = [...PROBLEMS_DATA];

  if (search.trim() !== '') {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.shortDescription.toLowerCase().includes(term) ||
        p.problem.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.technologies.some((t) => t.toLowerCase().includes(term))
    );
  }

  if (category !== 'All') {
    filtered = filtered.filter((p) => p.category === category);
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

export async function getProblemBySlug(slug: string): Promise<ProblemCaseStudy | null> {
  const found = PROBLEMS_DATA.find((p) => p.slug === slug);
  return found || null;
}

export async function getProblemCategories(): Promise<string[]> {
  const categories = Array.from(new Set(PROBLEMS_DATA.map((p) => p.category)));
  return ['All', ...categories];
}
