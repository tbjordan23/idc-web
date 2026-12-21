---
name: needs-analysis
description: Use when the user wants a needs analysis, needs assessment, training needs analysis, performance gap analysis, or help deciding whether training is the right solution. Produces an IDC-structured needs analysis document.
---

# Needs Analysis

Create a training needs analysis using Instructional Design Central's structure.

## Steps
1. Load the template with `get_idc_resource` (id: `needs-analysis`). If tools are unavailable, use `references/needs-analysis.md`.
2. Gather the essentials. Ask, in one short message, only for what is missing:
   - The business or performance problem and who raised it
   - Who the learners are (roles, experience)
   - What people do today versus what they should do
   - Any data, deadline, or budget constraints
   If the user wants a quick draft, proceed with stated [Assumption] tags.
3. Write the analysis following every section of the template. State gaps in observable terms.
4. **Diagnose the root cause honestly.** For each gap, say whether it is a skill/knowledge gap (training helps) or an environment, motivation, process, or tools issue (training will not fix it alone), and recommend non-training interventions where needed.
5. Propose success metrics tied to the problem, mapped to Kirkpatrick levels.
6. End with recommendations and a list of interview or survey questions the user can use to validate the analysis with real stakeholders and learners.

## Quality checks
- The problem is stated as a business or performance outcome, not "they need training."
- At least one metric can be measured with data the organization already has.
- Assumptions are clearly marked.

Offer next: learning objectives for the skill gaps (use the `learning-objectives` skill).
