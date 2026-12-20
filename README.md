# Vinay Kumar Simma — AI Engineer & Backend Systems Portfolio

Dark systems-engineer portfolio built with **React 19, TypeScript, Vite, and Tailwind CSS v4**, showcasing verified production AI/ML & streaming engineering systems.

## Highlights
- **Flagship Case Studies**: Agentic RAG & Multi-Agent Platform (`95.8% Context Recall`, `94.2% Faithfulness`, `30/30 CI tests`), Real-Time Financial Fraud Detection (`6.3M+` PaySim events via Kafka + FastAPI + XGBoost), and AI-Augmented Multi-Domain Streaming Lakehouse (Confluent Kafka + Avro + DuckDB/dbt + Claude API).
- **Verified Visual Artifacts Gallery**: Embedded full-resolution screenshots (`public/assets/`) of the Architecture Blueprint, Live Streaming Multi-Agent UI, and RAGAS Evaluation Proof Card with keyboard-accessible lightbox zoom.
- **Interactive LangGraph Execution Trace Replay**: Lets recruiters replay real production queries (`Hybrid TKT-9012`, `Cross-Encoder FIN-204`, `Prompt-Injection Guardrail`) without requiring a live backend.

## Quick Customization
1. Update `PROFILE.linkedinUrl` (and optional project GitHub repo links) in `src/data/portfolioData.ts`.
2. Run locally:
   ```bash
   npm install
   npm run dev
   ```
3. Build production bundle:
   ```bash
   npm run build
   ```

## Free Deployment
- **Vercel (Recommended — 1-click):** Push this folder to GitHub, import the repo on [vercel.com](https://vercel.com), and click **Deploy** (Vite auto-detected).
- **GitHub Pages:** `vite.config.ts` already sets `base: './'`, so the `dist/` folder deploys cleanly to GitHub Pages or Netlify Drop.
