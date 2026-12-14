# Backr

Startup and investor networking platform connecting startup founders with investors, featuring AI-powered startup scoring, pitch deck summarization, smart matching, and messaging.

## Features

- **Role Dashboards**: Dedicated dashboard views for startups, investors, pitch decks, AI scores, and user profiles (`/dashboard/*`).
- **AI Audit & Summaries**: Genkit AI flows (`src/ai/flows/`) for startup viability scoring, pitch deck summarization, conversation summaries, and smart startup-investor matching.
- **Authentication & Messaging**: Login flow (`(auth)/login`) and real-time style chat interface.

## Tech Stack

- **Framework**: Next.js 15, React 18, TypeScript
- **Backend & AI**: Firebase, Google Genkit (`@genkit-ai/googleai`)
- **UI**: Tailwind CSS, shadcn/ui, Lucide Icons, Recharts

## Getting Started

```sh
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start the Next.js development server on port `9002`
- `npm run genkit:dev` — Start the Genkit developer UI
- `npm run build` — Build for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Type-check with TypeScript

## License

This project is licensed under the [MIT License](LICENSE).
