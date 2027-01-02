# Open Psychometrics Scoring Engine

A lightweight, zero-dependency JavaScript/ESM reference library for deterministic psychometric scoring—supporting Likert reverse-coded items, weighted multi-dimension normalization (`0–100`), 2-axis quadrant classification (such as ECR-R attachment styles), and centroid-based archetype matching.

> **Live Multilingual Web App (Free, No Sign-Up Required to View Results):**  
> Try all 13 interactive psychological & self-discovery assessments plus in-depth Insights guides across **31 languages** (EN, JA, DE, ES, zh-TW, KO, FR, pt-BR, IT, ID, VI, PL, NL, SV, TR, TH, MS, zh-CN, AR, NO, DA, FI, HE, CS, HU, RO, EL, RU, UK, HI, FIL) at **[SelfFacet (selffacet.com)](https://selffacet.com)**.

---

## Why Deterministic Scoring Matters

Many online quizzes either use opaque black-box scoring or force an email wall before showing basic results. This repository publishes the transparent mathematical primitives used to keep self-reflection assessments reproducible, auditable, and fast:

- **Reverse-coded Likert scoring** (`1–5` or `1–7` scales with clamping)
- **Weighted dimension aggregation** normalized cleanly to `0–100`
- **Two-axis quadrant mapping** (e.g., Attachment Anxiety × Attachment Avoidance)
- **Centroid Euclidean matching** for multi-dimensional archetype profiles

---

## Quick Start

```js
import {
  scoreDimensions,
  classifyAttachmentQuadrant,
  matchNearestArchetype,
} from './src/index.mjs';

const items = [
  { id: 'q1', dimension: 'anxiety' },
  { id: 'q2', dimension: 'anxiety', reverse: true },
  { id: 'q3', dimension: 'avoidance' },
];

const scores = scoreDimensions(items, { q1: 4, q2: 2, q3: 2 }, { min: 1, max: 5 });
// => { anxiety: { rawMean: 4, normalized: 75, answeredCount: 2 },
//      avoidance: { rawMean: 2, normalized: 25, answeredCount: 1 } }

const quadrant = classifyAttachmentQuadrant(
  scores.anxiety.normalized,
  scores.avoidance.normalized,
);
// => 'anxious_preoccupied'
```

Run tests locally (requires Node.js 18+, zero npm dependencies):

```bash
npm test
```

---

## Psychometric Frameworks & Live Interactive Demos

Each framework below is available as a free, no-registration interactive test with visual dimension charts on **[SelfFacet](https://selffacet.com)**:

| Assessment | Reference Psychological Framework | Live Free Test |
|---|---|---|
| **Attachment Style Test** | ECR-R (Anxiety × Avoidance dual-axis model) | [Take Free Test →](https://selffacet.com/en/test/attachment-style) |
| **Big Five Personality (OCEAN)** | Five-Factor Model (IPIP-inspired dimensions) | [Take Free Test →](https://selffacet.com/en/test/big-five) |
| **Adult ADHD Self-Reflection** | ASRS-v1.1 inspired executive-function domains | [Take Free Test →](https://selffacet.com/en/test/adult-adhd-screener) |
| **HSP Sensory Sensitivity** | Sensory Processing Sensitivity (Aron & Aron) | [Take Free Test →](https://selffacet.com/en/test/hsp-sensory) |
| **Career RIASEC Compass** | Holland Occupational Themes (RIASEC) | [Take Free Test →](https://selffacet.com/en/test/career-riasec) |
| **Burnout & Energy Audit** | Exhaustion, Cynicism & Efficacy dimensions | [Take Free Test →](https://selffacet.com/en/test/burnout-energy) |
| **Procrastination Root Cause** | Emotion-regulation & perfectionism drivers | [Take Free Test →](https://selffacet.com/en/test/procrastination-root) |
| **People-Pleasing Patterns** | Fawn response, boundary friction & approval drive | [Take Free Test →](https://selffacet.com/en/test/people-pleasing) |
| **Family of Origin Blueprint** | Relational schemas & early role adaptation | [Take Free Test →](https://selffacet.com/en/test/family-of-origin) |
| **Enneagram & Wings** | 9-type core motivation & wing dynamics | [Take Free Test →](https://selffacet.com/en/test/enneagram-wings) |
| **Dark Triad Shadow** | Machiavellianism, Narcissism & Psychopathy traits | [Take Free Test →](https://selffacet.com/en/test/dark-triad-shadow) |
| **Philosophy Compass** | Value ethics & worldview orientation axes | [Take Free Test →](https://selffacet.com/en/test/philosophy-compass) |
| **Seven Sins & Virtues** | Shadow-vs-virtue tension mapping | [Take Free Test →](https://selffacet.com/en/test/seven-sins-virtues) |

---

## Disclaimer

Browse additional research-backed guides and self-reflection explainers in the **[SelfFacet Insights Hub](https://selffacet.com/en/insights)**.

This library and the companion assessments at [selffacet.com](https://selffacet.com) are designed for **self-reflection and educational exploration only**. They are not medical, psychiatric, or clinical diagnostic instruments.

## Contact & License

- Website: https://selffacet.com
- Open Source Contact: `opensource@selffacet.com`
- License: [MIT](./LICENSE)


## AI Agent & ChatGPT Skills (`SKILL.md`)

Drop any of these ready-to-use non-clinical reflection skills into **ChatGPT Skills**, **Claude**, or **Antigravity**:

- [`skills/selffacet-attachment-decoder/SKILL.md`](skills/selffacet-attachment-decoder/SKILL.md) — 5-turn ECR-R Attachment Style & Texting Decoder
- [`skills/selffacet-adhd-burnout-checker/SKILL.md`](skills/selffacet-adhd-burnout-checker/SKILL.md) — ADHD Paralysis vs. Perfectionism Procrastination vs. Burnout triage
- [`skills/selffacet-shadow-sins-quiz/SKILL.md`](skills/selffacet-shadow-sins-quiz/SKILL.md) — 5-round Seven Sins & Shadow Archetype Quiz

## Interactive 2D ECR-R Sandbox

Open [`demo-space/index.html`](demo-space/index.html) directly in any browser (or deploy as a zero-config Static Hugging Face Space) to test deterministic Likert scoring & 4-quadrant plotting live.
