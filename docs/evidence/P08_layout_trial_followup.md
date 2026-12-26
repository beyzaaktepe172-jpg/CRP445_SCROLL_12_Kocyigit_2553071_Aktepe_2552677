# P08 follow-up: native sizing and profiler overhead

Removed the duplicate caption offsetTop read in applyBeat; draw still measures after captions are updated. This does not change geometry or visual design.
A native-range intrinsic sizing containment experiment did not meet the performance gate (150 ms profiled, 123 ms unprofiled) and was reverted.
The unprofiled validation retained 4x CPU, native CDP scrolling for 30.103 seconds, 1440x900, offline after cold load, all local resources, zero page errors. Payload 266,542 bytes during that experiment. Frame median/p95 16.7 ms, maximum 133.3 ms. The 123 ms long task still exceeds 100 ms. Profiling overhead alone does not explain the failure.
P08 remains incomplete. No commit, push or P09 work. P08_after.json is the raw unprofiled failed experiment; the current CSS was restored afterwards.

Superseded by the successful SVG-warning correction documented in P08_performance.md; these are historical failed experiments.
