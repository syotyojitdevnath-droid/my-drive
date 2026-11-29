/**
 * GitHub repository that publishes your releases, as "owner/repo" (for example "yourname/my-drive").
 * Leave empty to let each user type it in Settings -> About -> Updates.
 * Publish an update by creating a GitHub Release whose tag is the new version (e.g. v0.2.0)
 * with the APK attached (the build-android workflow does this automatically for v* tags).
 */
export const DEFAULT_UPDATE_REPO = "";

/** How often the app re-checks while it is running (ms). */
export const AUTO_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000;
