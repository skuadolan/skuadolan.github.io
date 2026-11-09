/**
 * Kontrak tipe untuk Navigasi, Menu, dan Route Rules.
 */

export interface NavItem {
  label: string
  to: string
  icon?: string
  badge?: string
  badgeVariant?: 'primary' | 'danger' | 'warning' | 'success' | 'info'
  external?: boolean
  children?: NavItem[]
}

export interface BreadcrumbItem {
  label: string
  to?: string
  current?: boolean
}

export type RenderingMode = 'ssr' | 'csr' | 'ssg' | 'hybrid'

export interface RouteRenderingPolicy {
  pathPattern: string
  mode: RenderingMode
  ssr: boolean
  prerender?: boolean
  cors?: boolean
}
