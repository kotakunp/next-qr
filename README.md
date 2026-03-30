## App Store / Play Store QR Redirect

This project is a small Next.js site for a single QR destination URL:

- iPhone and iPad visitors are redirected to `APP_STORE_URL`
- Android visitors are redirected to `PLAY_STORE_URL`
- Desktop and unsupported devices see a small landing page with manual buttons

## Environment variables

Create a local `.env.local` or set the same variables in Vercel:

```bash
APP_STORE_URL=https://apps.apple.com/app/id123456789
PLAY_STORE_URL=https://play.google.com/store/apps/details?id=com.example.app
FALLBACK_URL=https://yourdomain.com
```

- `APP_STORE_URL` is required for iOS redirects
- `PLAY_STORE_URL` is required for Android redirects
- `FALLBACK_URL` is optional and shown on the landing page

## Local development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the repo into Vercel.
3. Add the environment variables from above in the Vercel project settings.
4. Deploy.
5. Generate a QR code for your deployed Vercel URL.

The QR code should point to your root URL, for example `https://your-project.vercel.app/`.

## Notes

- The redirect decision happens in `src/proxy.ts`.
- The desktop fallback page lives in `src/app/page.tsx`.
- If you want unsupported devices to redirect elsewhere automatically, adjust the proxy logic.
