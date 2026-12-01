/* AI SDLC maturity model. The rating is the lowest definitional practice. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof root !== "undefined") root.Assessment = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const LEVELS = [
    {
      id: 0,
      code: "Pre-L1",
      name: "Not on the scale yet",
      gloss: "AI is not part of how the team ships.",
      productivity: "No stable gain to report",
      who: "A few people experimenting",
      differentiator: "No shared practice",
      tokens: "Not a working pattern yet",
    },
    {
      id: 1,
      code: "L1",
      name: "AI Assist",
      gloss: "Copilots for code and unit tests.",
      productivity: "25–30% on simple work, 5–10% on complex work",
      who: "Individual developers",
      differentiator: "Copilots for code and unit tests",
      tokens: "Low, or untracked",
    },
    {
      id: 2,
      code: "L2",
      name: "Vibe Coding",
      gloss: "Shared markdown context and a prompt library.",
      productivity: "30–50% inside the coding phases",
      who: "The development team",
      differentiator: "Markdown context files and a prompt library",
      tokens: "High",
    },
    {
      id: 3,
      code: "L3",
      name: "Spec-Driven",
      gloss: "Structured specs drive the AI pipeline.",
      productivity: "50–70% end to end",
      who: "Product, analysis, development, and QA",
      differentiator: "Structured specs drive the AI pipeline",
      tokens: "High, with a risk of spikes",
    },
    {
      id: 4,
      code: "L4",
      name: "Semantic Engineering",
      gloss: "Specs sit on a semantic knowledge graph.",
      productivity: "70–85% across the SDLC",
      who: "The whole team",
      differentiator: "Semantic knowledge graphs",
      tokens: "Much lower than chat-heavy work",
    },
    {
      id: 5,
      code: "L5",
      name: "Agentic Engineering",
      gloss: "People govern a multi-agent SDLC loop.",
      productivity: "80–90%+ of the loop proceeds without a person at each step",
      who: "Humans govern",
      differentiator: "A multi-agent loop across the SDLC",
      tokens: "Optimised by the agents",
    },
  ];

  const QUESTIONS = [
    {
      id: "who",
      gate: true,
      kicker: "Who uses AI",
      prompt: "When this team builds a feature, who is actually using AI?",
      options: [
        {
          level: 0,
          text: "Almost no one. A few people try a chatbot, and it does not change the work that ships.",
          report: "AI is not part of how the team ships",
        },
        {
          level: 1,
          text: "Individual developers, in their own editor, mostly for code and unit tests.",
          report: "individual developers use copilots for code and unit tests",
        },
        {
          level: 2,
          text: "The development team, as a shared practice through the coding work.",
          report: "the development team uses AI as a shared coding practice",
        },
        {
          level: 3,
          text: "Product, business analysis, development, and QA, on the same pieces of work.",
          report: "product, analysis, development, and QA share the AI flow",
        },
        {
          level: 4,
          text: "The whole team. Design, operations, and the people who own the system are in it too.",
          report: "the whole team uses AI against the system",
        },
        {
          level: 5,
          text: "People govern. Agents carry the SDLC, and a human is not operating every step.",
          report: "humans govern, and agents carry the SDLC",
        },
      ],
    },
    {
      id: "driver",
      gate: true,
      kicker: "What steers the AI",
      prompt: "What is the AI actually steered by on a normal change?",
      options: [
        {
          level: 0,
          text: "Nothing shared. Each person types into a chat when they feel like it.",
          report: "there is no shared way the AI is steered",
        },
        {
          level: 1,
          text: "The editor copilot, pointed at the file the developer has open.",
          report: "the editor copilot, pointed at the open file",
        },
        {
          level: 2,
          text: "Team markdown context files and a prompt library people are expected to use.",
          report: "markdown context files and a prompt library",
        },
        {
          level: 3,
          text: "A structured spec. The pipeline is supposed to follow that spec.",
          report: "a structured spec drives the pipeline",
        },
        {
          level: 4,
          text: "A structured spec tied to a semantic knowledge graph of the system.",
          report: "a spec tied to a semantic knowledge graph",
        },
        {
          level: 5,
          text: "A multi-agent loop. Agents plan, change, and test. People govern the loop.",
          report: "a multi-agent loop people govern",
        },
      ],
    },
    {
      id: "lifecycle",
      gate: true,
      kicker: "Where the work moves",
      prompt: "Where does AI do work the team would otherwise have done by hand?",
      options: [
        {
          level: 0,
          text: "It does not. People ask it the odd question and then do the work themselves.",
          report: "AI does not take on real delivery work",
        },
        {
          level: 1,
          text: "Code and unit tests.",
          report: "code and unit tests",
        },
        {
          level: 2,
          text: "The coding phases: implementation, tests, and a fair share of the review comments.",
          report: "the coding phases, including review comments",
        },
        {
          level: 3,
          text: "End to end. Spec, build, test, and review are all in the AI flow.",
          report: "spec through review, end to end",
        },
        {
          level: 4,
          text: "Across the SDLC, with one shared model of the system keeping those stages consistent.",
          report: "across the SDLC, kept consistent by a shared model",
        },
        {
          level: 5,
          text: "The full SDLC runs as an agent loop. Handoffs are between agents, not between people.",
          report: "a full SDLC loop handed between agents",
        },
      ],
    },
    {
      id: "context",
      gate: true,
      kicker: "What the next session knows",
      prompt: "A day later, someone else continues the same change. What does the AI still know?",
      options: [
        {
          level: 1,
          text: "Only the file that is open, and whatever is still in that person's chat.",
          report: "the open file and that person's chat",
        },
        {
          level: 2,
          text: "Repo markdown the team maintains, plus a prompt library people reuse.",
          report: "repo markdown and a reused prompt library",
        },
        {
          level: 3,
          text: "The spec for the change. The pipeline reads the spec instead of a fresh prompt.",
          report: "the spec, which the pipeline reads directly",
        },
        {
          level: 4,
          text: "The spec, plus a knowledge graph the tools query for the real system.",
          report: "the spec plus a knowledge graph of the system",
        },
        {
          level: 5,
          text: "Agents pull the spec, the graph, and the code themselves. Nobody re-pastes the context.",
          report: "agents retrieve spec, graph, and code themselves",
        },
      ],
    },
    {
      id: "grounding",
      gate: true,
      kicker: "Staying on the real system",
      prompt: "The change needs a real API, table, or flow. How does the AI stay on the one that exists?",
      options: [
        {
          level: 1,
          text: "A person notices if it invented one, usually in review or after something breaks.",
          report: "a person notices inventions in review or after a bug",
        },
        {
          level: 2,
          text: "Context files name the modules, patterns, and commands the team trusts.",
          report: "context files name the modules and patterns to trust",
        },
        {
          level: 3,
          text: "The spec names the contracts, data, and scenarios the change has to satisfy.",
          report: "the spec names the contracts and scenarios",
        },
        {
          level: 4,
          text: "Generation is grounded in a knowledge graph. Output that is not in the graph is out of policy.",
          report: "a knowledge graph grounds generation",
        },
        {
          level: 5,
          text: "Agents have to cite the graph or the spec. The loop rejects a change that cannot.",
          report: "the loop rejects a change that cannot cite the graph or the spec",
        },
      ],
    },
    {
      id: "flow",
      gate: true,
      kicker: "From request to merge",
      prompt: "A requirement arrives. What is true before code is merged?",
      options: [
        {
          level: 1,
          text: "A developer reads the ticket and implements it, with a copilot beside them.",
          report: "a developer implements the ticket with a copilot beside them",
        },
        {
          level: 2,
          text: "Developers implement from the ticket, using shared prompts and context files.",
          report: "developers implement with shared prompts and context files",
        },
        {
          level: 3,
          text: "A structured spec is written first. Implementation, tests, and review follow that spec.",
          report: "a structured spec comes first, and the rest follows it",
        },
        {
          level: 4,
          text: "The spec is linked into a semantic graph, and the change is produced inside that model.",
          report: "the spec is linked into a semantic graph before generation",
        },
        {
          level: 5,
          text: "Agents take the goal through plan, change, test, and the merge request. A human accepts or sends it back.",
          report: "agents carry the goal to a merge request, and a human accepts it",
        },
      ],
    },
    {
      id: "autonomy",
      gate: true,
      kicker: "How far it runs",
      prompt: "On a normal change, how far does the work go before a person has to prompt the next step?",
      options: [
        {
          level: 1,
          text: "A person writes the change. AI suggests lines, tests, and the odd fix.",
          report: "a person writes the change and AI suggests pieces",
        },
        {
          level: 2,
          text: "AI drafts most of the code. A person still steers every stage.",
          report: "AI drafts the code and a person steers every stage",
        },
        {
          level: 3,
          text: "AI produces the implementation and the tests from the spec. People review the spec and the result.",
          report: "AI implements from the spec, and people review spec and result",
        },
        {
          level: 4,
          text: "Spec, code, tests, and impact notes come from the spec and the graph. People correct the model when it drifts.",
          report: "the artifact chain comes from the spec and the graph",
        },
        {
          level: 5,
          text: "The loop runs. People govern the goal, the risk, and acceptance. They do not operate each step.",
          report: "people govern the loop and do not operate each step",
        },
      ],
    },
    {
      id: "review",
      gate: false,
      kicker: "What it is checked against",
      prompt: "Before the team trusts the output, what is it checked against?",
      options: [
        {
          level: 1,
          text: "The author rereads it.",
          report: "the author rereads it",
        },
        {
          level: 2,
          text: "Another developer, against team conventions and the prompt library.",
          report: "another developer, against conventions and the prompt library",
        },
        {
          level: 3,
          text: "QA and the spec. Behavior is checked against the acceptance criteria.",
          report: "QA and the spec, against acceptance criteria",
        },
        {
          level: 4,
          text: "The spec and the knowledge graph. Impact, contracts, and drift are part of the check.",
          report: "the spec and the knowledge graph, including impact and drift",
        },
        {
          level: 5,
          text: "Policy and acceptance. Agents run the checks. A person governs the exceptions.",
          report: "agents run the checks and a person governs exceptions",
        },
      ],
    },
    {
      id: "tokens",
      gate: false,
      kicker: "Token spend",
      prompt: "What is actually true of token spend on this team?",
      options: [
        {
          level: 1,
          text: "It is low, or nobody tracks it.",
          report: "low, or nobody tracks it",
        },
        {
          level: 2,
          text: "It is high, and it grows with how much the team chats and retries.",
          report: "high, and it grows with chat and retries",
        },
        {
          level: 3,
          text: "It is high, and a large spec-driven run can spike hard.",
          report: "high, and spec-driven runs can spike",
        },
        {
          level: 4,
          text: "Much lower than the chat-heavy days, because the graph and the spec keep each run narrow.",
          report: "much lower, because the graph and the spec keep runs narrow",
        },
        {
          level: 5,
          text: "Agents budget the spend. Cost is a constraint the loop manages.",
          report: "agents budget the spend",
        },
      ],
    },
    {
      id: "productivity",
      gate: false,
      kicker: "Where time comes back",
      prompt: "Where does this team actually get time back?",
      options: [
        {
          level: 1,
          text: "On simple tasks. Hard work is about as slow as it was before.",
          report: "simple tasks are faster, hard work is not",
        },
        {
          level: 2,
          text: "Inside coding. Outside coding, little has moved.",
          report: "the gain is inside coding",
        },
        {
          level: 3,
          text: "End to end, from spec through test, on work that goes through the pipeline.",
          report: "the gain shows from spec through test",
        },
        {
          level: 4,
          text: "Across the SDLC, with less rework from the AI misunderstanding the system.",
          report: "the gain is across the SDLC, with less rework from a misunderstood system",
        },
        {
          level: 5,
          text: "Most of a change proceeds without a person standing at each step.",
          report: "most of a change proceeds without a person at each step",
        },
      ],
    },
  ];

  function levelById(id) {
    return LEVELS.find((level) => level.id === id);
  }

  function score(answers) {
    const rows = QUESTIONS.map((question) => {
      const level = answers[question.id];
      const option = question.options.find((item) => item.level === level);
      return {
        id: question.id,
        gate: question.gate,
        kicker: question.kicker,
        level,
        report: option ? option.report : "unanswered",
        text: option ? option.text : "",
      };
    });

    const gates = rows.filter((row) => row.gate);
    const signals = rows.filter((row) => !row.gate);
    const rating = Math.min(...gates.map((row) => row.level));
    const ceiling = gates.filter((row) => row.level === rating);
    const next = rating < 5 ? rating + 1 : null;

    const gap = next
      ? gates
          .filter((row) => row.level < next)
          .map((row) => {
            const question = QUESTIONS.find((item) => item.id === row.id);
            const target = question.options.find((item) => item.level === next);
            return {
              kicker: row.kicker,
              from: row.level,
              to: next,
              text: target ? target.text : "",
            };
          })
      : [];

    return {
      rating,
      level: levelById(rating),
      next: next === null ? null : levelById(next),
      ceiling,
      gap,
      gates,
      signals,
      rows,
    };
  }

  return { LEVELS, QUESTIONS, levelById, score };
});
