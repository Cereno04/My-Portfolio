# Marlon Cereño — Portfolio (React + Vite)

## Run
```bash
npm install
npm run dev      # local server
npm run build    # production files in dist/
```

## Structure
```
src/
  main.jsx        entry point, loads styles
  App.jsx         layout + page switching
  data/           your content (edit here)
  hooks/          useHashRoute, useClock
  components/
    layout/       Sidebar, Header
    ui/           reusable pieces
  pages/          one file per page
  styles/         CSS (import order matters)
public/           static files
```

## Before publishing
- `src/data/profile.js`: set your email and GitHub URL.
- Put your CV at `public/resume.pdf`.
- Replace placeholders: photo, schools, company name, projects, certificates, testimonials.
- Check the skill percentages and "2+ years".
