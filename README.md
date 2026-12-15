<div align="center">

<img src="public/images/brand-mark.svg" width="100" alt="AquaMind AI Logo"/>

# AquaMind AI Agent

### Evidence-Grounded Intelligence for Reverse Osmosis Operations

Autonomous Diagnostic Investigations Â· Engineering Intelligence Â· Human-Led Decisions

<br/>

[![Explore Showcase](https://img.shields.io/badge/Explore-Official_Showcase-07658A?style=for-the-badge&logo=githubpages&logoColor=white)](https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/)
[![Try AquaMind](https://img.shields.io/badge/Try-AquaMind_AI-102D3A?style=for-the-badge&logo=vercel&logoColor=white)](https://aquamindai-agent-git-main-mohammed-tariq1.vercel.app/)
[![Source Code](https://img.shields.io/badge/Agent-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/xmohamedtariq/AquaMindAI-Agent)

<br/>

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0891B2?style=flat-square&logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![MCP](https://img.shields.io/badge/Integration-MCP-07658A?style=flat-square)

<br/>

<a href="https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/">
  <img src="public/images/social-preview.jpg" width="950" alt="AquaMind AI Official Showcase"/>
</a>

<br/>

[Overview](#overview) â€¢
[Product Experience](#product-experience) â€¢
[Architecture](#system-architecture) â€¢
[Verification](#engineering-verification) â€¢
[Documentation](#documentation) â€¢
[Developer](#developer)

</div>

---

## Overview

**AquaMind AI Agent** is an autonomous engineering decision-support system designed to investigate operational abnormalities in reverse osmosis (RO) desalination and water treatment systems.

It combines operational data analysis, autonomous agent workflows, engineering knowledge retrieval, structured diagnostic reasoning, and persistent incident memory to help engineers understand changes in system performance and identify appropriate verification actions.

Rather than simply reporting abnormalities, AquaMind connects operational observations to engineering evidence and produces structured diagnostic hypotheses.

> **Engineering evidence. Intelligent investigations. Human-led decisions.**

This repository contains the official interactive showcase of AquaMind AI Agent, bringing together its product experience, technical architecture, engineering evaluations, documentation, and collaboration opportunities.

---

## Project Ecosystem

| Platform | Description | Access |
|---|---|---|
| Official Showcase | Interactive product and engineering presentation | [Explore Website](https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/) |
| AquaMind AI Agent | Main web-based investigation workspace | [Launch Agent](https://aquamindai-agent-git-main-mohammed-tariq1.vercel.app/) |
| Streamlit Edition | Alternative interactive investigation interface | [Open Streamlit](https://aquamindai-agent.onrender.com/) |
| Agent Repository | Core implementation, specifications and evidence | [View Repository](https://github.com/xmohamedtariq/AquaMindAI-Agent) |
| Developer Portfolio | Professional profile and engineering projects | [View Portfolio](https://mohammed-tariq-portfolio.netlify.app/) |

---

## Product Experience

<div align="center">

<a href="public/images/agent-dashboard.webp">
  <img src="public/images/agent-dashboard.webp" width="950" alt="AquaMind AI Diagnostic Investigation Workspace"/>
</a>

<sub>Original AquaMind AI investigation workspace â€” illustrative operational data.</sub>

</div>

### Explore the Interactive Showcase

| Feature | Description |
|---|---|
| Sample Investigation | Explore a worked engineering investigation of declining permeate flow. |
| Investigation Lab | Analyze synthetic operational datasets through interactive engineering charts. |
| Engineering Case Library | Explore eight controlled diagnostic scenarios and their recorded outcomes. |
| Execution Replay | Follow recorded agent tool calls and observations step by step. |
| Interactive Architecture | Understand the agent's investigation stages, tools and execution boundaries. |
| Product Tour | Explore the original interface through five interactive dashboard views. |
| Engineering Trust Center | Inspect verification records, evaluation methodology and supporting evidence. |
| Documentation Center | Access technical guides, data requirements and integration references. |
| Business Impact Calculator | Estimate lost water production and associated gross production value. |
| Pilot & Collaboration | Explore opportunities for controlled testing and independent validation. |
| Project Films | Introductory film and end-to-end demonstration â€” publication pending. |

---

## Core Capabilities

- **Autonomous Investigation:** Bounded agent-driven analysis of reverse osmosis operational abnormalities.
- **Operational Intelligence:** Analysis of pressure, flow, recovery, salt rejection and other relevant operating indicators.
- **Evidence-Grounded Diagnosis:** Engineering hypotheses supported by operational observations and knowledge sources.
- **MCP Integration:** Structured access to engineering knowledge through the Model Context Protocol.
- **Persistent Memory:** SQLite-based incident memory supporting investigation continuity.
- **Safety-Aware Execution:** Permission enforcement, cost limits, turn limits and documented termination conditions.
- **Engineering Reporting:** Structured investigation findings and verification recommendations.
- **Human Oversight:** Engineers retain responsibility for physical operational decisions.

---

## System Architecture

AquaMind follows a bounded autonomous execution loop:

**Plan â†’ Act â†’ Observe â†’ Reflect â†’ Decide**

```mermaid
flowchart TD
    A["Operational Data"] --> B["Data Validation"]
    B --> C["KPI Analysis & Anomaly Detection"]
    C --> D["Evidence Retrieval"]

    K["Engineering Knowledge / MCP"] --> D
    M["Persistent Incident Memory"] --> D

    D --> E["Diagnostic Reasoning"]
    E --> F{"Sufficient Evidence?"}

    F -->|Yes| G["Diagnostic Hypothesis"]
    F -->|No| H["Insufficient Evidence"]

    G --> I["Engineering Report"]
    H --> I

    I --> J["Human Engineering Review"]

    classDef aqua fill:#e6f2f7,stroke:#07658a,color:#102d3a
    class A,B,C,D,E,G,I aqua
```

### Approved Agent Tools

| Stage | Tool |
|---|---|
| Data Validation | `validate_sensor_data` |
| Performance Analysis | `calculate_plant_kpis` |
| Anomaly Detection | `detect_anomalies` |
| Knowledge Retrieval | `search_operational_knowledge` |
| Incident Memory | `search_incident_memory` |
| Diagnostic Analysis | `diagnose_issue` |
| Report Generation | `generate_incident_report` |

Read the complete [Agent Specification](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/agent_spec.md) and [Runtime Architecture](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/docs/REACT_RUNTIME.md).

---

## Engineering Verification

<div align="center">

![Tests](https://img.shields.io/badge/Recorded_Tests-572_Passed-07658A?style=for-the-badge)
![Coverage](https://img.shields.io/badge/Statement_Coverage-100%25-07658A?style=for-the-badge)
![Scenarios](https://img.shields.io/badge/Synthetic_Scenarios-8%2F8-07658A?style=for-the-badge)

![Reference Cases](https://img.shields.io/badge/Reference_Cases-90%2F90-102D3A?style=for-the-badge)
![Rule Variations](https://img.shields.io/badge/Rule_Variations-720%2F720-102D3A?style=for-the-badge)
![Sources](https://img.shields.io/badge/Engineering_Sources-34-102D3A?style=for-the-badge)

</div>

### Recorded Evaluation Results

| Verification Area | Recorded Result | Evidence |
|---|:---:|---|
| Automated Software Tests | **572 Passed** | [Test Report](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/tests_coverage.txt) |
| Statement Coverage | **100%** | [Coverage Report](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/tests_coverage.txt) |
| Controlled CSV Scenarios | **8/8** | [Scenario Evaluation](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/diagnostic_scenario_evaluation.txt) |
| Reference Diagnostic Profiles | **90/90** | [Quality Evaluation](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/diagnostic_quality_evaluation.txt) |
| Synthetic Rule Variations | **720/720** | [Validation Report](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/docs/VALIDATION_RESULTS.md) |
| Engineering Source Registry | **34 Entries** | [Engineering Evaluation](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/diagnostic_quality_evaluation.txt) |
| Hostile Input Protection | **3/3 Blocked** | [Safety Tests](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/hostile_inputs_test.txt) |
| MCP Integration | **Passed** | [MCP Verification](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/mcp_protocol_end_to_end.txt) |
| Persistent Memory | **Passed** | [Memory Verification](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/memory_restart_verify.txt) |
| Permission Enforcement | **Passed** | [Permission Evidence](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/evidence/permission_layer.txt) |

### Investigation Lab

| Dataset Metric | Value |
|---|---:|
| Engineering Datasets | 8 |
| Synthetic Sensor Records | 16,128 |
| Daily Mean Values | 168 |
| Interactive Metric Views | 24 |
| Recorded Execution Traces | 3 |

> [!IMPORTANT]
> These results represent recorded software tests and controlled synthetic evaluations, including one scenario evaluation replay. They do not establish independently validated field accuracy. Real-world plant validation and independent engineering assessment remain future work.

---

## Safety & Responsible AI

AquaMind is designed around evidence-grounded engineering decision support and human oversight.

- No autonomous physical plant control.
- Approved read-only analytical tools.
- Permission-gated persistent writes.
- Bounded execution and cost management.
- Explicit insufficient-evidence outcomes.
- Auditable investigation records.
- Human responsibility for operational decisions.

Diagnostic hypotheses must be reviewed by qualified engineers before operational actions are taken.

---

## Business Impact

The showcase includes an interactive **Business Impact Calculator** that allows visitors to estimate the potential gross value of water production lost during a sustained production decline.

The calculation considers:

- Baseline daily water production.
- Percentage of production decline.
- Water production value.
- Duration of the decline.

These calculations are illustrative estimates, not verified AquaMind savings or demonstrated financial returns.

[Explore the Impact Calculator](https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/#impact)

---

## Technology Stack

<div align="center">

### Frontend & Experience

<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,html,css" alt="Frontend technologies"/>

### Agent & Engineering Ecosystem

<img src="https://skillicons.dev/icons?i=python,fastapi,sqlite" alt="Agent ecosystem technologies"/>

### Development & Deployment

<img src="https://skillicons.dev/icons?i=git,github,githubactions,vercel,vscode" alt="Development and deployment technologies"/>

</div>

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS, Responsive CSS |
| Visual Experience | Lucide Icons, Motion Enhancements, SVG |
| Build System | Vite |
| Code Quality | Oxlint, TypeScript |
| Agent Integration | Python, MCP, SQLite |
| Deployment | GitHub Actions, GitHub Pages |
| Live Agent | Vercel, Render |

---

## Documentation

| Resource | Access |
|---|---|
| Interactive Documentation Center | [Open Documentation](https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/#documentation) |
| Agent Specification | [agent_spec.md](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/agent_spec.md) |
| Runtime Architecture | [REACT_RUNTIME.md](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/docs/REACT_RUNTIME.md) |
| Engineering Validation | [VALIDATION_RESULTS.md](https://github.com/xmohamedtariq/AquaMindAI-Agent/blob/main/docs/VALIDATION_RESULTS.md) |
| Agent Source Code | [AquaMindAI-Agent](https://github.com/xmohamedtariq/AquaMindAI-Agent) |
| Engineering Trust Center | [Explore Verification](https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/#verification) |

---

## Project Structure

```text
AquaMindAI-Agent-Showcase/
â”‚
â”œâ”€â”€ public/
â”‚   â”œâ”€â”€ images/
â”‚   â””â”€â”€ documents/
â”‚
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ components/
â”‚   â”œâ”€â”€ data/
â”‚   â”œâ”€â”€ sections/
â”‚   â”œâ”€â”€ styles/
â”‚   â”œâ”€â”€ App.tsx
â”‚   â””â”€â”€ main.tsx
â”‚
â”œâ”€â”€ scripts/
â”‚
â”œâ”€â”€ .github/
â”‚   â””â”€â”€ workflows/
â”‚       â””â”€â”€ deploy-showcase.yml
â”‚
â”œâ”€â”€ package.json
â”œâ”€â”€ vite.config.ts
â”œâ”€â”€ index.html
â””â”€â”€ README.md
```

---

## Local Development

### Prerequisites

- Node.js 24
- npm
- Git

### Installation

```bash
git clone https://github.com/xmohamedtariq/AquaMindAI-Agent-Showcase.git

cd AquaMindAI-Agent-Showcase

npm ci

npm run dev
```

Open:

```text
http://localhost:5173/
```

The static showcase does not require an agent API key.

### Production Build

```bash
npm run build
npm run preview
```

### Quality Assurance

```bash
npm run lint

node scripts/check-investigation-data.cjs

node scripts/check-launch-readiness.cjs

npm audit --audit-level=high
```

To verify the deployable artifact, use a clean checkout and follow the same order as the Pages workflow. Configure the public URL before building, then check `dist/` against that same URL:

```bash
node scripts/configure-site-url.cjs https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/
npm run build
node scripts/check-public-release.cjs https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/
```

---

## Continuous Integration & Deployment

[![Deploy AquaMind Showcase](https://github.com/xmohamedtariq/AquaMindAI-Agent-Showcase/actions/workflows/deploy-showcase.yml/badge.svg)](https://github.com/xmohamedtariq/AquaMindAI-Agent-Showcase/actions/workflows/deploy-showcase.yml)

The showcase uses GitHub Actions for controlled deployment to GitHub Pages.

```mermaid
flowchart LR
    A["Source Code"] --> B["Install Dependencies"]
    B --> C["Build & Lint"]
    C --> D["Engineering Validation"]
    D --> E["Security & Release Checks"]
    E --> F["GitHub Pages"]
```

Deployment is initiated manually and requires successful completion of the configured release checks.

---

## Project Films

| Film | Description | Status |
|---|---|---|
| Intro Film | Cinematic introduction to AquaMind AI Agent and its engineering purpose. | [Watch Intro Film](https://youtu.be/lFxuoLklYUI) |
| Demo Film | End-to-end demonstration of the autonomous investigation workflow. | [Watch Demo Film](https://youtu.be/jd-OSvMGQy0) |

[Explore Project Films](https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/#videos)

---

## Pilot & Collaboration

AquaMind welcomes collaboration with:

- Water treatment and desalination professionals.
- Reverse osmosis engineers.
- Industrial technology researchers.
- AI and engineering integration partners.
- Organizations interested in controlled pilot evaluations.

The objective is to advance independent validation, engineering reliability, and practical applications of intelligent diagnostic systems.

[Discuss Collaboration](https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/)

---

## Developer

<div align="center">

<img src="https://github.com/xmohamedtariq.png?size=160" width="110" alt="Mohammed Tariq"/>

### Mohammed Tariq

**Mechatronics Engineer & AI Solutions Developer**

AI Agents Â· RAG Â· MCP Integrations  
Data Analytics Â· Intelligent Automation Â· Engineering Intelligence

<br/>

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit_Website-07658A?style=for-the-badge&logo=netlify&logoColor=white)](https://mohammed-tariq-portfolio.netlify.app/)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/)
[![GitHub](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/xmohamedtariq)

</div>

---

## Feedback & Contributions

Feedback, engineering insights, and technical suggestions are welcome.

- [Report an Issue](https://github.com/xmohamedtariq/AquaMindAI-Agent-Showcase/issues)
- [Explore the Core Agent Repository](https://github.com/xmohamedtariq/AquaMindAI-Agent)
- [Connect with the Developer](https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/)

Please do not include confidential operational data in public issues.

---

<div align="center">

<img src="public/images/brand-mark.svg" width="48" alt="AquaMind AI"/>

### AquaMind AI

**Engineering Evidence. Intelligent Investigations. Human-Led Decisions.**

Developed by [Mohammed Tariq](https://github.com/xmohamedtariq)

Â© 2026 AquaMind AI

<br/>

[![GitHub Stars](https://img.shields.io/github/stars/xmohamedtariq/AquaMindAI-Agent-Showcase?style=flat-square&logo=github&color=07658A)](https://github.com/xmohamedtariq/AquaMindAI-Agent-Showcase/stargazers)
[![GitHub Last Commit](https://img.shields.io/github/last-commit/xmohamedtariq/AquaMindAI-Agent-Showcase?style=flat-square&color=07658A)](https://github.com/xmohamedtariq/AquaMindAI-Agent-Showcase/commits/main/)

</div>
