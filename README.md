# Kshitij Awaghad’s portfolio

```sh
corepack pnpm install
corepack pnpm dev
```

Edit the typed records in `src/features/portfolio/data`. Put local assets in `public` and reference them with a `/` path, actual dimensions, and alt text. Empty optional sections and links stay hidden. About, Projects, and Contact show TODOs when they need content.

Set `interest` in `profile.ts` to enable the avatar’s personal detail. The control is keyboard accessible and hidden when reduced motion is requested.

Use `YYYY-MM` for month-level dates and `YYYY-MM-DD` for exact dates. Years alone are supported, and an ongoing date range can omit its end. The experience timeline calculates duration when both dates have month-level precision.

Keep project write-ups in `src/features/portfolio/data/content/projects` and blog posts in `src/features/portfolio/data/content/blog`. Register each MDX file in its typed record with a loader such as `writeup: () => import("./content/projects/my-project.mdx")`. Blog records use `content` for the loader. The page supplies the title, so start MDX headings at level two. Use the `Image` component in MDX for screenshots that need optimization.

## Deployment

Import the project into Vercel as a Next.js app. Vercel uses the checked-in pnpm lockfile. Set `NEXT_PUBLIC_SITE_URL` to the production URL if `links.website` is empty and Vercel does not provide `VERCEL_PROJECT_PRODUCTION_URL`. Set the server-only `GITHUB_TOKEN` for the contribution graph once the GitHub username is set. Use a token with access to the contribution data you intend to publish.

Run `corepack pnpm lint`, `corepack pnpm typecheck`, and `corepack pnpm build` before deploying. Use `corepack pnpm start` to verify the service worker and installation locally.

The production build uses Next.js with Webpack. The local mobile Lighthouse comparison showed lower blocking time with that build.

The stack logos use paths from [Simple Icons](https://simpleicons.org/), with color variants for both themes.
