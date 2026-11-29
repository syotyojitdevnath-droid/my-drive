/**
 * Biometric helpers shared by the app lock.
 * - Android / iOS: uses @tauri-apps/plugin-biometric (fingerprint, face, iris).
 * - macOS desktop: falls back to the native Rust commands.
 */
import { invoke } from "@tauri-apps/api/core";
import { isMobilePlatform } from "@/lib/platform";
import { logger } from "@/lib/logger";

export type BiometryKind =
  | "touch_id"
  | "face_id"
  | "windows_hello"
  | "system_password"
  | "generic_biometric"
  | "none";

export interface BiometricInfo {
  available: boolean;
  biometry_type: BiometryKind;
}

const NONE: BiometricInfo = { available: false, biometry_type: "none" };

export async function checkBiometrics(): Promise<BiometricInfo> {
  if (isMobilePlatform()) {
    try {
      const { checkStatus } = await import("@tauri-apps/plugin-biometric");
      const status = await checkStatus();
      if (!status.isAvailable) return NONE;
      // BiometryType: 1 = fingerprint / Touch ID, 2 = face, 3 = iris
      const kind: BiometryKind =
        status.biometryType === 1 ? "touch_id" : status.biometryType === 2 ? "face_id" : "generic_biometric";
      return { available: true, biometry_type: kind };
    } catch (err) {
      logger.warn("[Biometrics] mobile status check failed:", err);
      return NONE;
    }
  }
  return invoke<BiometricInfo>("check_biometrics_available");
}

/** Resolves true only if the device owner was verified. */
export async function authenticateOwner(reason: string): Promise<boolean> {
  if (isMobilePlatform()) {
    try {
      const { authenticate } = await import("@tauri-apps/plugin-biometric");
      await authenticate(reason, {
        allowDeviceCredential: true,
        title: "TeleDrive",
        subtitle: reason,
        cancelTitle: "Cancel",
      });
      return true;
    } catch (err) {
      logger.warn("[Biometrics] mobile authentication rejected:", err);
      return false;
    }
  }
  return invoke<boolean>("authenticate_device_owner", { reason });
}
