# AI SDLC maturity assessment

A ten-question assessment for leads. It places a team on the five-level AI SDLC scale:

| Level | Name | What sets it apart |
| --- | --- | --- |
| L1 | AI Assist | Copilots for code and unit tests |
| L2 | Vibe Coding | Markdown context files and a prompt library |
| L3 | Spec-Driven | Structured specs drive the AI pipeline |
| L4 | Semantic Engineering | A semantic knowledge graph |
| L5 | Agentic Engineering | People govern a multi-agent SDLC loop |

The rating is the **lowest definitional practice**. Productivity, token spend, and review habits are reported beside the rating and do not pull it up.

Answers stay in the browser. Copy the summary into chat, or copy a result link. That link contains the team name and the answers.

## Run locally

Open `index.html`, or from this folder:

```bash
python3 -m http.server 4173
```

Then visit http://localhost:4173.

## Publish

GitHub Pages serves this folder from the `main` branch. The live page is:

https://pushkar803.github.io/ai-team-rating/
