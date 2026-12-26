# Jake's Resume in React (no LaTeX)

The [Jake's Resume](https://github.com/jakegut/resume) template rebuilt in React and plain CSS. Edit one JSON file, open it in a browser, and save it as a PDF. You don't need LaTeX or Overleaf.

![Sample resume in the Jake's Resume layout, rendered with React](docs/sample.png)

[See the sample PDF](docs/sample.pdf)

## Quick start

You need Node 20.19 or newer.

```bash
git clone https://github.com/Mubeen-jawed/jakes-resume-react.git
cd jakes-resume-react
npm install
npm run dev
```

1. Open the address Vite prints.
2. Edit `resume.json`. The page updates as you save.
3. Click **Print / Save as PDF** and choose "Save as PDF". Use Letter paper and turn off "Headers and footers".

The PDF contains real, selectable text, not an image.

## What it does

- Matches the original's type sizes: 11pt body, 10pt bullets, 12pt small-caps headings with a rule
- Uses Computer Modern, the LaTeX typeface, with the fonts included
- Tightens spacing in three steps when your content runs slightly over one page
- Lets you reorder or hide sections with `sectionOrder`

If your content still doesn't fit after the third step, it runs onto a second page. Cut a bullet or two.

## Use the component in your own app

Copy these into your project:

- `src/ResumeDocument.tsx`
- `src/useOnePageFit.ts`
- `src/types.ts`
- `src/resume.css`
- `public/fonts/`

```tsx
import ResumeDocument from "./ResumeDocument";
import "./resume.css";

<ResumeDocument resume={resume} />;
```

In Next.js, add `"use client"` to the top of `ResumeDocument.tsx`.

## Data format

Every section is optional. The full types are in [`src/types.ts`](src/types.ts).

```json
{
  "name": "Jordan Lee",
  "contact": { "email": "jordan@example.com", "github": "github.com/your-name" },
  "experience": [
    {
      "company": "Brightwave Analytics",
      "role": "Full Stack Engineer",
      "startDate": "Mar 2023",
      "endDate": "Present",
      "location": "Austin, TX",
      "bullets": ["Added Redis caching to the three heaviest API endpoints, cutting database CPU by about 40%."]
    }
  ],
  "skills": [{ "label": "Languages", "items": ["TypeScript", "Python"] }]
}
```

The person and companies in `resume.json` are made up.

## Resume checklist for developers

[docs/resume-checklist.md](docs/resume-checklist.md) lists seven things to check before you send a developer resume, with the points each one is worth in the ResumeForDev score.

## Want help writing it?

This repo handles the layout only. I also build [ResumeForDev](https://resumefordev.com), an AI resume builder for software engineers that uses this same layout. It asks follow-up questions about your work and removes any number or skill you didn't give it. The first resume is free with an account.

If you already have a resume, the [ATS checker](https://resumefordev.com/ats-checker) is free and needs no sign-up.

## Credits and licenses

- Original LaTeX template: [jakegut/resume](https://github.com/jakegut/resume) by Jake Gutierrez, MIT ([copy](docs/LICENSE-jakes-resume.txt))
- Fonts: [Computer Modern Unicode](http://cm-unicode.sourceforge.net/) by Andrey V. Panov, SIL Open Font License 1.1 ([copy](public/fonts/OFL.txt))
- Contact icons: [Font Awesome Free](https://fontawesome.com/license/free), CC BY 4.0
- Code in this repo: [MIT](LICENSE)

This is an independent port and isn't affiliated with Jake Gutierrez.
