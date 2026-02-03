export interface Subsidiary {
  id: string
  name: string
  tagline: string
  industry: string
  description: string
  logo: string
  logoImage?: string
  color: string
  link?: string | null
}

export interface CoreValue {
  id: string
  title: string
  description: string
  icon: React.ReactNode
}

export interface Metric {
  id: string
  label: string
  value: string
  suffix?: string
  prefix?: string
}
