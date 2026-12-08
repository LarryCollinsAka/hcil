-- HCIL public-site bootstrap + homepage hero slider (English + French).
-- Adds only the canonical language/locales needed by the current public site,
-- then inserts the homepage slider into the existing CMS tables.
-- No schema changes; no profile, account, organization, worker or operational writes.
-- Idempotent: canonical records use DO NOTHING; homepage reruns replace only hero_slider.
-- Existing translation status/publication metadata are preserved on conflict.
-- REVIEW before Production. Run only after the matching preflight has been reviewed.

BEGIN;

-- 1) Canonical language records. ISO 639-3 identifiers: eng (English), fra (French).
INSERT INTO public.languages (iso_639_3, iso_639_1, name, native_name, scope, status)
VALUES
  ('eng', 'en', 'English', 'English', 'individual', 'active'),
  ('fra', 'fr', 'French', 'Français', 'individual', 'active')
ON CONFLICT DO NOTHING;

-- Stop if an ISO code was already claimed by a different canonical language.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.languages WHERE iso_639_3 = 'eng' AND iso_639_1 = 'en') THEN
    RAISE EXCEPTION 'Expected English language record (eng/en) is missing or conflicts with existing reference data';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.languages WHERE iso_639_3 = 'fra' AND iso_639_1 = 'fr') THEN
    RAISE EXCEPTION 'Expected French language record (fra/fr) is missing or conflicts with existing reference data';
  END IF;
END $$;

-- 2) Platform locales. English is the codebase default; French falls back to English.
INSERT INTO public.platform_locales
  (language_id, tag, label, direction, status, is_default)
SELECT id, 'en', 'English', 'ltr', 'active', true
FROM public.languages WHERE iso_639_3 = 'eng'
ON CONFLICT DO NOTHING;

INSERT INTO public.platform_locales
  (language_id, tag, label, direction, status, is_default)
SELECT id, 'fr', 'Français', 'ltr', 'active', false
FROM public.languages WHERE iso_639_3 = 'fra'
ON CONFLICT DO NOTHING;

-- Only fill a missing French fallback; do not overwrite an existing editorial choice.
UPDATE public.platform_locales AS fr_locale
SET fallback_locale_id = en_locale.id, updated_at = now()
FROM public.platform_locales AS en_locale
WHERE lower(fr_locale.tag) = 'fr'
  AND lower(en_locale.tag) = 'en'
  AND fr_locale.fallback_locale_id IS NULL;

-- Guard against partial or conflicting locale bootstrap.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.platform_locales WHERE lower(tag) = 'en' AND status = 'active' AND is_default = true) THEN
    RAISE EXCEPTION 'Active default English platform locale is missing or conflicts with existing data';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.platform_locales WHERE lower(tag) = 'fr' AND status = 'active') THEN
    RAISE EXCEPTION 'Active French platform locale is missing or conflicts with existing data';
  END IF;
END $$;

INSERT INTO public.pages (key, template)
VALUES ('home', 'default')
ON CONFLICT (key) DO NOTHING;

WITH home_page AS (
  SELECT id FROM public.pages WHERE key = 'home'
), locale_rows AS (
  SELECT id, tag FROM public.platform_locales
  WHERE lower(tag) IN ('en', 'fr') AND status = 'active'
), slide_blocks AS (
  SELECT
    l.id AS locale_id,
    l.tag,
    CASE WHEN lower(l.tag) = 'fr' THEN
      jsonb_build_array(jsonb_build_object(
        'type', 'hero_slider',
        'props', jsonb_build_object(
          'label', 'À la une',
          'slides', jsonb_build_array(
            jsonb_build_object('id','people','eyebrow','Aperçu en accès anticipé · Personnes. Compétences. Opportunités.','title','Faites connaître vos compétences. Préparez-vous à des opportunités qui les valorisent.','description','HCIL est en cours de développement pour aider chacun à rendre ses compétences visibles et aider les organisations à mieux comprendre les compétences nécessaires à leurs projets.','imageUrl','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85','imageAlt','Une équipe diverse qui travaille ensemble autour d’une table','primary',jsonb_build_object('label','Rejoindre l’accès anticipé HCIL','href','/fr/auth/sign-up'),'secondary',jsonb_build_object('label','Je recrute ou je forme une équipe','href','#for-companies')),
            jsonb_build_object('id','organizations','eyebrow','Pour les organisations et les équipes','title','Partez du travail à réaliser. Clarifiez les compétences nécessaires.','description','Expliquez simplement le résultat attendu. HCIL est en cours de développement pour aider à organiser le travail et réunir les compétences adaptées.','imageUrl','https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=85','imageAlt','Des collègues qui planifient un projet ensemble','primary',jsonb_build_object('label','Découvrir le parcours des organisations','href','#for-companies'),'secondary',jsonb_build_object('label','Comment HCIL est développé','href','#how')),
            jsonb_build_object('id','learning','eyebrow','Montrez ce que vous savez faire','title','Votre expérience ne se résume pas à un titre ou à un diplôme.','description','HCIL est en cours de développement pour vous aider à présenter vos compétences à travers l’apprentissage, des évaluations pratiques et des réalisations concrètes.','imageUrl','https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85','imageAlt','De jeunes adultes qui apprennent et collaborent','primary',jsonb_build_object('label','Créer mon compte','href','/fr/auth/sign-up'),'secondary',jsonb_build_object('label','Découvrir notre approche','href','/fr/about'))
          )
        )
      ))
    ELSE
      jsonb_build_array(jsonb_build_object(
        'type', 'hero_slider',
        'props', jsonb_build_object(
          'label', 'Featured stories',
          'slides', jsonb_build_array(
            jsonb_build_object('id','people','eyebrow','Early access preview · People. Skills. Opportunity.','title','Make your abilities visible. Prepare for opportunities that value them.','description','HCIL is being built to help people make their skills visible and help organizations understand the abilities behind the work they need done.','imageUrl','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85','imageAlt','A diverse team working together around a table','primary',jsonb_build_object('label','Join HCIL early access','href','/en/auth/sign-up'),'secondary',jsonb_build_object('label','I’m hiring or building a team','href','#for-companies')),
            jsonb_build_object('id','organizations','eyebrow','For organizations and teams','title','Start with the work. Understand the skills it needs.','description','Explain the result you need in everyday language. HCIL is being built to help turn that need into clear tasks and bring the right abilities together.','imageUrl','https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=85','imageAlt','Colleagues planning a project together','primary',jsonb_build_object('label','Explore the employer journey','href','#for-companies'),'secondary',jsonb_build_object('label','How HCIL is being built','href','#how')),
            jsonb_build_object('id','learning','eyebrow','A stronger way to show what you know','title','Your experience is more than a job title or a certificate.','description','HCIL is being built to help you present your skills through learning, practical assessments and work you can demonstrate.','imageUrl','https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85','imageAlt','Young adults learning and collaborating','primary',jsonb_build_object('label','Create your account','href','/en/auth/sign-up'),'secondary',jsonb_build_object('label','Discover our approach','href','/en/about'))
          )
        )
      ))
    END AS blocks,
    CASE WHEN lower(l.tag) = 'fr' THEN 'HCIL : des compétences concrètes pour des opportunités réelles' ELSE 'HCIL: skills, people and work connected' END AS page_title,
    CASE WHEN lower(l.tag) = 'fr' THEN 'Découvrez comment HCIL aide les personnes et les organisations.' ELSE 'Discover how HCIL helps people and organizations.' END AS meta_description,
    CASE WHEN lower(l.tag) = 'fr' THEN '/' ELSE '/' END AS page_path
  FROM locale_rows l
)
INSERT INTO public.page_translations (page_id, locale_id, path, title, meta_title, meta_description, blocks, blocks_version, status, published_at)
SELECT hp.id, sb.locale_id, sb.page_path, sb.page_title, sb.page_title, sb.meta_description, sb.blocks, 2, 'published', now()
FROM home_page hp CROSS JOIN slide_blocks sb
ON CONFLICT (page_id, locale_id) DO UPDATE SET
  blocks = (
    SELECT COALESCE(jsonb_agg(value ORDER BY ordinality), '[]'::jsonb)
    FROM jsonb_array_elements(public.page_translations.blocks) WITH ORDINALITY AS blocks(value, ordinality)
    WHERE value->>'type' <> 'hero_slider'
  ) || EXCLUDED.blocks,
  blocks_version = GREATEST(public.page_translations.blocks_version, 2),
  -- Preserve status and published_at for an existing translation.
  updated_at = now();


COMMIT;
