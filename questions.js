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
      kicker: "Who is in the room",
      prompt: "On the last feature you shipped, who was actually working with the AI?",
      scene: "Use a real story, not a pilot or a slide. If two developers used Copilot and product and QA never opened it, that is the answer.",
      options: [
        {
          level: 0,
          text: "Almost nobody. A few people try a chatbot, then go back to doing the work themselves.",
          example: "Someone pastes an error into ChatGPT, copies nothing into the repo, and the ticket is still written and coded by hand.",
          report: "AI is not part of how the team ships",
        },
        {
          level: 1,
          text: "Individual developers, on their own, mostly while writing code and tests.",
          example: "Priya asks Copilot to draft a function and a unit test. The rest of the story, the ticket and the test plan, never touches AI.",
          report: "individual developers use copilots for code and unit tests",
        },
        {
          level: 2,
          text: "The developers, as a team habit, while they are coding.",
          example: "The squad expects people to start from the shared prompts. Product still writes the ticket, and QA still writes the cases, without AI.",
          report: "the development team uses AI as a shared coding practice",
        },
        {
          level: 3,
          text: "Product, analysis, development, and QA, on the same story.",
          example: "The analyst drafts the acceptance criteria with AI, the developer builds from that, and QA generates scenarios from the same write-up.",
          report: "product, analysis, development, and QA share the AI flow",
        },
        {
          level: 4,
          text: "Pretty much the whole team, including design, ops, and the people who own the system.",
          example: "Design tries the flow, ops checks the runbook, and engineering changes the service, all against one shared picture of the system.",
          report: "the whole team uses AI against the system",
        },
        {
          level: 5,
          text: "People set the direction. Agents do the delivery, and a human is not clicking through every step.",
          example: "Someone says “allow a partial refund, stay inside policy.” Agents plan, change, and test it. A person accepts the result or sends it back.",
          report: "humans govern, and agents carry the SDLC",
        },
      ],
    },
    {
      id: "driver",
      gate: true,
      kicker: "What the AI is following",
      prompt: "When someone asks the AI to make a change, what is it actually following?",
      scene: "Ignore the product name. Look at what gets handed over. A copilot staring at an open file is different from a written spec the run is required to obey.",
      options: [
        {
          level: 0,
          text: "Whatever that person types in the moment. The team does not share a way of doing it.",
          example: "One person pastes a stack trace. Another pastes a paragraph from the ticket. Next week neither prompt still exists.",
          report: "there is no shared way the AI is steered",
        },
        {
          level: 1,
          text: "The copilot in the editor, looking at the file that is open.",
          example: "The developer highlights a function and asks for a unit test. The only context is that file and the chat.",
          report: "the editor copilot, pointed at the open file",
        },
        {
          level: 2,
          text: "Notes the team keeps in the repo, and prompts people are supposed to reuse.",
          example: "There is an AGENTS.md and a folder of prompts. The expected move is to point the AI at those before it edits code.",
          report: "markdown context files and a prompt library",
        },
        {
          level: 3,
          text: "A written spec. The run is supposed to follow that spec, not a fresh chat.",
          example: "The story has rules, the API, and the cases written down. The AI is pointed at that spec file.",
          report: "a structured spec drives the pipeline",
        },
        {
          level: 4,
          text: "That spec, tied to a map of the real system the AI has to stay inside.",
          example: "The spec says “use the existing refund API.” The map, a knowledge graph, is what tells the AI which service and table that actually is.",
          report: "a spec tied to a semantic knowledge graph",
        },
        {
          level: 5,
          text: "A group of agents that plan, change, and test. People watch the loop instead of feeding each prompt.",
          example: "One agent splits the goal into tasks, another edits the repo, another runs the tests. A person rules on the outcome.",
          report: "a multi-agent loop people govern",
        },
      ],
    },
    {
      id: "lifecycle",
      gate: true,
      kicker: "Where the time moves",
      prompt: "Where does the AI actually take work off someone’s plate?",
      scene: "Count work you would have done by hand. Asking it to tidy a Slack message does not count. A test plan that QA used to write does.",
      options: [
        {
          level: 0,
          text: "It doesn’t really. People ask a question, then do the work themselves.",
          example: "A developer asks why a test failed, gets an explanation, and still writes the fix alone.",
          report: "AI does not take on real delivery work",
        },
        {
          level: 1,
          text: "Writing the code and the unit tests.",
          example: "The function and the test next to it were drafted with Copilot. The ticket, the review, and the release notes were not.",
          report: "code and unit tests",
        },
        {
          level: 2,
          text: "The coding stretch: the change, the tests, and a lot of the review comments.",
          example: "AI drafts the change and the tests, and a reviewer uses it to write the comments. The spec and the QA plan stay manual.",
          report: "the coding phases, including review comments",
        },
        {
          level: 3,
          text: "From the spec through the build, the tests, and the review.",
          example: "The acceptance criteria, the code, the test cases, and the review notes for that story all come out of the same AI flow.",
          report: "spec through review, end to end",
        },
        {
          level: 4,
          text: "Across the life of the change, and one shared picture of the system keeps those stages from drifting.",
          example: "The requirement, the API, the code, and the test all point at the same map, so a renamed field gets updated in each of them.",
          report: "across the SDLC, kept consistent by a shared model",
        },
        {
          level: 5,
          text: "The whole path is a handoff between agents, not between people.",
          example: "A planning agent hands a spec to a coding agent, which hands a branch to a test agent. People are not passing the baton.",
          report: "a full SDLC loop handed between agents",
        },
      ],
    },
    {
      id: "context",
      gate: true,
      kicker: "The next morning",
      prompt: "Someone else picks up the same change tomorrow. What does the AI still know?",
      scene: "Close the laptop. If the context only lives in one person’s chat, it is gone. This is about what is still there in the morning.",
      options: [
        {
          level: 1,
          text: "The file that happens to be open, and whatever is still in that person’s chat.",
          example: "Yesterday’s prompt is in Priya’s Copilot history. When Sam opens the branch, the AI has no idea what was decided.",
          report: "the open file and that person's chat",
        },
        {
          level: 2,
          text: "Notes in the repo, and prompts people copy from a shared list.",
          example: "Sam opens AGENTS.md and the prompt list, points the AI at them, and carries on. He does not need Priya’s chat.",
          report: "repo markdown and a reused prompt library",
        },
        {
          level: 3,
          text: "The spec for this change. The next run reads the spec instead of someone retyping the story.",
          example: "The spec already has the rules, the data, and the cases. The next prompt is “implement this spec,” not a new essay.",
          report: "the spec, which the pipeline reads directly",
        },
        {
          level: 4,
          text: "The spec, plus a map of the system the tools can look up.",
          example: "The AI looks up the order service and its callers in a knowledge graph, instead of someone pasting a diagram into the chat.",
          report: "the spec plus a knowledge graph of the system",
        },
        {
          level: 5,
          text: "The agents go and get the spec, the map, and the code. Nobody pastes the context back in.",
          example: "A person does not assemble a prompt. The agent working the story fetches what it needs and continues.",
          report: "agents retrieve spec, graph, and code themselves",
        },
      ],
    },
    {
      id: "grounding",
      gate: true,
      kicker: "Made-up pieces",
      prompt: "How do you stop the AI from inventing an API, a table, or a flow that does not exist?",
      scene: "A common miss is a confident new endpoint that was never in the codebase. How does this team catch that before it merges?",
      options: [
        {
          level: 1,
          text: "A person notices, usually in review, or after something breaks.",
          example: "The AI adds POST /v2/refunds. A reviewer happens to know the real route is POST /payments/refund and catches it.",
          report: "a person notices inventions in review or after a bug",
        },
        {
          level: 2,
          text: "The repo notes name the modules and patterns the team trusts.",
          example: "AGENTS.md says “refunds go through PaymentClient. Do not add a new controller.” People point the AI at that note.",
          report: "context files name the modules and patterns to trust",
        },
        {
          level: 3,
          text: "The spec names the contracts, the data, and the situations the change has to cover.",
          example: "The spec says “call PaymentClient.refund, do not create a table, and cover a partial refund and a failed gateway.”",
          report: "the spec names the contracts and scenarios",
        },
        {
          level: 4,
          text: "The AI is only allowed to use what is on a map of the real system.",
          example: "If PaymentClient.refund is not in the knowledge graph, a made-up method is not treated as fair game.",
          report: "a knowledge graph grounds generation",
        },
        {
          level: 5,
          text: "The agents have to point at that map or the spec. If they cannot, the change is rejected.",
          example: "The coding agent cites PaymentClient.refund from the graph. A change with no citation never becomes a pull request.",
          report: "the loop rejects a change that cannot cite the graph or the spec",
        },
      ],
    },
    {
      id: "flow",
      gate: true,
      kicker: "From the ask to the merge",
      prompt: "A request comes in. What is true before the code is merged?",
      scene: "Picture a normal story, like “let a customer refund part of an order.” Walk the path from that sentence to the merge.",
      options: [
        {
          level: 1,
          text: "A developer reads the ticket and builds it, with a copilot beside them.",
          example: "The ticket is a few lines in Jira. The developer implements it in the editor while Copilot suggests lines.",
          report: "a developer implements the ticket with a copilot beside them",
        },
        {
          level: 2,
          text: "Developers build it from the ticket, using the shared prompts and the repo notes.",
          example: "They start from the ticket plus AGENTS.md and the team’s “how we change a service” prompt.",
          report: "developers implement with shared prompts and context files",
        },
        {
          level: 3,
          text: "Someone writes a proper spec first. The code, the tests, and the review follow that spec.",
          example: "Before coding, there is a spec with the rules, the API, and the cases. The diff is checked against that, not against the one-line ticket.",
          report: "a structured spec comes first, and the rest follows it",
        },
        {
          level: 4,
          text: "That spec is linked into a map of the system, and the change is produced inside that map.",
          example: "The spec is attached to the order and payment parts of the graph. The AI is not free to wander off and invent a new service.",
          report: "the spec is linked into a semantic graph before generation",
        },
        {
          level: 5,
          text: "Agents carry the request through the plan, the change, the tests, and the pull request. A person accepts it or sends it back.",
          example: "Nobody assigns themselves the coding step. The agents open the pull request, and the lead accepts or rejects it.",
          report: "agents carry the goal to a merge request, and a human accepts it",
        },
      ],
    },
    {
      id: "autonomy",
      gate: true,
      kicker: "Who presses next",
      prompt: "How far does a normal change get before a person has to ask for the next step?",
      scene: "If someone is typing “now write the test” and then “now open the pull request,” a person is still driving. This is about how many of those prompts you still need.",
      options: [
        {
          level: 1,
          text: "A person writes the change. The AI suggests lines, tests, and the occasional fix.",
          example: "The developer stays in the file. Copilot completes a block when asked, and the person keeps typing.",
          report: "a person writes the change and AI suggests pieces",
        },
        {
          level: 2,
          text: "The AI drafts most of the code, but a person still drives every stage.",
          example: "The developer asks for the controller, then the test, then a fix for the failing test. Nothing starts on its own.",
          report: "AI drafts the code and a person steers every stage",
        },
        {
          level: 3,
          text: "The AI produces the code and the tests from the spec. People review the spec and the result.",
          example: "Once the spec is agreed, one run produces the change and the tests. People read the diff. They do not prompt each file.",
          report: "AI implements from the spec, and people review spec and result",
        },
        {
          level: 4,
          text: "The spec, the code, the tests, and a note of what else is affected come from the spec and the map. People fix the map when it is wrong.",
          example: "A wrong caller shows up in the output. The fix is to correct the knowledge graph, not to hand-edit the same mistake next time.",
          report: "the artifact chain comes from the spec and the graph",
        },
        {
          level: 5,
          text: "The loop runs. People decide the goal, the risk, and whether to accept it. They do not operate each step.",
          example: "The lead sets the policy. Agents plan, edit, test, and report. The lead does not type “now do the tests.”",
          report: "people govern the loop and do not operate each step",
        },
      ],
    },
    {
      id: "review",
      gate: false,
      kicker: "Before you trust it",
      prompt: "Before the team trusts what the AI produced, what is it checked against?",
      scene: "“Someone looked at it” is an answer. The useful part is what they looked with: their own memory, a team guide, a spec, or a map of the system.",
      options: [
        {
          level: 1,
          text: "The person who asked for it reads it again.",
          example: "The author skims the diff, decides it looks fine, and opens the pull request.",
          report: "the author rereads it",
        },
        {
          level: 2,
          text: "Another developer, using the team’s notes and the shared prompts.",
          example: "A reviewer checks the change against AGENTS.md and the prompt that was supposed to be used.",
          report: "another developer, against conventions and the prompt library",
        },
        {
          level: 3,
          text: "QA, and the spec. The behavior is checked against the cases that were written down.",
          example: "QA runs the cases in the spec, including a partial refund and a failed payment, not only the happy path the author tried.",
          report: "QA and the spec, against acceptance criteria",
        },
        {
          level: 4,
          text: "The spec and the map of the system, including what else this change touches.",
          example: "The review lists the callers of PaymentClient and flags a new field that is not on the knowledge graph.",
          report: "the spec and the knowledge graph, including impact and drift",
        },
        {
          level: 5,
          text: "The rules and the bar for acceptance. Agents run those checks. A person handles the odd case.",
          example: "Agents run the tests, the policy checks, and the graph check. A person steps in only when something sits outside policy.",
          report: "agents run the checks and a person governs exceptions",
        },
      ],
    },
    {
      id: "tokens",
      gate: false,
      kicker: "The bill",
      prompt: "What is actually happening to the AI bill?",
      scene: "You do not need an exact number. Tokens are what the tools charge for. The pattern is enough: nobody looks, chat keeps growing, a big run spikes, or each run stays small.",
      options: [
        {
          level: 1,
          text: "It is small, or nobody is looking.",
          example: "Copilot is a flat seat per person. Nobody can say whether last month cost more than the month before.",
          report: "low, or nobody tracks it",
        },
        {
          level: 2,
          text: "It is high, and it climbs with how much people chat and retry.",
          example: "People paste large chunks of the repo into chat, try five times, and the bill follows the number of those conversations.",
          report: "high, and it grows with chat and retries",
        },
        {
          level: 3,
          text: "It is high, and one big spec run can jump the bill on its own.",
          example: "A single “implement this spec” run fans out across many files and costs more than a week of ordinary chat.",
          report: "high, and spec-driven runs can spike",
        },
        {
          level: 4,
          text: "Much lower than the chat-heavy days, because the spec and the map keep each run narrow.",
          example: "The run is “change PaymentClient.refund to match this spec,” not “here is the repo, please figure out refunds.”",
          report: "much lower, because the graph and the spec keep runs narrow",
        },
        {
          level: 5,
          text: "The agents have a budget. Cost is something the loop is told to manage.",
          example: "An agent stops, or picks a cheaper path, when a run would blow the budget for that story.",
          report: "agents budget the spend",
        },
      ],
    },
    {
      id: "productivity",
      gate: false,
      kicker: "Where the day gets shorter",
      prompt: "Where does this team actually get time back?",
      scene: "Be straight about the last month. Faster autocomplete on an easy function is not the same as a story that moves from spec to test without the usual wait.",
      options: [
        {
          level: 1,
          text: "On the easy stuff. The hard work takes about as long as it used to.",
          example: "Boilerplate and a simple test are quicker. A change that crosses three services still takes the old amount of time.",
          report: "simple tasks are faster, hard work is not",
        },
        {
          level: 2,
          text: "While coding. Outside of coding, not much has moved.",
          example: "Implementation is faster. Writing the story, the test plan, and the release notes takes as long as before.",
          report: "the gain is inside coding",
        },
        {
          level: 3,
          text: "From the spec through the tests, on work that goes through this flow.",
          example: "A story that used to wait on an analyst, then a developer, then QA, moves through those steps in the same AI run.",
          report: "the gain shows from spec through test",
        },
        {
          level: 4,
          text: "Across the life of the change, with less rework from the AI misunderstanding the system.",
          example: "Fewer pull requests come back because the AI called an API that does not exist.",
          report: "the gain is across the SDLC, with less rework from a misunderstood system",
        },
        {
          level: 5,
          text: "Most of a change moves ahead without a person standing at each step.",
          example: "The lead checks the goal and the acceptance. The hours in between are not spent prompting.",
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
              example: target ? target.example || "" : "",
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
