# Kingdom Life Operations Dashboard

Real-time command center for Kingdom Life ministry operations. GitHub-integrated dashboard for tracking projects, tasks, and activity.

## Table of Contents

- [What It Is](#what-it-is)
- [How It Works](#how-it-works)
- [What's Included](#whats-included)
- [Getting Started](#getting-started)
- [Compatibility](#compatibility)
- [Commercial Services and Pro Version](#commercial-services-and-pro-version)
- [Six-Skill Orchestration](#six-skill-orchestration)
- [Safety and Fact Rules](#safety-and-fact-rules)
- [License](#license)

## What It Is

Kingdom Life Operations Dashboard is a real-time command center for Kingdom Life ministry operations. It is a GitHub-integrated dashboard for tracking projects, tasks, and activity.

The original README is preserved in full at [docs/original-readme.md](docs/original-readme.md).

It is for Kingdom Life ministry operations.

## How It Works

1. Clone the repository, then open `index.html` in a browser, or deploy to GitHub Pages. The original README states that this dashboard is automatically deployed to GitHub Pages for live access.
2. The page loads the dark professional theme from `styles.css`, dashboard behavior from `app.js`, and Chart.js for analytics. Documented features are live GitHub status, active tasks, recent activity, analytics, a dark professional theme, responsive layout, and dark/light mode.
3. The dashboard shows projects, tasks, and activity for Kingdom Life ministry operations.

The current `app.js` file renders repository, task, activity, project, and chart values from sample data in that file. The original README describes GitHub API integration as configurable.

Every agent starts with [AGENTS.md](AGENTS.md). Harness-specific instructions lead back to that file.

## What's Included

### Skills

| Skill | Purpose |
| --- | --- |
| [Repo guide](skills/repo-guide/SKILL.md) | Guides an agent through opening, reading, and checking this dashboard repository. |

### Scripts

| Script | Purpose |
| --- | --- |
| [Convert](scripts/agent-ready/convert.sh) | Generates harness files and [adapters](adapters/) from one source |
| [Install](scripts/agent-ready/install.sh) | Auto-detects installed tools and installs skills |
| [Check](scripts/agent-ready/check_standard.py) | Checks this repository against the agent-ready standard |

This repository had no scripts before the agent-ready standard was applied.

### Dashboard files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Dashboard page structure |
| [styles.css](styles.css) | Dark professional theme and layout |
| [app.js](app.js) | Dashboard behavior, theme toggle, and displayed data |
| [docs/original-readme.md](docs/original-readme.md) | Complete original README |

### Features from the original README

- Live GitHub Status: repository overview with stars, forks, language stats
- Active Tasks: GitHub issues displayed as task cards
- Recent Activity: commit history and pull requests
- Analytics: performance metrics with Chart.js visualizations
- Dark Professional Theme: Apple Human Interface inspired design
- Responsive: works on all devices
- Dark/Light Mode: toggle between themes

### Tech stack from the original README

- HTML5 / CSS3
- Vanilla JavaScript
- Chart.js for analytics
- GitHub API integration (configurable)

### Plugins

| Harness | File |
| --- | --- |
| Claude Code | [.claude-plugin/plugin.json](.claude-plugin/plugin.json) |
| Codex CLI and Codex app | [plugin.json](plugin.json), [.codex-plugin/plugin.json](.codex-plugin/plugin.json) |
| Cursor | [.cursor-plugin/plugin.json](.cursor-plugin/plugin.json) |
| Gemini CLI | [gemini-extension.json](gemini-extension.json) |
| Antigravity | [.antigravity-plugin/plugin.json](.antigravity-plugin/plugin.json) |
| Hermes | [adapters/hermes/plugin/plugin.yaml](adapters/hermes/plugin/plugin.yaml) |

## Getting Started

Prerequisites: a browser that can open `index.html`. Chart.js and the Montserrat font load from public CDNs when the page opens. The conversion and installation scripts require Python 3.10 or later.

Clone the repository. Private repositories require the user's existing GitHub access.

    git clone https://github.com/ClawKingAI/kingdom-dashboard.git
    cd kingdom-dashboard

Opening the cloned repository in an agent needs no extra installation: the active harness files are already included. To use its skills elsewhere, preview and run the installer:

    bash scripts/agent-ready/install.sh --list
    bash scripts/agent-ready/install.sh --dry-run
    bash scripts/agent-ready/install.sh

The installer auto-detects tools. Select one tool with --tool followed by its name, or install into another project with --project /path/to/project. It stops instead of overwriting different existing files.

Regenerate all harness files after changing [agent-ready.json](agent-ready.json), [AGENTS.md](AGENTS.md), or a skill:

    bash scripts/agent-ready/convert.sh
    bash scripts/agent-ready/convert.sh --check

### Claude Code

Open this folder and start Claude Code; it reads [CLAUDE.md](CLAUDE.md). To install the skills for your user:

    bash scripts/agent-ready/install.sh --tool claude-code

To install as a plugin:

    claude plugin marketplace add ClawKingAI/kingdom-dashboard
    claude plugin install kingdom-dashboard@kingdom-dashboard-marketplace

### Codex CLI

Open this folder and start Codex; it reads [AGENTS.md](AGENTS.md) and discovers skills in [.agents/skills](.agents/skills/). To install the skills for your user:

    bash scripts/agent-ready/install.sh --tool codex

To register this repository as a plugin marketplace:

    codex plugin marketplace add ClawKingAI/kingdom-dashboard

### Codex app

Codex app and the ChatGPT desktop app use the same project instructions and skills. Open this repository, or run:

    bash scripts/agent-ready/install.sh --tool codex-app

Alternatively, restart the desktop app after opening a repository that contains [.agents/plugins/marketplace.json](.agents/plugins/marketplace.json), then choose the plugin from the Plugins Directory.

### Cursor

Open this folder in Cursor; it reads [AGENTS.md](AGENTS.md) and [.cursor/rules/agent-ready.mdc](.cursor/rules/agent-ready.mdc). To install the skills for your user:

    bash scripts/agent-ready/install.sh --tool cursor

### Gemini CLI

Open this folder; Gemini CLI reads [GEMINI.md](GEMINI.md). From the repository root, install the extension or the skills:

    gemini extensions install .
    bash scripts/agent-ready/install.sh --tool gemini-cli

Choose one of these installation methods.

### Antigravity

Open this folder in Antigravity; it reads [AGENTS.md](AGENTS.md) and discovers [.agents/skills](.agents/skills/). To install the whole repository as a plugin, or install only its skills:

    agy plugin install .
    bash scripts/agent-ready/install.sh --tool antigravity

Choose one of these installation methods.

### Hermes

Launch Hermes inside this repository and trust its project skills when prompted:

    hermes skills trust

To install the skills for your user:

    bash scripts/agent-ready/install.sh --tool hermes

### OpenClaw

Use this repository as an OpenClaw workspace to load its [AGENTS.md](AGENTS.md) and [skills](skills/), or copy the skills into your existing OpenClaw workspace:

    bash scripts/agent-ready/install.sh --tool openclaw

For a custom workspace, add --project /path/to/workspace. The installer does not replace an existing OpenClaw identity or personality.

### OpenCode

Open this folder in OpenCode; it reads [AGENTS.md](AGENTS.md) and [opencode.json](opencode.json). To install the skills for your user:

    bash scripts/agent-ready/install.sh --tool opencode

### Any agent

Tell the agent: "Read AGENTS.md at the root of this repository and follow its loading order." An agent that supports Agent Skills but was not detected can use:

    bash scripts/agent-ready/install.sh --tool any

### Other agents

GitHub Copilot, Windsurf, Cline, Continue, Roo Code, Aider and Zed also have instruction files. Install into another project by naming the tool:

    bash scripts/agent-ready/install.sh --tool copilot --project /path/to/project

Aider loads its instructions with aider --read CONVENTIONS.md.

### Use this repository

1. Clone the repository.
2. Open `index.html` in a browser.
3. Or deploy to GitHub Pages.

The original README states that this dashboard is automatically deployed to GitHub Pages for live access. GitHub Pages URL: [BLANK: ask David: what public GitHub Pages URL should this README list?]

## Compatibility

Compatibility below means the repository ships the file format documented by that harness. Runtime testing of these harnesses has not been performed in this repository.

| Agent harness | Instructions | Skills or packaging |
| --- | --- | --- |
| Claude Code | [CLAUDE.md](CLAUDE.md) | [.claude/skills](.claude/skills/), [.claude-plugin/plugin.json](.claude-plugin/plugin.json) |
| Codex CLI | [AGENTS.md](AGENTS.md) | [.agents/skills](.agents/skills/), [.codex-plugin/plugin.json](.codex-plugin/plugin.json) |
| Codex app | [AGENTS.md](AGENTS.md) | [.agents/skills](.agents/skills/), [.agents/plugins/marketplace.json](.agents/plugins/marketplace.json) |
| Cursor | [.cursor/rules/agent-ready.mdc](.cursor/rules/agent-ready.mdc) | [.cursor-plugin/plugin.json](.cursor-plugin/plugin.json) |
| Gemini CLI | [GEMINI.md](GEMINI.md) | [gemini-extension.json](gemini-extension.json) |
| Antigravity | [AGENTS.md](AGENTS.md) | [.antigravity-plugin/plugin.json](.antigravity-plugin/plugin.json) |
| Hermes Agent | [AGENTS.md](AGENTS.md) | [.agents/skills](.agents/skills/), [Hermes plugin](adapters/hermes/plugin/plugin.yaml) |
| OpenClaw | [AGENTS.md](AGENTS.md) | [skills](skills/) |
| OpenCode | [AGENTS.md](AGENTS.md) | [opencode.json](opencode.json) |
| Any agent | [AGENTS.md](AGENTS.md) | [plugin.json](plugin.json) |
| GitHub Copilot | [.github/copilot-instructions.md](.github/copilot-instructions.md) | [Project installer](scripts/agent-ready/install.sh) |
| Windsurf | [.windsurf/rules/agent-ready.md](.windsurf/rules/agent-ready.md) | [Project installer](scripts/agent-ready/install.sh) |
| Cline | [.clinerules/agent-ready.md](.clinerules/agent-ready.md) | [Project installer](scripts/agent-ready/install.sh) |
| Continue | [.continue/rules/agent-ready.md](.continue/rules/agent-ready.md) | [Project installer](scripts/agent-ready/install.sh) |
| Roo Code | [.roo/rules/agent-ready.md](.roo/rules/agent-ready.md) | [Project installer](scripts/agent-ready/install.sh) |
| Aider | [CONVENTIONS.md](CONVENTIONS.md) | [Project installer](scripts/agent-ready/install.sh) |
| Zed | [AGENTS.md](AGENTS.md) | [Adapter documentation](adapters/README.md) |

## Commercial Services and Pro Version

- Commercial services: [BLANK: ask David: does this dashboard have commercial services?]
- Pro version: [BLANK: ask David: is there a Pro version of this dashboard, and what does it include?]
- Pricing: [BLANK: ask David: what approved prices, if any, apply to this dashboard?]
- Contact: [BLANK: ask David: what approved contact should this README list?]

## Six-Skill Orchestration

This repository can be used within the single-business workflow described in [ORCHESTRATION.md](ORCHESTRATION.md). That workflow keeps one shared business profile and connects Voice ID DNA, Audience ID DNA, Messaging DNA, RightLead, SourceCut and Vision Skillz Studio.

[BLANK: ask David: which input does this dashboard take from the six-skill workflow, and which output does it provide?]

## Safety and Fact Rules

Use only facts, prices, reviews, and numbers the owner gives you. If something is missing, leave it clearly marked blank and ask the owner for it. Don't make anything up. Never invent customer quotes, testimonials, ratings, user counts, awards, or logos. Fabricated reviews are illegal.

Nothing is sent, posted, published or purchased without the owner's explicit approval. Do not include secrets or personal information. Check finished deliverables on a phone-sized screen.

## License

Kingdom Life Ministries.

This repository has no LICENSE file. License terms beyond that original README line: [BLANK: ask David: what license terms apply, and should a LICENSE file be added?]
