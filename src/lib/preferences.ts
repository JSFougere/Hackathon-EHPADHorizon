export const serviceNames = [
  "proches",
  "repas",
  "activites",
  "lit",
  "voix",
] as const;
export type Service = (typeof serviceNames)[number];
export type Preferences = {
  largeText: boolean;
  contrast: boolean;
  sounds: boolean;
  reducedMotion: boolean;
  hidden: Service[];
};
export const defaultPreferences: Preferences = {
  largeText: false,
  contrast: false,
  sounds: false,
  reducedMotion: false,
  hidden: [],
};
export const preferenceKey = "resident.preferences.v1";
export function parsePreferences(raw: string | null): Preferences {
  try {
    const data = JSON.parse(raw || "null");
    if (!data || typeof data !== "object") return defaultPreferences;
    return {
      largeText: data.largeText === true,
      contrast: data.contrast === true,
      sounds: data.sounds === true,
      reducedMotion: data.reducedMotion === true,
      hidden: Array.isArray(data.hidden)
        ? serviceNames.filter((key) => data.hidden.includes(key))
        : [],
    };
  } catch {
    return defaultPreferences;
  }
}
