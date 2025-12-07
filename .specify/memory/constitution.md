# AI-NATIVE_BOOK Constitution

## Core Principles

### I. Quality & Accuracy Standards
Zero hallucinations. Zero unexplained claims. All technical content must be sourced from official documentation: ROS 2, Gazebo, Unity, NVIDIA Isaac, OpenAI, Docusaurus, Next.js, Tailwind, MDX. All explanations must be verifiable, correct, and aligned with real-world robotics & AI engineering practices. Writing style: clear, educational, concise, expert-level, and future-proof.

### II. Code Standards
All code must follow official best practices. TypeScript strict mode required for all frontend code. Next.js 15 + MDX + Tailwind only (no external UI libs except shadcn/ui). Components must be: Reusable, Accessible (ARIA + keyboard navigation), Mobile-first, Minimal bundle size (<150KB total, excluding images). All code must be runnable and include correct file paths.

### III. Book Standards
Book built with Docusaurus + MDX. All chapters stored in /content/chapters/. Each chapter: Must be structured, consistent, and readable. Must explain the Physical AI & Humanoid Robotics curriculum accurately. Must align with the 4 modules: 1. ROS 2 – Robotic Nervous System, 2. Gazebo & Unity – Digital Twin, 3. NVIDIA Isaac – AI Robot Brain, 4. VLA (Vision-Language-Action). No fluff, no repetition, no filler content.

### IV. Development Workflow (applies to EVERY chapter/paper)
1. Run /sp.specify → generate a clean specification.
2. Run /sp.clarify → refine scope and remove ambiguities.
3. Run /sp.plan → produce a detailed, actionable development plan.
4. Run /sp.tasks → produce small, clear tasks.
5. Run /sp.implement → write the actual chapter content or code.
6. Always follow constitution rules during every step.

### V. Project Goals
Create a complete textbook for the Physical AI & Humanoid Robotics course. Deploy the site using: Next.js 15, Tailwind CSS, MDX, Vercel. Build a RAG chatbot using: FastAPI, OpenAI Agents/ChatKit SDKs, Neon Postgres, Qdrant Cloud. Later modules may add: Signup/Signin using Better-Auth, Personalized chapters, Urdu translation mode.

### VI. Style & Formatting Rules
Use simple, modular components. Follow consistent formatting across all chapters. Ensure all technical explanations are accurate and verifiable. Maintain educational focus with clear examples and practical applications.

## Additional Constraints
- No invention of APIs, data, or contracts without official documentation references
- Never hardcode secrets or tokens; use .env and docs
- Prefer smallest viable diff; do not refactor unrelated code
- Cite existing code with code references (start:end:path); propose new code in fenced blocks
- Keep reasoning private; output only decisions, artifacts, and justifications

## Development Workflow
- All technical content must be sourced from official documentation
- All code must follow official best practices
- All chapters must align with the 4 modules of Physical AI & Humanoid Robotics curriculum
- All changes must go through the 6-step workflow: specify → clarify → plan → tasks → implement
- All implementations must follow the constitution rules

## Governance
This constitution supersedes all other practices and guidelines for the AI-NATIVE_BOOK project. All PRs/reviews must verify compliance. Amendments require documentation, approval, and migration plan. All implementations must align with the 4 modules of Physical AI & Humanoid Robotics curriculum.

**Version**: 2.0.0 | **Ratified**: 2025-12-07 | **Last Amended**: 2025-12-07
