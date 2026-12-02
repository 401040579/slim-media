# Slim Website

Static bilingual (`en` + `zh-Hans`) support, privacy policy, and terms of use site for the **Slim · Local-First Mobile Utility Family** (`Slim Photo` & `Slim File`), hosted on Cloudflare Workers Static Assets (`slimkitapp.com`) for App Store Connect and in-app paywall links (with GitHub Pages preserved for legacy links).

## Production URLs

- Overview: `https://slimkitapp.com/`
- Support & FAQ: `https://slimkitapp.com/support/`
- Privacy Policy: `https://slimkitapp.com/privacy/`
- Terms of Use (EULA): `https://slimkitapp.com/terms/`

## Language Selection

- Defaults to English (`en`) for non-Chinese browsers and auto-switches to Simplified Chinese (`zh-Hans`) when `navigator.language` starts with `zh`.
- Supports explicit query overrides (`?lang=en` / `?lang=zh`) and an instant **EN / 中文** toggle on every page.
- Zero external assets, zero analytics/tracking scripts.

Support email: `support@slimkitapp.com`.
