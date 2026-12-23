# Club Apple website

Next.js and Tailwind 4.

```bash
npm install
npm run dev   # http://localhost:3000
```

- `src/app/page.tsx`: home. `src/app/(pages)`: inner pages.
- `src/lib/club.ts`: contact details, navigation and links to the club's external systems.
- `src/lib/hours.ts`: opening hours and holiday exceptions, always in Idaho Falls time.
- `src/lib/week.ts`: weekly fixtures with a fixed time. The full timetable is the club's own calendar.
- `src/lib/programs.ts`: content of `/programs/[slug]`.
- `src/components/trial-form.tsx`: validates only. It sends nothing until the club decides where leads go.
- `public/images`: the club's own photos. `strength-floor`, `tennis`, `sauna` and `club-entry` were enlarged with Real-ESRGAN blended with the original.

Before launch: confirm the club's facts with the client (hours, founding year, awards, trial length), connect the form, and remove `robots: noindex` in `src/app/layout.tsx`.
