"""Optional Hermes plugin. Installed by scripts/agent-ready/install.sh."""
import json
from pathlib import Path

SKILLS = json.loads('{"repo-guide": {"path": "skills/repo-guide/SKILL.md", "description": "Guides an agent through the Kingdom Life Operations Dashboard: what the static dashboard contains, how to open it, and which files to read before changing it."}}')

def register(ctx):
    here = Path(__file__).resolve().parent
    installed = here / "skills"
    candidates = [installed] if installed.is_dir() else []
    for name, info in SKILLS.items():
        path = installed / name / "SKILL.md" if candidates else here.parents[2] / info["path"]
        if not path.is_file():
            raise FileNotFoundError(f"Hermes skill missing: {path}")
        ctx.register_skill(name, path, description=info["description"])
