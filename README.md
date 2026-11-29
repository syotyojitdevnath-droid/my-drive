# TeleDrive (customized)

Personal cloud storage powered by a private Telegram channel. Built with Tauri v2, React 19 and TypeScript.

Customized and maintained by **Syotyojit Dev Nath Ovi**.

## What's different in this version

- **Customize page** (Settings → Customize): text size, primary / background / text colors (light and dark), folder card size and file preview size. Saved on the device; each option has a Reset.
- **Fast image viewer**: a single tap on an image opens it instantly (blurred thumbnail first, full image streams in, neighbours are prefetched). Swipe or use ←/→ to browse, pinch / wheel / double-tap to zoom, swipe down or Esc to close.
- **Biometric app lock** on Android and iOS (fingerprint / face) in Settings → Security & App Lock.
- **Auto backup** tab in the bottom navigation (choose folders, schedule, run now).
- **Update notifications**: the app checks your GitHub Releases and shows a pop-up when a newer version exists.
- **Languages**: English and বাংলা.

## Run locally

```bash
npm install
npm run dev          # web preview
npm run tauri dev    # desktop app
```

## Build the Android APK (GitHub Actions)

1. Create a GitHub repository and push this project.
2. **One-time signing key** (so every release can update the previous one). Run once on any computer with Java:

   ```bash
   keytool -genkey -v -keystore debug.keystore -storepass android -alias androiddebugkey \
     -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
   base64 -w0 debug.keystore      # macOS: base64 -i debug.keystore
   ```

   Copy the output into a repository secret named `ANDROID_DEBUG_KEYSTORE_BASE64`
   (Settings → Secrets and variables → Actions). Keep `debug.keystore` somewhere safe.
3. Actions → **Build Android APK** → Run workflow (type `debug`). The APK is in the run's Artifacts.

## Publish an update (users get notified)

1. Raise the version in `package.json`, `src-tauri/tauri.conf.json` and `src-tauri/Cargo.toml` (for example `0.2.0`).
2. Commit, then tag and push:

   ```bash
   git tag v0.2.0 && git push origin v0.2.0
   ```

   The workflow builds the APK and publishes a GitHub Release with `teledrive.apk` attached.
3. In the app, open **Settings → About → Updates** and enter your repository as `owner/repo`
   (or set `DEFAULT_UPDATE_REPO` in `src/lib/update/config.ts` before building so every install already knows it).
   The app checks at launch, when it returns to the foreground, and every few hours while open.

Note: the check runs while the app is running. A phone cannot be notified while the app is fully closed without a push server.

## Adding hard-coded colors or text sizes

Colors and font sizes are CSS-variable based so the Customize page can change them. After adding classes like
`bg-[#abc123]` or `text-[11px]`, run `python3 scripts/apply-brand-vars.py` to convert them.

## License

GPL-3.0-or-later. This project is based on the open-source TeleDrive application; see [LICENSE](./LICENSE).
