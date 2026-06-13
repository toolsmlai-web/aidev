export interface Feature {
  id: string
  title: string
  description: string
  icon: string
  color: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  avatar: string
}

export interface PricingPlan {
  id: string
  name: string
  description: string
  price: number
  period: string
  features: string[]
  highlighted?: boolean
  cta: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface Stat {
  id: string
  label: string
  value: string
  suffix?: string
}

export interface Integration {
  id: string
  name: string
  category: string
  icon: string
  description: string
}
