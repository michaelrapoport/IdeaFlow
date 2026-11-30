![IdeaFlow banner](assets/banner.png)

# IdeaFlow

**An AI-powered patent ideation and concept-refinement workspace built with Next.js, Firebase Genkit, and Three.js.**

[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)](package.json) [![Next.js](https://img.shields.io/badge/Next.js-15.3-000000)](package.json) [![Genkit](https://img.shields.io/badge/Firebase%20Genkit-1.14-ffca28)](package.json) [![Sponsor](https://img.shields.io/badge/Sponsor-GitHub%20Sponsors-ea4aaa)](https://github.com/sponsors/michaelrapoport)

IdeaFlow guides inventors and builders through a structured, cyclic invention workflow: discovering existing solutions, refining the core concept, surfacing technical problems, brainstorming solutions, evaluating tradeoffs, and generating a draft patent summary.

## What Makes It Different

- **Cyclic patent refinement engine:** Moves ideas through dedicated Next.js views (`idea` → `existing-solutions` → `problems` → `solutions` → `analysis` → `patent-summary`) with full state history and one-click undo.
- **9 specialized Genkit AI flows:** Organizes `find-existing-solutions`, `refine-idea`, `generate-initial-problems`, `generate-potential-solutions`, `analyze-selected-solution`, `autonomous-agent`, `define-and-explain-word`, `generate-patent-summary`, and tool-access flows under `src/ai/flows/`.
- **Tool-augmented prompt design:** Defines `searchWeb`, `searchScholar`, and `searchPatents` Genkit tools in `src/ai/flows/leverage-knowledge-tool-access.ts` (currently stubbed with simulated results ready to wire to live search APIs).
- **Inline contextual dictionary:** Lets users select words or phrases via `ContextMenu.tsx` and `Overlay.tsx` to request AI definitions or domain explanations without leaving their workflow.
- **Reactive Three.js backdrop:** Renders an interactive particle field (`Visualization.tsx`) that responds to mouse motion and workflow state.

## Key Capabilities

- Submit an initial invention description and generate existing-solution landscapes and refined idea statements.
- Prioritize AI-generated problems and solutions, inspect benefits, risks, tradeoffs, and newly introduced problems, and fold findings back into the next refinement cycle.
- Run a single-click autonomous refinement cycle (`runAutonomousAgent`) with an accordion view of summary findings and step-by-step thought process (`AgentAnalysisView.tsx`).
- Generate structured draft patent summaries containing Title, Abstract, Background, and Summary of the Invention.

## Tech Stack

- **Framework & UI:** Next.js 15 (App Router, Turbopack), React 18, TypeScript, Tailwind CSS, ShadCN UI / Radix primitives, Lucide React
- **AI & Flows:** Firebase Genkit (`genkit`, `@genkit-ai/googleai`, `@genkit-ai/next`) configured with `googleai/gemini-2.5-flash` and Zod schemas
- **Visuals & Hosting:** Three.js (`three`), Recharts, Firebase App Hosting (`apphosting.yaml`)

## Quick Start

```bash
npm install
# Create .env in the project root with:
# GEMINI_API_KEY=your_google_ai_api_key
```

Run the Genkit flow server and Next.js frontend in two terminals:

```bash
# Terminal 1: Genkit AI flows
npm run genkit:watch

# Terminal 2: Next.js app (port 9002)
npm run dev
```

Open `http://localhost:9002` in your browser.

## Modes & Variants

- **Guided Refinement Mode:** Step-by-step interactive loop across existing solutions, problems, solutions, tradeoff analysis, and iterative re-application.
- **Autonomous Agent Mode:** Executes `autonomousAgentFlow` to run a complete analysis cycle and display a structured summary alongside the agent's thought-process timeline.

## Documentation

- [docs/blueprint.md](docs/blueprint.md) — Core application specification and feature blueprint.

## Support

- **GitHub Sponsors:** https://github.com/sponsors/michaelrapoport
- **Buy Me a Coffee:** https://www.buymeacoffee.com/michaelrapoport
- **Ko-fi:** https://ko-fi.com/michaelrapoport
- **Crypto:**
  - **USDT:** `TRcCpEQnsUTQWg4axgpqmEkkh99uSP8rdC`
  - **FARTCOIN:** `CEA4ngqYSPNMSK381StNp13g6bioNCHBgATJzQYZNAAa`
  - **USDC:** `CEA4ngqYSPNMSK381StNp13g6bioNCHBgATJzQYZNAAa`
  - **ETC:** `0xdfd9ACEF59E0A7ed2F9911BdEEe59301Fae5e79c`

## Author & License

- **Author:** **Michael Rapoport** — michaelrapoport@gmail.com · https://github.com/michaelrapoport
- **License:** All rights reserved — see repository for license status.