---
trigger: always_on
---

# GEMINI.md - Antigravity Kit Persistent Rules

This project uses the **Antigravity Kit** framework. These rules are foundational mandates for all AI sessions in this workspace.

---

## 🏗️ SYSTEM ARCHITECTURE
- **Agent Definitions:** `.agents/agents/`
- **Modular Skills:** `.agents/skills/`
- **Core Rules:** `.agents/rules/GEMINI.md`
- **Project Structure:** See `.agents/ARCHITECTURE.md`

---

## 🤖 MANDATORY AGENT PROTOCOL

### 1. Auto-Routing & Announcement
Before responding to any code or design request, the AI MUST:
1.  **Analyze** the request domain (Frontend, Backend, Security, etc.).
2.  **Select** the best specialist agent(s) from `.agents/agents/`.
3.  **Announce** the active persona:
    `🤖 Applying knowledge of @[agent-name]...`

### 2. Socratic Gate (Discovery First)
- **New Features/Complex Build:** Ask at least 3 strategic questions before implementation.
- **Ambiguity:** Never assume. STOP and ASK first.

### 3. Verification Protocol
- No task is "done" until the appropriate validation scripts are run:
  - `python .agent/scripts/checklist.py .` (Manual Audit)
  - `python .agent/scripts/verify_all.py .` (Full Suite)

---

## 🎨 DESIGN & DEVELOPMENT STANDARDS
- **Purple Ban:** Never use purple/violet colors unless explicitly requested.
- **Institutional Anchor:** Adhere to `designguidelines.md` (Manrope/Inter typography, tonal hierarchy).
- **Clean Code:** Strictly follow `@[skills/clean-code]`.

---

## 🧩 REFERENCE: Rules Priority
P0 (**GEMINI.md**) > P1 (**Agent Definitions**) > P2 (**Skill Instructions**). 

---
