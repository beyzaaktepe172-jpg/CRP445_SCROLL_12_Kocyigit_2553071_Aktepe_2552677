# P08 performance — PASS

## Cause and final correction

The long task coincided with the first low-allocation warnings. Their CSS pseudo-element used U+26A0/U+FE0E with `Segoe UI Symbol`, unavailable on the test Mac. The cold fallback glyph lookup manifested as expensive layout. Replacing that glyph with an inline local SVG mask removed the task in two independent cold-browser 30-second scrolls. Warning text, colour, dimensions, native controls, section scale and layout remain. No external asset or new data source was added.

Earlier grid, fixed-position, containment and typography experiments were reverted. The final implementation retains only unchanged-value guards, removal of one duplicate synchronous geometry read, and the SVG warning marker. The control group has its original DOM position and keyboard route.

## Environment and reproducible method

macOS; headless Chrome 159.0.8154.113; 1440×900 CSS px; 4× CPU through CDP. Cold load with cache disabled; local fonts awaited. Network switched offline; native CDP mouse scroll covered 5,760 CSS px in about 30.1 seconds. Final validation has no CPU profiler or detailed tracing overhead; PerformanceObserver long-task detection and requestAnimationFrame sampling remain enabled. All nine subresources were local.

Raw measurements: P08_after.json and P08_confirm.json. Reproducible local script: P08_measure.cjs (uses this machine's Chrome/playwright-core paths). Historical failed trials and CPU profiles are diagnostics, not final results.

| Metric | Run 1 | Run 2 |
|---|---:|---:|
| Duration | 30.093 s | 30.103 s |
| Tasks >=50 ms | 0 | 0 |
| Maximum presentation interval | 50.0 ms | 50.1 ms |
| Median interval | 16.7 ms | 16.7 ms |
| p95 interval | 16.7 ms | 16.8 ms |
| Uncaught page errors | 0 | 0 |
| Initial decoded payload, including fonts/modules | 267,145 bytes | 267,145 bytes |

PASS: no task above 100 ms during either scroll; even the maximum observed frame gap is below 100 ms. Payload is 0.267 MB versus the 6 MB limit. Median/p95 intervals reflect the 60 Hz presentation cadence (approximately 16.67 ms); they are not a claim that JavaScript render work was measured below 16 ms on every frame.

## Regression checks — PASS

Full probe: 12/12, exit 0. Allocation tests: 4/4. Probe includes card vectors and deterministic engine checks.
Browser smoke: 320×568, 375×780, 768×1024, 1440×900, 2560×1440. No horizontal overflow; controls fit above the footer; SVG warnings visible. Keyboard Home sets vehicle allocation to 0; Reset works; text route opens; no page errors. See P08_smoke.json. Desktop and mobile warning screenshots P08_controls_1440.png and P08_controls_375.png visually inspected: original layout retained.

P08 finalized at Ece’s request: Ece Koçyiğit driver with Codex implementation assistance; Beyza Aktepe reviewer (confirmed by Ece). Ece reports that she checked the page, all functions work and measurements are correct, and authorizes commit/push. Automated commands remain attributed to Codex; an independent student command rerun is not claimed. P09 not started.
