---
name: design-document
description: Use when the user wants an instructional design document (IDD), design doc, course blueprint, course outline, lesson plan, storyboard, learner persona, or job aid. Produces IDC-structured design artifacts with objectives and Tell-Show-Do activities.
---

# Design Document and Design Artifacts

## Choose the artifact
- Full design document → `get_idc_resource` id `design-document`
- Course outline, storyboard, learner persona, job aid, or course roadmap → id `design-artifacts`
- Choosing a model or strategy → ids `addie`, `sam`, `instruction-models`, `idc-frameworks`
If tools are unavailable, use the matching file in `references/`.

## Steps
1. Gather: course topic, audience, business goal, delivery format (self-paced eLearning, live, blended), length, and tools. Ask only for what is missing; otherwise proceed with [Assumption] tags.
2. Recommend an instructional strategy and briefly say why it fits (for example, scenario-based practice with Merrill's principles for decision-making skills).
3. Build the artifact following the template's sections in order, with real content:
   - Lessons with titles and measurable objectives.
   - For each objective: Tell, Show, and Do activities, and an aligned assessment.
   - Estimated seat time per lesson.
4. For storyboards, use the table format from `design-artifacts` and write actual on-screen text, narration, interactions, feedback, and alt text descriptions.
5. Include accessibility requirements (captions, alt text, contrast, keyboard access).

## Quality checks
- Every objective maps to an activity and an assessment.
- Practice outweighs presentation.
- Content is limited to what learners need to perform (Action Mapping mindset).

Offer next: a project plan (`project-plan`) or an evaluation plan (`evaluation-plan`).
