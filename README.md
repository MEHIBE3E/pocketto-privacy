# Pocketto – Privacy Policy

Public privacy policy for Pocketto `1.3.0` (`app.pocketto`).

This repository is a static site. It does not use Vite. Vercel is configured in `vercel.json` with the Other framework preset, `npm ci`, `npm run build`, and the `dist` output directory.

## Local build

```bash
npm ci
npm run build
npm test
npm run preview
```

The preview listens on `http://127.0.0.1:4173`.

## Policy summary

Pocketto 1.3.0 stores pocket data on the device. There is no account and no Pocketto backend. Optional model API keys stay on the device and are sent only to the provider the user chose, after the user starts a chat. The Android app does not request `USE_EXACT_ALARM`; exact reminders use `SCHEDULE_EXACT_ALARM` with an inexact fallback.

Contact: pengryn.nazar@gmail.com
