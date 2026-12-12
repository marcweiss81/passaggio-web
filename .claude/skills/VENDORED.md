# Vendored skills

Matt Pocock's skills (https://github.com/mattpocock/skills), MIT licence, version 1.3.2
(commit bbadaa6), copied 29 November 2026: every skill under `skills/engineering` and
`skills/productivity`. Marc, 29 Nov: "Add other skill and connector access".

One local change, the same as `ask-matt` (Marc, Oct 29): `disable-model-invocation: true` is
removed from each SKILL.md, so Claude can run the flow `ask-matt` picks (grill, spec, tickets,
TDD, diagnosing bugs, review) itself. `ask-matt` stays at its own vendored 1.3.1 copy.
`send-to-cloud` is this repo's own skill.

To update: copy the two folders again from a newer release and remove the same line.
