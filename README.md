# Sulagna Bhattacharya · Portfolio / 01

Use Node 22 and run npm ci followed by npm run dev. Open http://localhost:3000. For production run npm run build then npm start. No external service is required.

## Content
Edit app/projects.json. Keep categories Individual, Collaborative or Ongoing. Add caseStudy and demo URLs when ready. The three frame choices are browser, desktop and phone. Rebuild after changing media. Add authentic screenshots to public using the following exact names.

- Mazey.png
- MoodiFy.png
- SmartDesk.png
- TrackLy.png
- MPLADS-Sanchalan.png
- Expenso.png
- XianSo.png

Add a transparent portrait cutout at public/portrait.png to replace the monogram. Replace public/Resume.pdf when updating your résumé. Review personal details and project URLs before publication. This version includes the résumé in the public folder.

## GitHub activity
Optional server-only GITHUB_TOKEN in .env.local enables the GitHub GraphQL contribution calendar at build time. Never commit tokens. Without the token the profile link remains available. Rebuild for new data. No scheduled synchronization yet.

## Development
app/page.tsx contains section copy. app/widgets.tsx contains grades, menu, email and signature. The signature is typeset pending an authentic asset. Detailed case studies, certificates, academic coursework, project activity sync and blog are future work.
For optional Chrome smoke tests start the production server and run node check.mjs. If playwright-core is absent install it with npm install --no-save playwright-core@1.66.0. Set CHROME_PATH if Chrome is outside the usual Windows path.
