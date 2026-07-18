import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/api/client'
import type { ProjectDetail, ProjectSummary } from '@/api/types'

async function fetchProjects(featuredOnly = false): Promise<ProjectSummary[]> {
  const { data } = await apiClient.get<ProjectSummary[]>('/api/projects', {
    params: featuredOnly ? { featured: true } : undefined,
  })
  return data
}

async function fetchProjectBySlug(slug: string): Promise<ProjectDetail> {
  const { data } = await apiClient.get<ProjectDetail>(`/api/projects/${slug}`)
  return data
}

export function useProjects(featuredOnly = false) {
  return useQuery({
    queryKey: ['projects', { featuredOnly }],
    queryFn: () => fetchProjects(featuredOnly),
  })
}

export function useProject(slug: string | undefined) {
  return useQuery({
    queryKey: ['project', slug],
    queryFn: () => fetchProjectBySlug(slug as string),
    enabled: Boolean(slug),
  })
}
