# HCIL public-site refinement — implementation handoff

## Included in this source update

- Refines the rounded homepage hero slider to a more compact responsive height while retaining its 90%-width layout, rounded corners and Cameroon flag palette.
- Adds optional video slides to the existing database-managed `hero_slider` JSON block. Existing image-only records remain valid without a migration.
- Adds native video controls, inline playback, poster support and optional WebVTT captions. Video never autoplays; visitors control playback.
- Validates CMS media URLs as HTTPS. Video sources are restricted to `.mp4` and `.webm`; caption sources must be `.vtt`.
- Keeps the slider manual, with keyboard-operable buttons and no automatic slide changes.
- Clarifies the English and French homepage copy so payment, funding, matching and AI-assisted workflows are not presented as released when they remain in development.
- Explains artificial intelligence (AI/IA), Cameroon’s SND30, the African Union’s Agenda 2063 and the United Nations’ Sustainable Development Goals in plain language, with links to the official reference pages.
- Removes the decorative About-menu chevron while preserving native disclosure behavior and hover styling.
- Improves keyboard focus handling for the accessibility-preferences panel.
- Preserves the existing green `#007A5E`, yellow `#FCD116` and red `#CE1126` brand tokens.

## Database and production safeguards

- This is **not** a Drizzle schema migration. No tables, columns, indexes, policies or triggers are created or altered.
- The homepage continues to read published hero slides from the existing `pages`, `page_translations` and `platform_locales` tables.
- `mediaType` is optional for backward compatibility. Missing `mediaType` means `image`.
- Image slides use `imageUrl` and `imageAlt`.
- Video slides use `mediaType: "video"`, `videoUrl`, `imageAlt`, and either `posterUrl` or `imageUrl` as the poster/fallback image. Optional captions use `captionsUrl`, `captionsLanguage` (`"en"` or `"fr"`) and `captionsLabel`.
- Supported video formats are MP4 and WebM over HTTPS. Captions must be HTTPS WebVTT files. Do not store arbitrary HTML or embed markup in slide records.
- No video asset was added to the seed because this archive does not contain an approved HCIL video. Existing seeded image slides continue to render; editors can add a licensed/owned video URL to a published database slide using the fields above.
- The combined SQL bootstrap/seed remains separate from application code. Do not run it automatically as part of deployment. Review the read-only preflight and the warnings below before any production data write.
- The seed writes only English/French language and locale reference rows plus the homepage and its two translations. It does not write to profiles, Supabase Auth, organizations, workers, roles, permissions, capability records, payments or work records.
- Existing language/locale rows are not overwritten. Existing homepage translation status and publication metadata are preserved.
- Production has no recoverable backup in the source context. Do not execute the seed until the preflight output, current profile locale references, RLS status and audit-trigger behavior have been checked. The uploaded migration SQL creates `taxonomy_audit_log`, but does not visibly define the `taxonomy_audit()` trigger/function referenced by the source schema. Treat missing audit triggers as a release blocker and resolve the migration/source discrepancy before inserting canonical reference rows.

## Application behavior

- `src/app/[locale]/page.tsx` forces dynamic rendering and calls `getHomeBlocks(locale)`.
- `src/content/home.ts` reads a published `hero_slider` block from the canonical CMS tables, validates the media URLs and slide content, and falls back to typed English/French slides if the CMS row is absent or unavailable.
- The rest of the homepage remains code-managed in this source snapshot. This update does not move every homepage section into the CMS.
- There is no CMS editor interface in this archive. Slide edits currently require a controlled database workflow; do not expose a public write endpoint.
- Existing image-only CMS slide records are backward-compatible. Video support requires only optional JSON fields, not a database migration.

## Suggested video slide JSON

```json
{
  "id": "team-story-video",
  "mediaType": "video",
  "eyebrow": "People and work",
  "title": "Show the work behind the skills",
  "description": "A short, captioned introduction to the HCIL approach.",
  "videoUrl": "https://YOUR-APPROVED-HOST.example/media/hcil-introduction.mp4",
  "posterUrl": "https://YOUR-APPROVED-HOST.example/media/hcil-introduction-poster.webp",
  "imageAlt": "A team discussing a project around a table",
  "captionsUrl": "https://YOUR-APPROVED-HOST.example/media/hcil-introduction.en.vtt",
  "captionsLanguage": "en",
  "captionsLabel": "English captions",
  "primary": { "label": "Explore HCIL", "href": "/en/about" },
  "secondary": { "label": "How it is being built", "href": "#how" }
}
```

Replace the example host with a verified HTTPS asset URL. Do not use this placeholder as a real CMS record.

## Verification in the full repository

From PowerShell in the HCIL project root:

```powershell
npm ci
npm run lint
npx.cmd tsc --noEmit
npm run build
```

Then verify `/en` and `/fr` at mobile and desktop widths. Test both image and video records in a non-production database, confirm video does not autoplay, operate all controls by keyboard, verify caption tracks, and test the fallback when the database has no published slider.

No production SQL has been executed and no deployment has been performed by this source update.
