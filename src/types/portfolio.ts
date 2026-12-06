export type ProjectCategory =
  | 'Web & Full-Stack'
  | 'Desktop & Systems'
  | 'Design & 3D';

export type ProjectArtworkKey =
  | 'elifrent'
  | 'hostel-proposal'
  | 'brender'
  | 'javafx'
  | 'vastitech'
  | 'travertine'
  | 'custom';

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  year: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  deliverables: string[];
  artworkKey: ProjectArtworkKey;
  customImageUrl?: string;
  featured?: boolean;
  liveUrl?: string;
}

export interface PortfolioProfile {
  brandName: string;
  firstName: string;
  fullName: string;
  roleTitle: string;
  education: string;
  heroSummary: string;
  aboutHeading: string;
  aboutBio: string;
  email: string;
  location: string;
  portraitUrl: string;
}

export interface PortfolioState {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
}
