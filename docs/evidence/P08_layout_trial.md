# Side-conversation layout trial

User requested a design-preserving control layout simplification and a sub-100-ms P08 result.
Two CSS-only experiments were measured in Chrome 159, 1440x900, 4x CPU, native 30-second scroll, offline after loading.
1. Inline-size containment and no-wrap feedback: maximum long task 148 ms.
2. Block-positioned label/slider/readout lanes replacing the inner grid: maximum long task 151 ms.
Both regressed against the recorded 124 ms result. Both experiments were reverted. No P08 completion, commit, push or P09 start is claimed. Latest raw P08_after/CPU/trace outputs describe the second failed trial, not the reverted working tree. This trial did not establish a successful fix.

Superseded by the successful SVG-warning correction documented in P08_performance.md; these are historical failed experiments.
