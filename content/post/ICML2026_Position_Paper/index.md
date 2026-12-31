---
title: 'Position Paper Accepted at ICML 2026'
date: '2026-07-09'
summary: Our position paper — *Breaking the Dual Curse of Multilingual AI Requires Socio-Technical Guardrails, Not Post-Hoc Alignment* — has been accepted to the ICML 2026 Position Paper Track.
---

Excited to share that our position paper **"Breaking the Dual Curse of Multilingual AI Requires Socio-Technical Guardrails, Not Post-Hoc Alignment"** has been accepted to the **43rd International Conference on Machine Learning (ICML 2026)** — Position Paper Track.

We argue that multilingual AI safety cannot be retrofitted through post-hoc alignment. Our systematic review documents a **dual curse**:

- **Safety collapse in low-resource languages**: harmful content generation rises to **35%** in low-resource languages, versus **1%** in English.
- **Instruction-following collapse**: capability drops sharply across the same languages.
- **Broken safety pipelines**: across **207 studies**, reward models achieve only **49–50% accuracy** in low-resource languages — equivalent to random chance — undermining RLHF and downstream safety filtering.

Rather than another patch on top of a broken pipeline, we call for **socio-technical guardrails** built in from pre-training: community-led harm specification, multilingual evaluation metrics that jointly balance security and usability, and interventions that treat multilingual safety as a first-class design constraint.

Grateful to my co-authors — **Pureheart Ogheneogaga Irikefe, Adaku Uchendu, Umniya Najaer, Cornelius Adejoro, Patrice Sterling**, and my advisor **Dr. Dongwon Lee** — for a genuinely transdisciplinary collaboration.

Resources:
- [Publication page](/publication/conference-paper-dual-curse-multilingual/)
- [Published paper (PMLR 306)](https://proceedings.mlr.press/v306/lucas26a.html)
- [ICML 2026 Poster Page](https://icml.cc/virtual/2026/poster/67071)
