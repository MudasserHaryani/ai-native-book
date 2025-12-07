---
id: 2
title: create-ros2-chapter-spec
stage: spec
date: 2025-12-07
surface: agent
model: claude-haiku-4-5-20251001
feature: chapter-spec
branch: 001-chapter-spec
user: user
command: /sp.specify
labels: [spec,ros2,chapter,ai-native-book]
links:
  spec: specs/001-chapter-spec/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/001-chapter-spec/spec.md
 - specs/001-chapter-spec/checklists/requirements.md
tests:
 - none
---

## Prompt

Create a full specification for ONE chapter of the AI-NATIVE_BOOK project.

# Project Context
Book: "Physical AI & Humanoid Robotics – A Complete Course"
Tech Stack: Docusaurus + MDX + Next.js 15 + Tailwind + Spec-Kit Plus + Claude Code
Modules:
1. ROS 2 (Robotic Nervous System)
2. Gazebo & Unity (Digital Twin)
3. NVIDIA Isaac (AI-Robot Brain)
4. Vision-Language-Action (VLA)

Follow the global Constitution and official docs only.

# Specification Must Include
- Purpose & Scope
- Target Audience
- Learning Outcomes
- Core Concepts
- Required Knowledge
- Required Tools (ROS 2, Gazebo, Unity, Isaac, Jetson, RealSense, etc.)
- Technical Level
- Detailed Section Outline
- ASCII figures if useful
- Needed examples or code snippets
- Real-world robotics links
- Dependencies
- Success Criteria
- Constraints (accuracy, MDX-ready, no hallucinations)
- Not Included (to avoid scope creep)

# Success Criteria
- MDX-ready, structured, unambiguous
- Technically correct, matches official robotics documentation
- Directly usable for /sp.plan and /sp.tasks
- No vague or filler content

# Constraints
- Markdown/MDX only
- No images (ASCII allowed)
- Code only when essential
- Must fit the 4-module course structure

# Out of Scope
- Full chapter writing
- Backend/RAG/auth
- Student assignments
- Marketing or fluff
- Hardware buying guides (unless required)
- Ethics/history sections beyond necessary context

Return the full specification following these rules.

## Response snapshot

Created a comprehensive specification for the ROS 2 - Robotic Nervous System chapter of the AI-NATIVE_BOOK project. The specification includes:

- User stories for different types of learners (fundamentals, implementation, advanced patterns)
- Functional requirements covering ROS 2 architecture, examples, and practical applications
- Success criteria with measurable outcomes
- Quality checklist validation

The spec follows the AI-NATIVE_BOOK constitution with MDX-ready formatting, technical accuracy, and focus on the 4-module course structure.

## Outcome

- ✅ Impact: Complete chapter specification for ROS 2 module created
- 🧪 Tests: none
- 📁 Files: spec.md and requirements checklist created
- 🔁 Next prompts: /sp.clarify or /sp.plan for implementation
- 🧠 Reflection: Specification addresses all required elements with clear learning outcomes

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): All checklist items validated
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin chapter implementation