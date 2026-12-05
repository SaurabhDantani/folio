export interface ProjectBriefPayload {
  service?: string
  note?: string
  timeline?: string
  budget?: string
}

export const OPEN_BRIEF_EVENT = 'folio:open-project-brief'

/**
 * Triggers the calm slide-over project brief drawer from anywhere on the site.
 */
export function openProjectBrief(payload?: ProjectBriefPayload) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent<ProjectBriefPayload>(OPEN_BRIEF_EVENT, { detail: payload }))
}
