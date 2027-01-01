---
name: repo-guide
description: "Guides an agent through the Kingdom Life Operations Dashboard: what the static dashboard contains, how to open it, and which files to read before changing it."
---

# Kingdom Life Operations Dashboard

1. Read [AGENTS.md](../../AGENTS.md).
2. Read [README.md](../../README.md).
3. Use the dashboard as documented: clone the repository, open `index.html` in a browser, or use the GitHub Pages deployment named in the original README. The page is `index.html`, with styling in `styles.css` and behavior in `app.js`. Chart.js is loaded from a CDN for analytics. The original README is preserved at [docs/original-readme.md](../../docs/original-readme.md).
4. Run the existing checks: this repository has no original test suite. Run `python3 scripts/agent-ready/check_standard.py .` and `python3 scripts/agent-ready/test_agent_ready.py`.
5. Finish with the four-line completion report defined in [AGENTS.md](../../AGENTS.md).
