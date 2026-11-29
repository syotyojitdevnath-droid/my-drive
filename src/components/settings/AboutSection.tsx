import { useState, useEffect } from "react";
import { ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { APP_VERSION } from "@/lib/telegram/config";
import { runtimeGetVersion } from "@/lib/runtime/bridge";

const DEVELOPER_NAME = "Syotyojit Dev Nath Ovi";

export default function AboutSection() {
  const { t } = useTranslation("settings");
  const [version, setVersion] = useState(APP_VERSION);
  const appName = "TeleDrive";
  const tagline = t("about.tagline");

  useEffect(() => {
    async function fetchVersion() {
      const appVersion = await runtimeGetVersion(APP_VERSION);
      setVersion(appVersion);
    }
    fetchVersion();
  }, []);

  return (
    <div className="space-y-6 select-none max-w-3xl">
      <div>
        <h3 className="text-base font-semibold text-[color:var(--c-1F1F1F)] dark:text-[color:var(--c-E3E3E3)]">
          {t("about.title")}
        </h3>
        <p className="text-sm text-[color:var(--c-444746)] dark:text-[color:var(--c-C4C7C5)] mt-1">
          {t("about.description")}
        </p>
      </div>

      <div className="p-6 bg-[color:var(--c-surface)] dark:bg-[color:var(--c-0C0D0F)] border border-slate-200/90 dark:border-white/[0.06] rounded-2xl space-y-5 shadow-xs">
        <div className="flex items-center gap-3.5">
          <img
            src="/teledrive.png"
            alt={appName}
            className="h-12 w-12 object-contain rounded-2xl shrink-0 border border-slate-200/80 dark:border-white/[0.06] p-0.5 bg-[color:var(--c-surface)] dark:bg-[color:var(--c-060709)]"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h4 className="text-base font-semibold text-[color:var(--c-1F1F1F)] dark:text-[color:var(--c-E3E3E3)]">
                {appName}
              </h4>
              <span className="inline-flex items-center bg-blue-50 dark:bg-blue-950/40 text-[color:var(--c-0B57D0)] dark:text-[color:var(--c-8AB4F8)] border border-blue-200/60 dark:border-blue-800/60 font-mono text-xs px-2.5 py-0.5 rounded-full font-medium">
                v{version}
              </span>
            </div>
            <p className="text-xs text-[color:var(--c-747775)]">{tagline}</p>
          </div>
        </div>

        <p className="text-xs text-[color:var(--c-444746)] dark:text-[color:var(--c-C4C7C5)] leading-relaxed">
          {t("about.summary")}
        </p>

        <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] text-xs text-[color:var(--c-747775)] dark:text-[color:var(--c-9AA0A6)]">
          {t("about.developedBy", { name: DEVELOPER_NAME })}
        </div>
      </div>

      <div className="flex gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-[color:var(--c-060709)] border border-slate-200/70 dark:border-white/[0.06] text-[color:var(--c-444746)] dark:text-[color:var(--c-C4C7C5)]">
        <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-[color:var(--c-0B57D0)] dark:text-[color:var(--c-8AB4F8)]" />
        <div className="space-y-1 text-xs leading-relaxed">
          <h5 className="font-semibold text-[color:var(--c-1F1F1F)] dark:text-[color:var(--c-E3E3E3)]">
            {t("about.disclaimer.title")}
          </h5>
          <p>{t("about.disclaimer.body")}</p>
        </div>
      </div>
    </div>
  );
}
