# Verge Robotics FTC Team 23250 — Website V2

Static website designed for GitHub + Vercel. No build step required.

## Pages
- `index.html` Home
- `robot.html` Robot/mechanisms/programming
- `team.html` Team
- `competitions.html` Schedule/results/gallery

## Student-editable content
- `updates.js`: news cards, competition schedule, and photo galleries
- `photos/`: upload images and keep the filenames referenced by the page/content file
- `photos/logo.png`: add/replace the team logo (same filename)
- Homepage: includes a visible “What’s new in V2.0” section
- Footer: shows the `WEBSITE V2.0` badge on every page

## Deploy
Vercel project settings: Framework preset `Other`, Root Directory `.`, Build Command blank, Output Directory `.`. Connect the GitHub repository; pushes to `main` automatically deploy.

## Edit workflow
1. Pull the latest `main` in VS Code (or open files directly on GitHub).
2. Edit text in the HTML pages, or data in `updates.js`.
3. Add images to `photos/`; use JPG/PNG/WebP and simple filenames.
4. Preview by opening `index.html` in a browser. For best preview, use VS Code Live Server.
5. Commit and push to `main`; Vercel publishes automatically.

See `STUDENT_WEBSITE_GUIDE.docx` for the step-by-step guide.
