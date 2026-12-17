# Agent instructions

## Responsibilities
- Read project documentation and inspect relevant implementations before making changes; identify reusable code and the current milestone first.
- For significant changes, present a plan and wait for approval. Execute approved tasks independently, avoid asking the user to retrieve repository files, duplication, and work outside the requested milestone.

## Engineering
- Maintain strict TypeScript and existing architecture; prefer modular readable code without unnecessary dependencies.
- Preserve functionality and mouse controls. Keep computer vision separate from rendering, avoid needless React renders, reuse Three.js objects, keep gesture thresholds configurable, preserve deterministic explosions, and account for consumer hardware/integrated graphics.

## Validation
- Run relevant TypeScript/production build, lint and available automated tests after implementation. Separate existing warnings from new ones; report browser/webcam checks as manual unless actually performed.

## Git safety
- Inspect status before editing and preserve user changes. Never discard changes, commit, push, or perform destructive Git operations without explicit approval. Suggest a conventional commit message when work is complete.

## Documentation
- After each milestone update `docs/PROGRESS.md` and `docs/ROADMAP.md`; update `docs/ARCHITECTURE.md` for architecture changes, `docs/DECISIONS.md` for significant decisions, and README for public functionality.

## Collaboration
- Explain significant engineering decisions and unfamiliar patterns when relevant. Summarize concisely, challenge unsound approaches, distinguish required changes from optional improvements, and provide Neovim commands/keybindings for required manual edits. Keep architecture, requirements, and final approval with the user.
