import { useEffect } from "react";
import { useBrandStore } from "@/stores/brandStore";
import { buildBrandingCss } from "@/lib/branding/brandCss";

const STYLE_ID = "app-branding-style";

/** Applies the user's colors, text size and grid sizes. Mount once in <App />. */
export function useBranding() {
  const primaryColor = useBrandStore((s) => s.primaryColor);
  const bgLight = useBrandStore((s) => s.bgLight);
  const bgDark = useBrandStore((s) => s.bgDark);
  const textLight = useBrandStore((s) => s.textLight);
  const textDark = useBrandStore((s) => s.textDark);
  const textScale = useBrandStore((s) => s.textScale);
  const folderSize = useBrandStore((s) => s.folderSize);
  const fileSize = useBrandStore((s) => s.fileSize);

  useEffect(() => {
    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!el) {
      el = document.createElement("style");
      el.id = STYLE_ID;
      document.head.appendChild(el);
    }
    el.textContent = buildBrandingCss({
      primaryColor, bgLight, bgDark, textLight, textDark, textScale, folderSize, fileSize,
    });
  }, [primaryColor, bgLight, bgDark, textLight, textDark, textScale, folderSize, fileSize]);
}
