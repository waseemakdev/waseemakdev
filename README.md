# Waseem’s portfolio

React, TypeScript, and Vite portfolio with a Medium-powered writing section and separate contact prompts for hiring and project inquiries.

## Run locally

1. Install dependencies with `npm install`.
2. Optionally copy `.env.example` to `.env.local` to override the résumé contact email with `VITE_CONTACT_EMAIL`.
3. Run `npm run dev`. Run `npm run build` to type-check and generate `dist/`.

## Medium and hosting

The app requests recent Medium stories and YouTube uploads each time it loads. Vite serves `/api/articles` and `/api/videos` locally. Deploy the full repository as a Vite project on Vercel to run both endpoints in production. `MEDIUM_USERNAME` optionally overrides the Medium account. The feed server caches successful upstream responses for five minutes per running instance.

Articles with content in the feed get a local reading view. Other stories link to Medium. The listing reflects the RSS feed’s recent items. The contact form submits directly to Formspree. Set the notification recipient in the Formspree dashboard and update `formId` in `src/ContactForm.tsx` if you switch forms.

### GitHub Pages with live feeds

1. Deploy the full repository on Vercel and verify that `/api/articles` and `/api/videos` return feed XML on its public production URL.
2. On GitHub, add a repository Actions variable named `VITE_FEED_API_ORIGIN` under **Settings → Secrets and variables → Actions → Variables**. Set it to your Vercel origin, such as `https://your-project.vercel.app`, without an `/api` suffix.
3. Under **Settings → Pages**, select **GitHub Actions** as the source. Run **Deploy portfolio to GitHub Pages** from the Actions tab or push to `main`.

The workflow sets the asset base path for the Pages URL. The GitHub Pages site fetches both feeds from the Vercel server, so new articles and videos can appear without rebuilding Pages. Changes to `src/description.ts` publish on the next successful deployment from `main`.

## Edit site content

Use `src/description.ts` to edit page summaries, profile and contact details, sidebar roles, social accounts, résumé entries, and portfolio projects. Save your photo as `public/portrait.jpg` to populate the sidebar portrait. For a different filename or format, update `profile.portrait` to match its URL path. Set `instagramUsername` to show the Instagram profile card and sidebar icon. `VITE_INSTAGRAM_HANDLE` can override it for a specific deployment.
