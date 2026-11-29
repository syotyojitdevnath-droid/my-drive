import { useEffect } from "react";
import i18n from "i18next";
import { toast } from "sonner";
import { useUpdateStore } from "@/stores/updateStore";
import { AUTO_CHECK_INTERVAL_MS } from "@/lib/update/config";

/** Checks for a new release on launch, when the app returns to the foreground, and every few hours. */
export function useUpdateChecker(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const run = async () => {
      const { autoCheck, lastCheckedAt, check } = useUpdateStore.getState();
      if (!autoCheck) return;
      if (lastCheckedAt && Date.now() - lastCheckedAt < AUTO_CHECK_INTERVAL_MS / 6) return; // throttle ~1h
      const result = await check(false);
      if (result === "update") {
        const info = useUpdateStore.getState().available;
        if (info) {
          toast.info(i18n.t("settings:updates.toast", { version: info.version }), {
            duration: 10000,
            action: { label: i18n.t("settings:updates.toastView"), onClick: () => useUpdateStore.getState().openDialog() },
          });
        }
      }
    };

    const first = window.setTimeout(run, 4000);
    const onVisible = () => {
      if (document.visibilityState === "visible") void run();
    };
    document.addEventListener("visibilitychange", onVisible);
    const interval = window.setInterval(run, AUTO_CHECK_INTERVAL_MS);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [enabled]);
}
