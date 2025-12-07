# ADR-001: Documentation Technology Stack

> **Scope**: Document decision clusters, not individual technology choices. Group related decisions that work together (e.g., "Frontend Stack" not separate ADRs for framework, styling, deployment).

- **Status:** Accepted
- **Date:** 2025-12-07
- **Feature:** chapter-spec

<!-- Significance checklist (ALL must be true to justify this ADR)
     1) Impact: Long-term consequence for architecture/platform/security?
     2) Alternatives: Multiple viable options considered with tradeoffs?
     3) Scope: Cross-cutting concern (not an isolated detail)?
     If any are false, prefer capturing as a PHR note instead of an ADR. -->

## Decision

Documentation technology stack for the AI-NATIVE_BOOK project:

- Platform: Docusaurus v3
- Format: MDX (Markdown with React components)
- Deployment: Static site hosting (Vercel/Netlify)
- Content Structure: Modular chapters in /content/chapters/

## Consequences

### Positive

- Excellent documentation tooling with search, versioning, and internationalization support
- Strong MDX integration allowing interactive components within documentation
- Built-in best practices for documentation sites
- Active community and ecosystem
- SEO-friendly static site generation

### Negative

- Additional build step complexity compared to simple markdown
- Potential lock-in to Docusaurus-specific features
- Learning curve for team unfamiliar with React components in documentation
- Dependency on Node.js ecosystem for build process

## Alternatives Considered

Alternative Stack A: Static site generator (Jekyll + plain Markdown)
- Why rejected: Less interactive capability, limited component integration

Alternative Stack B: Custom React application with MDX loader
- Why rejected: More setup complexity, missing documentation-specific features like search, versioning

Alternative Stack C: GitBook
- Why rejected: Less flexibility for custom components and styling

## References

- Feature Spec: specs/001-chapter-spec/spec.md
- Implementation Plan: specs/001-chapter-spec/plan.md
- Related ADRs: None
- Evaluator Evidence: specs/001-chapter-spec/research.md