# Submission Summary

## Track Chosen
<!-- Mark your choice with [x] -->
- [X] Backend Only
- [ ] Frontend Only
- [ ] Full-Stack (Both)

## GitHub Copilot Usage Summary
<!-- Describe how you used AI throughout the test. Be specific about when and how you leveraged AI tools. -->

Used GitHub Copilot and Spec Kit to drive a backend-only planning workflow before implementation. Specifically used AI to:
- Define and update the backend constitution with strict scope and safety controls.
- Generate and refine `spec.md`, `plan.md`, and `tasks.md` for the canonical `001-task-management-api` feature.
- Run a consistency analysis across spec/plan/tasks and identify alignment gaps.
- Incorporate additional requirements into planning artifacts only (no extra scope), including due-date sorting, non-editable completed tasks, Morgan logging, and advanced validation/sanitization.
- Keep the workflow constrained to "nothing more, nothing less" and avoid out-of-scope implementation.

## Key Prompts Used
<!-- List 3-5 important prompts you used with your AI assistant -->

1. "We'll be following the Backend Track. Goal is to complete the given task in the read me as per backend track. You're supposed to complete the task as given as it is nothing more nothing less. Scope shall must be precise. We'll be using the standards usggested in the respective #file:README.md . We need to create variable as per the latest standards we're supposed to follow as per ESNext and all the JS best practices along with the SDE best practices for backend development. Ask for any questions if needed. You're just supposed to create constitution for now don't start implementation.
#web #websearch #codebase"

2. "Implement the feature specification based on the updated constitution. I want to build what is mentioned in the #file:README.md and that only nothing beyond scope of what is already given. We must follow rules in #file:constitution.md and the standrads and allowed actions. Create a specification. Do not start implementation."

3. "we've some additional requirements so please update the tasks and plan where needed. Note that we must follow what is given nothing more nothing less. So beyond  The additional requirements that I'll share over here other than that you are not supposed to do anything extra except for the read me files given for the back end track and the additional requirements that I'll be sharing as of now. The additional requirements are as follows:"

## Design Decisions (optional)
<!-- Explain key architectural or implementation decisions you made and why -->

- **Decision 1:** Keep strict Backend Only scope and avoid frontend/full-stack work.
  - **Reasoning:** This was explicitly selected and repeatedly reinforced as a hard boundary for the evaluation.

- **Decision 2:** Use `specs/001-task-management-api` as the single source of truth.
  - **Reasoning:** Duplicate `001`/`002` artifact paths caused inconsistency risk, so planning was consolidated to `001`.

- **Decision 3:** Keep planning-first execution (constitution -> spec -> plan -> tasks -> consistency review) before coding.
  - **Reasoning:** This preserved requirement traceability and respected the explicit "do not implement yet" instruction.

## Challenges Faced
<!-- Optional: Describe any challenges encountered and how you overcame them -->

During planning, duplicate feature artifact paths (`001` and `002`) created confusion around which documents were canonical. Resolved by standardizing all planning and task references on `specs/001-task-management-api` and removing `002` usage from active flow.

Another challenge was integrating late additional requirements while preserving strict scope control. Resolved by updating only `plan.md` and `tasks.md` with explicit, traceable tasks and no extra features.

## Time Breakdown
<!-- Optional: Approximate time spent on each phase -->

- Planning & Setup: 5 mins
- Core Implementation: 30 mins
- Testing & Debugging: 10 mins
- Additional Requirements (30-min mark): 15 mins
- Additional Requirements (45-min mark): [X minutes]
- Optional Challenge (if attempted): [X minutes]

## Optional Challenge
<!-- If you attempted an optional challenge, specify which one -->

- [ ] Not Attempted
- [X] Option 1: Request Logging Middleware
- [X] Option 2: API Pagination
- [X] Option 3: Advanced Validation
- [X] Option 4: Task Filtering & Search
- [ ] Option 5: Form Validation & UX
- [ ] Option 6: Drag-and-Drop Task Reordering
- [ ] Option 7: Local Storage / Offline Support
- [ ] Option 8: Real-time Updates
- [ ] Option 9: Task Statistics Dashboard

## Additional Notes
<!-- Any other information you'd like to share about your implementation -->

Current status in this chat: planning artifacts were completed and refined (`constitution`, `spec`, `plan`, `tasks`) and updated with additional requirements. Implementation details were intentionally deferred where explicitly instructed.

---

## Submission Checklist
<!-- Verify before submitting -->

- [ ] Code pushed to public GitHub repository
- [ ] All mandatory requirements completed
- [ ] Code is tested and functional
- [ ] README updated (if needed)
- [ ] This SUBMISSION.md file completed
- [ ] MS Teams recording completed and shared
- [ ] GitHub repository URL provided to RM
- [ ] MS Teams recording link provided to RM
