import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SizeOption = "small" | "medium" | "large";

/** Minimum card width (px) of the folder / file grids for each size option. */
export const FOLDER_MIN_PX: Record<SizeOption, number> = { small: 140, medium: 220, large: 320 };
export const FILE_MIN_PX: Record<SizeOption, number> = { small: 140, medium: 210, large: 300 };
/** Number of grid columns on phones for each size option. */
export const GRID_COLS_MOBILE: Record<SizeOption, number> = { small: 3, medium: 2, large: 1 };

/** Original look & feel. Values equal to these produce no CSS overrides. */
export const BRAND_DEFAULTS = {
  primaryColor: "#0B57D0",
  bgLight: "#F8FAFD",
  bgDark: "#000000",
  textLight: "#1F1F1F",
  textDark: "#E3E3E3",
  /** App-wide text size in percent (100 = default). */
  textScale: 100,
  folderSize: "medium" as SizeOption,
  fileSize: "medium" as SizeOption,
};

export type BrandFields = typeof BRAND_DEFAULTS;
export type BrandKey = keyof BrandFields;

interface BrandState extends BrandFields {
  setField: <K extends BrandKey>(key: K, value: BrandFields[K]) => void;
  resetField: (key: BrandKey) => void;
  resetAll: () => void;
}

export const useBrandStore = create<BrandState>()(
  persist(
    (set) => ({
      ...BRAND_DEFAULTS,
      setField: (key, value) => set({ [key]: value } as Partial<BrandFields>),
      resetField: (key) => set({ [key]: BRAND_DEFAULTS[key] } as Partial<BrandFields>),
      resetAll: () => set({ ...BRAND_DEFAULTS }),
    }),
    { name: "app-branding-storage", version: 2 }
  )
);
