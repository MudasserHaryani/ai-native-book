# ADR-002: Content Structure and Organization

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

Content structure and organization approach for the AI-NATIVE_BOOK project:

- Progressive complexity: Fundamentals → Practical Implementation → Advanced Patterns
- Modular chapter sections: index.md, nodes-topics-services.md, practical-examples.md, advanced-patterns.md
- Humanoid robotics focus for examples and applications
- Learning objectives tied to each section
- Dual language examples: Python and C++ for ROS 2

## Consequences

### Positive

- Learners can progress at their own pace following a logical sequence
- Modular structure allows for targeted updates to specific concepts
- Humanoid robotics examples maintain course theme consistency
- Dual language examples serve broader developer community
- Clear learning objectives enable assessment of understanding

### Negative

- May be too structured for advanced users who prefer jumping to specific topics
- Humanoid robotics focus may limit broader applicability
- Dual language examples increase content maintenance overhead
- Modular approach may lead to disconnected learning experiences if not well integrated

## Alternatives Considered

Alternative Approach A: Feature-based organization (nodes, topics, services as separate chapters)
- Why rejected: Would fragment the learning experience and not follow progressive complexity

Alternative Approach B: Problem-based learning (organize around robotics problems)
- Why rejected: Would make it harder to learn specific ROS 2 concepts systematically

Alternative Approach C: Single monolithic chapter
- Why rejected: Would be overwhelming and harder to navigate

## References

- Feature Spec: specs/001-chapter-spec/spec.md
- Implementation Plan: specs/001-chapter-spec/plan.md
- Related ADRs: ADR-001
- Evaluator Evidence: specs/001-chapter-spec/research.md