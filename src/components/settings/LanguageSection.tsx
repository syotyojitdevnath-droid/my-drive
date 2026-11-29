import { Trans, useTranslation } from "react-i18next";
import { Check, Languages } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/i18n";
import { cn } from "@/lib/utils";

export default function LanguageSection() {
  const { t, i18n } = useTranslation(["settings", "common"]);

  const currentLanguage = i18n.resolvedLanguage || i18n.language || "en";

  return (
    <div className="space-y-6 select-none">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight text-[color:var(--c-1F1F1F)] dark:text-[color:var(--c-E3E3E3)]">
          {t("language.title")}
        </h2>
        <p className="text-sm text-[color:var(--c-444746)] dark:text-[color:var(--c-C4C7C5)]">
          {t("language.description")}
        </p>
      </div>

      <div className="p-6 border border-slate-200/90 dark:border-white/[0.06] rounded-2xl bg-[color:var(--c-surface)] dark:bg-[color:var(--c-0C0D0F)] shadow-xs space-y-5">
        <div>
          <h3 className="text-sm font-semibold text-[color:var(--c-1F1F1F)] dark:text-[color:var(--c-E3E3E3)]">
            {t("language.activeLanguage")}
          </h3>
          <p className="text-xs text-[color:var(--c-747775)] dark:text-[color:var(--c-8E918F)] mt-0.5">
            {t("language.cardDescription")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = currentLanguage === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                lang={lang.code}
                className={cn(
                  "p-4 rounded-xl flex items-center justify-between gap-3 border text-left transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "bg-[color:var(--c-C2E7FF)]/25 dark:bg-[color:var(--c-004A77)]/40 border-[color:var(--c-0B57D0)] dark:border-[color:var(--c-1A73E8)] shadow-xs"
                    : "bg-[color:var(--c-F0F4F9)]/60 dark:bg-[color:var(--c-060709)] border-slate-200/80 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.1] hover:bg-[color:var(--c-F0F4F9)] dark:hover:bg-white/[0.04]"
                )}
                onClick={() => i18n.changeLanguage(lang.code)}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Languages
                    className={cn(
                      "h-4 w-4 shrink-0",
                      isSelected ? "text-[color:var(--c-0B57D0)] dark:text-[color:var(--c-8AB4F8)]" : "text-[color:var(--c-444746)] dark:text-[color:var(--c-C4C7C5)]"
                    )}
                  />
                  <span
                    className={cn(
                      "text-xs font-semibold truncate",
                      isSelected ? "text-[color:var(--c-001D35)] dark:text-[color:var(--c-C2E7FF)]" : "text-[color:var(--c-1F1F1F)] dark:text-[color:var(--c-E3E3E3)]"
                    )}
                  >
                    {lang.label}
                  </span>
                </div>

                <div
                  className={cn(
                    "h-4 w-4 shrink-0 rounded-full flex items-center justify-center transition-all",
                    isSelected
                      ? "bg-[color:var(--c-0B57D0)] text-white dark:bg-[color:var(--c-1A73E8)] dark:text-white"
                      : "border border-slate-300 dark:border-white/[0.1]"
                  )}
                >
                  {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Callout */}
      <div className="p-4 rounded-2xl bg-[color:var(--c-F0F4F9)] dark:bg-[color:var(--c-060709)] border border-slate-200/60 dark:border-white/[0.06] text-xs text-[color:var(--c-444746)] dark:text-[color:var(--c-C4C7C5)] leading-relaxed">
        💡 <Trans t={t} i18nKey="language.callout" components={{ strong: <strong /> }} />
      </div>
    </div>
  );
}
