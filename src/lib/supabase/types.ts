export type Locale = 'en' | 'ur'

export interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  role: 'admin' | 'member'
  is_active: boolean
  preferred_locale: Locale
  created_at: string
}

export interface SubscriptionPlan {
  id: string
  name_en: string
  name_ur: string
  monthly_price: number
  yearly_price: number
  currency: string
  is_active: boolean
  updated_at: string
}

export interface Subscription {
  id: string
  user_id: string
  plan_id: string
  billing_cycle: 'monthly' | 'yearly'
  starts_at: string
  expires_at: string
  is_active: boolean
  notes: string | null
  created_by: string | null
  created_at: string
  // joined
  profile?: Profile
  plan?: SubscriptionPlan
}

export interface FeatureFlag {
  key: string
  value: boolean
  label_en: string
  label_ur: string
  updated_at: string
  updated_by: string | null
}

export interface Post {
  id: string
  slug: string
  title_en: string | null
  title_ur: string | null
  body_en: string | null
  body_ur: string | null
  excerpt_en: string | null
  excerpt_ur: string | null
  cover_image: string | null
  category: 'analysis' | 'forecast' | 'education' | null
  status: 'draft' | 'published'
  published_at: string | null
  author_id: string | null
  created_at: string
}

export interface Course {
  id: string
  slug: string
  title_en: string | null
  title_ur: string | null
  description_en: string | null
  description_ur: string | null
  cover_image: string | null
  price: number
  currency: string
  mode: 'online' | 'physical' | 'both'
  status: 'draft' | 'published'
  sort_order: number
  created_at: string
}

export interface Signal {
  id: string
  asset: string
  direction: 'buy' | 'sell'
  entry_price: number | null
  stop_loss: number | null
  take_profit_1: number | null
  take_profit_2: number | null
  take_profit_3: number | null
  status: 'active' | 'closed' | 'cancelled'
  result: 'win' | 'loss' | 'breakeven' | null
  notes_en: string | null
  notes_ur: string | null
  is_published: boolean
  published_at: string | null
  created_by: string | null
  created_at: string
}

export interface Video {
  id: string
  title_en: string | null
  title_ur: string | null
  youtube_id: string
  placement: string | null
  is_active: boolean
  sort_order: number
  created_at: string
}

export interface RegistrationRequest {
  id: string
  full_name: string
  email: string
  whatsapp: string
  city: string | null
  plan: 'monthly' | 'yearly'
  message: string | null
  status: 'pending' | 'contacted' | 'completed' | 'rejected'
  admin_notes: string | null
  created_at: string
}

export interface SiteSetting {
  key: string
  value: string | null
  updated_at: string
}
