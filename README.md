# Slim Website

Static bilingual (English and Simplified Chinese) product, support, privacy, and terms site for **Slim Photo and Slim File**, served by Cloudflare Workers Static Assets on `slimkitapp.com`.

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
