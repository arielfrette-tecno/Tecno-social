export type AppId =
  | 'home'
  | 'contacts'
  | 'social'
  | 'agenda'
  | 'tramites'
  | 'messages'
  | 'medications'
  | 'photos'
  | 'radio'
  | 'tools';

export type PublicServiceTab = 'pami' | 'anses' | 'miargentina';

export interface SeniorProceduresInfo {
  pamiAffiliateNumber: string;
  pamiDoctorName: string;
  pamiDoctorPhone: string;
  ansesPayDateNote: string;
  ansesBank: string;
  miArgentinaCuil: string;
}

export type TextScale = 'normal' | 'large' | 'xlarge';

export interface Contact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  photoUrl?: string;
  isFavorite?: boolean;
}

export interface NoteMessage {
  id: string;
  sender: string;
  relation: string;
  timeLabel: string;
  text: string;
  read: boolean;
}

export type MedPeriod = 'mañana' | 'mediodía' | 'noche';

export interface MedicationItem {
  id: string;
  name: string;
  dose: string;
  time: string;
  period: MedPeriod;
  takenToday: boolean;
}

export interface AlbumPhoto {
  id: string;
  url: string;
  caption: string;
  dateLabel: string;
  deletedAt?: string;
}

export interface SocialReply {
  id: string;
  author: string;
  text: string;
  timeLabel: string;
}

export interface SocialPost {
  id: string;
  author: string;
  relation: string;
  timeLabel: string;
  text: string;
  photoUrl?: string;
  liked: boolean;
  likesCount: number;
  replies: SocialReply[];
}

export interface SocialEvent {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  attendeesCount: number;
  joined: boolean;
  description: string;
}

export type CulturalCategory = 'Feria' | 'Recital' | 'Teatro y Museos';

export interface CulturalEvent {
  id: string;
  title: string;
  category: CulturalCategory;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
  accessibilityNote: string;
  description: string;
  freeEntry: boolean;
  going: boolean;
}

export interface EmergencyProfile {
  emergencyPhone: string;
  emergencyLabel: string;
  bloodType: string;
  allergies: string;
  address: string;
}

export interface OSSettings {
  userName: string;
  textScale: TextScale;
  highContrastDark: boolean;
  voiceEnabled: boolean;
}
