export * from './trading'
export * from './admin'

export interface NavLink {
  href:  string
  label: string
}

export interface SeoMetadata {
  title:       string
  description: string
  keywords?:   string[]
  ogImage?:    string
}
