# Ryan Rucker Portfolio

A responsive Next.js portfolio built from the supplied biography, portraits, and visual mockups.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` followed by `npm start`. Run `npm run typecheck` for TypeScript checks.

## Pages

The site includes Home, About, Ventures, Social Impact, Ideas & Insights, Media, and Contact. The insights section includes seven individual articles. Navigation, search, mobile menu, contact form, and newsletter form are interactive.

## Form submissions

Contact messages and subscription requests are recorded as JSON lines in `.data/contact.jsonl` and `.data/subscribe.jsonl` on the server. Set `SUBMISSIONS_DIR` to use a different directory. The application needs a writable persistent volume for these records to survive deployments. Serverless hosting typically requires replacing the file storage adapter in `lib/submissions.ts` with a persistent database or a delivery service. The forms record requests and do not send email or manage a mailing list. Connect a chosen email or newsletter provider before using them for production communications.

## Content and launch notes

The biography and venture descriptions are based on the supplied client information. The seven editorial perspectives are newly drafted copy and should be approved by Ryan before publication. The Black Enterprise mention is based on the supplied biography and has no original article URL yet. The NYC Health + Hospitals announcement links to the published source. Confirm all business details, affiliation wording, photography permissions, and external links before launch.

Edit `lib/content.ts` for navigation, ventures, focus areas, and articles. Main page components live in `app/`, shared components in `components/`, and styling in `app/styles.css`.

## Images

Ryan’s portraits were supplied in the archive. The hero image is horizontally flipped to match the reference composition. Illustrative images are from Unsplash and Pexels.

- Architecture — https://images.unsplash.com/photo-1486406146926-c627a92ad1ab
- City — image ID 1518391846015-55a9cc003b25
- Technology — image ID 1498050108023-c5249f4df085
- Youth — image ID 1529390079861-591de354faf5
- Mental health — image ID 1573497620053-ea5300f94f21
- Literacy — image ID 1516321318423-f06f85e504b3
- Community — https://www.pexels.com/photo/6147369/

Illustrative photographs do not depict the client’s actual businesses or programs.

Additional editorial photography uses Unsplash image IDs 1441986300917-64674bd600d8, 1521737711867-e3b97375f902, 1522202176988-66273c2fd55f, and 1517457373958-b7bdd4587205.
