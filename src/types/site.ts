export type ThemeName = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export type TrackId = "3m" | "6m";

export interface NavLink {
  href: string;
  label: string;
}

export interface EnrollPayload {
  fullName: string;
  whatsapp: string;
  email: string;
  college: string;
  branchYear: string;
  track: TrackId;
  isGroup: boolean;
}
