/**
 * AutoBackupPage - dedicated entry point (bottom tab / sidebar) for automatic device backup.
 * Wraps the existing backup settings so users can pick folders, set the schedule,
 * run a backup now, and jump to the backed-up files without digging through Settings.
 */
import { Link } from "react-router-dom";
import { FolderOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import BackupSection from "@/components/settings/BackupSection";

export default function AutoBackupPage() {
  const { t } = useTranslation("drive");
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto w-full max-w-3xl px-4 py-5 pb-28 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight">{t("nav.autoBackup", "Auto backup")}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t("autoBackup.subtitle", "Choose folders and keep them backed up to Telegram automatically.")}
            </p>
          </div>
          <Link
            to="/drive/backups"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-white/[0.1] px-3.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
          >
            <FolderOpen className="h-3.5 w-3.5" />
            {t("autoBackup.viewBackups", "Backed up files")}
          </Link>
        </div>
        <BackupSection />
      </div>
    </div>
  );
}
