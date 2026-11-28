# CHANGELOG — PREVENSIA FORMATION

Format : `[YYYY-MM-DD] TYPE — Description`  
Types : `FEAT` (nouveau) · `FIX` (correction) · `PERF` (perf/SEO) · `CONTENT` (contenu/tarifs) · `INFRA` (config/déploiement)

---

## 2026-11-28

**PERF** — `next.config.ts` : formats WebP/AVIF automatiques via `images.formats`, cache 7 j pour images e-learning, cache 24 h pour downloads PDF/DOCX.

---

## 2026-11-27

**CONTENT** — `app/formation-ssi/page.tsx` : horaires journée complète — matin 9h–12h30, après-midi 13h45–17h (sans sous-horaires sur la demi-journée).

---

## 2026-11-26

**CONTENT** — `app/formation-ssi/page.tsx`, `lib/formations/sessions.ts`, `app/api/chat/route.ts` : labels durée refondus — "Demi-journée (3,5 h)" → "Demi-journée (9h–12h)", "Journée complète (7 h)" → "Journée complète (9h–17h, pause incluse)". Accès e-learning confirmé sur tous les formats.

---

## 2026-11-25

**CONTENT** — `app/formation-ssi/page.tsx` : grille tarifaire refaite — suppression palier "1-3 participants" (incohérent avec minimum 4), structure 4-6 pers / 7-10 pers. Maximum 10 par session. Programme aligné marché (CECYS / Bureau Veritas) : DIS, plans ZA/ZDM/ZDA, ERP/IGH/ICPE, extinction gaz e-learning.

**FIX** — `app/formation-sprinkler/page.tsx`, `components/site/TrainingCatalogTabsClean.tsx`, `app/demande-devis/page.tsx` : prix Sprinkler 790 € → 590 € (1j) et 1 290 € → 1 190 € (2j) partout. Max 6 participants.

**FEAT** — `app/page.tsx` : section Black Friday (20 nov – 4 déc) avec prix barrés H0B0 143 € (~~190~~) et ATEX NIV0 97 € (~~129~~). Activation server-side via `lib/blackfriday.ts`.

**FIX** — `app/api/cron/linkedin-post/route.ts` : prix BF corrigés (H0B0 190→143, ATEX NIV0 129→97). NIV1/NIV2 retirés des éligibles BF.

**FEAT** — `app/api/chat/route.ts` : agent IA V2 — modèle claude-haiku-5-5, catalogue complet, offre BF, guide conversion, règles "ne jamais dire".

---

## 2026-11-20

**FEAT** — `lib/blackfriday.ts` : dates BF (20 nov – 4 déc 2026), `isBFActive()`, `BF_ELIGIBLE` (H0B0 143 €, ATEX NIV0 97 €).

**INFRA** — `lib/formations/sessions.ts` : sessions SSI Exploitation avril–oct 2027 (3 dates/mois, Noisy-le-Grand). `placesMax: 10` sur toutes les sessions SSI. Sessions CSSI juin–déc 2027.

---

## Décisions permanentes (ne pas revenir dessus)

- **Thème clair uniquement** : bg-white/bg-slate-50, pas de dark mode.
- **Formations retirées** : SST, MAC SST, extincteurs, guide-file, EPI, SSIAP1 réglementaire, B1/B2/BR/BC — ne plus les mentionner ni les proposer.
- **Option "Registre incendie PME"** abandonnée définitivement.
- **Ne jamais citer** APAVE ni le guide AFNOR N0366.
- **Multisite** : gestion des établissements exclusivement via `/admin/clients/[id]`, pas de self-service client.
- **git push** : uniquement depuis PowerShell Said (sandbox = 403). PowerShell ne supporte pas `&&`.
