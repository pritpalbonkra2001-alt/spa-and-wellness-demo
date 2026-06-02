/** Shared domain types for SOLACE. */

export type ServiceCategory =
  | "massage"
  | "yoga"
  | "spa-treatments"
  | "thermal-therapy";

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  durationMin: number;
  price: number;
  blurb: string;
  description: string;
  image: string;
}

export interface Therapist {
  id: string;
  name: string;
  title: string;
  specialties: ServiceCategory[];
  image: string;
}

export interface MembershipTier {
  name: string;
  tagline: string;
  monthly: number;
  annual: number;
  perks: string[];
  featured?: boolean;
}

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMin: number;
  date: string;
  author: string;
  image: string;
  body: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  /** grid span hint for the asymmetric layout */
  span: "tall" | "wide" | "square";
}

/* --- Booking --- */

export interface BookingRequest {
  serviceSlug: string;
  therapistId: string | null;
  date: string; // yyyy-mm-dd
  time: string; // HH:mm (24h)
  name: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface Booking extends BookingRequest {
  id: string;
  createdAt: string;
  status: "confirmed";
}

/* --- Chat --- */

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
