(function () {
  const { LEVELS, QUESTIONS, levelById, score } = window.Assessment;
  const STORAGE_KEY = "ai-sdlc-rating-v1";
  const app = document.querySelector("#app");

  const state = {
    screen: "intro",
    team: "",
    lead: "",
    index: 0,
    answers: {},
    completedAt: null,
    fromLink: false,
  };

  const saved = loadSaved();
  const linked = readLink();
  if (linked) {
    state.team = linked.t || "";
    state.lead = linked.n || "";
    state.answers = linked.answers;
    state.completedAt = linked.d || new Date().toISOString();
    state.screen = "result";
    state.fromLink = true;
  }

  render();

  function render() {
    if (state.screen === "intro") app.innerHTML = introView();
    if (state.screen === "quiz") app.innerHTML = quizView();
    if (state.screen === "result") app.innerHTML = resultView();
    bind();
    const focus = app.querySelector("[data-focus]");
    if (focus) focus.focus();
  }

  function introView() {
    const resume = saved && Object.keys(saved.answers || {}).length > 0 && !saved.completedAt;
    const done = saved && saved.completedAt && saved.answers && Object.keys(saved.answers).length === QUESTIONS.length;
    return `
      <section class="intro">
        <div class="intro-copy">
          <p class="kicker">Internal assessment · AI SDLC</p>
          <h1>Where does this team actually sit?</h1>
          <p class="lede">Ten questions. The rating is the lowest definitional practice, so a strong coding habit cannot outvote a missing spec. Pick what is true this quarter, not the level the team is aiming at.</p>
          <form id="start-form" class="stack">
            <label class="field">
              <span>Team</span>
              <input name="team" required maxlength="80" autocomplete="organization" placeholder="Payments platform" value="${escapeAttr(resume ? saved.team : "")}" data-focus>
            </label>
            <label class="field">
              <span>Your name <em>optional</em></span>
              <input name="lead" maxlength="80" autocomplete="name" placeholder="So the result has an owner" value="${escapeAttr(resume ? saved.lead : "")}">
            </label>
            <p class="form-error" id="form-error" hidden>Add the team name. It is printed on the result you share.</p>
            <div class="intro-actions">
              <button class="primary" type="submit">${resume ? "Continue" : "Start the assessment"}</button>
              ${done ? '<button class="ghost" type="button" id="last">View last rating</button>' : ""}
              ${resume ? '<button class="text" type="button" id="discard">Start over</button>' : ""}
            </div>
            <p class="fine">About six minutes. Nothing is sent to a server. A result link stays in this browser until you copy it.</p>
          </form>
        </div>
        <aside class="scale" aria-label="The five levels">
          <p class="kicker">The scale the leads were asked to use</p>
          <ol>
            ${LEVELS.filter((level) => level.id > 0)
              .map(
                (level) => `
                <li style="--swatch:${swatch(level.id)}">
                  <span class="code">${level.code}</span>
                  <span>
                    <strong>${escapeHtml(level.name)}</strong>
                    <small>${escapeHtml(level.gloss)}</small>
                  </span>
                </li>`
              )
              .join("")}
          </ol>
        </aside>
      </section>`;
  }

  function quizView() {
    const question = QUESTIONS[state.index];
    const selected = state.answers[question.id];
    return `
      <section class="quiz">
        <header class="quiz-top">
          <p class="kicker"><span class="sr">Question </span>${String(state.index + 1).padStart(2, "0")} <span aria-hidden="true">/</span> ${String(QUESTIONS.length).padStart(2, "0")}</p>
          <p class="dimension">${escapeHtml(question.kicker)}</p>
          <div class="ticks" aria-hidden="true">
            ${QUESTIONS.map((_, i) => `<i class="${i < state.index ? "done" : ""} ${i === state.index ? "now" : ""}"></i>`).join("")}
          </div>
        </header>
        <h1 id="q-title" tabindex="-1" data-focus>${escapeHtml(question.prompt)}</h1>
        ${question.scene ? `<p class="scene">${escapeHtml(question.scene)}</p>` : ""}
        <div class="options" role="radiogroup" aria-labelledby="q-title">
          ${question.options
            .map(
              (option, i) => `
              <label class="option">
                <input type="radio" name="answer" value="${option.level}" ${selected === option.level ? "checked" : ""}>
                <span class="mark" aria-hidden="true"></span>
                <span class="option-text">
                  <em>${i + 1}</em>
                  <span>
                    <span class="choice">${escapeHtml(option.text)}</span>
                    ${option.example ? `<span class="example">${escapeHtml(option.example)}</span>` : ""}
                  </span>
                </span>
              </label>`
            )
            .join("")}
        </div>
        <p class="form-error" id="need-answer" hidden>Choose the row that is true for this team.</p>
        <div class="actions">
          <button class="ghost" type="button" id="back">${state.index === 0 ? "Back" : "Previous"}</button>
          <button class="primary" type="button" id="next">${state.index === QUESTIONS.length - 1 ? "See the rating" : "Next"}</button>
        </div>
      </section>`;
  }

  function resultView() {
    const result = score(state.answers);
    const level = result.level;
    const when = formatDate(state.completedAt);
    const binders = result.ceiling.map((row) => row.kicker.toLowerCase());
    const binderText =
      result.rating === 0
        ? "AI is not part of how this team ships yet, so the five-level scale has not started."
        : result.rating === 5
          ? "Every definitional practice is at the top of the model. The rating is L5."
          : result.ceiling.length === result.gates.length
            ? `Every definitional practice lands on ${level.code}, so that is the rating.`
            : `The rating stops at ${level.code} because of ${joinAnd(binders)}.`;

    return `
      <section class="result">
        <p class="kicker">${escapeHtml(state.team)}${state.lead ? ` · ${escapeHtml(state.lead)}` : ""} · ${escapeHtml(when)}</p>
        <article class="plate" style="--swatch:${swatch(level.id)}">
          <p class="plate-code">${escapeHtml(level.code)}</p>
          <h1>${escapeHtml(level.name)}</h1>
          <p>${escapeHtml(level.gloss)}</p>
        </article>
        <p class="verdict">${escapeHtml(binderText)}</p>
        <ol class="ladder" aria-label="Scale">
          ${LEVELS.filter((item) => item.id > 0)
            .map((item) => {
              const cls = item.id === level.id ? "here" : item.id < level.id ? "met" : "";
              return `<li class="${cls}"><span>${item.code}</span>${escapeHtml(item.name)}</li>`;
            })
            .join("")}
        </ol>
        <p class="honesty">This rating describes practices. The productivity and token figures below are the model’s description of ${escapeHtml(level.code)}, not a measurement of this team.</p>
        <dl class="facts">
          <div><dt>Productivity in the model</dt><dd>${escapeHtml(level.productivity)}</dd></div>
          <div><dt>Who uses AI</dt><dd>${escapeHtml(level.who)}</dd></div>
          <div><dt>What sets this level apart</dt><dd>${escapeHtml(level.differentiator)}</dd></div>
          <div><dt>Token cost in the model</dt><dd>${escapeHtml(level.tokens)}</dd></div>
        </dl>

        <h2>What set the ceiling</h2>
        <ul class="ceiling">
          ${result.ceiling
            .map(
              (row) => `<li><strong>${escapeHtml(row.kicker)}</strong><span>${escapeHtml(levelLabel(row.level))} · ${escapeHtml(row.report)}</span></li>`
            )
            .join("")}
        </ul>

        ${chart("Definitional practices", "These decide the rating. The lowest one wins.", result.gates, result.rating)}
        ${chart("Signals", "These describe the team. They do not move the rating up or down.", result.signals, result.rating)}

        ${
          result.next
            ? `<h2>To reach ${escapeHtml(result.next.code)} · ${escapeHtml(result.next.name)}</h2>
               <ul class="gap">
                 ${result.gap
                   .map(
                     (item) => `<li><strong>${escapeHtml(item.kicker)}</strong><span>${escapeHtml(item.text)}</span>${item.example ? `<span class="example">${escapeHtml(item.example)}</span>` : ""}</li>`
                   )
                   .join("")}
               </ul>`
            : `<h2>Nothing in this model sits above L5</h2><p class="note">Keep the evidence current. A loop that people have gone back to operating by hand is no longer L5.</p>`
        }

        <div class="actions result-actions noprint">
          <button class="primary" type="button" id="copy-summary">Copy summary</button>
          <button class="ghost" type="button" id="copy-link">Copy result link</button>
          <button class="ghost" type="button" id="print">Print</button>
          <button class="text" type="button" id="retake">Rate again</button>
        </div>
        <p class="fine noprint" id="copy-status" role="status">The result link contains the team name and the answers. Send it only to people who should see the rating.</p>
        <h2>Summary</h2>
        <pre class="summary-source" id="summary-source">${escapeHtml(summaryText(result, when))}</pre>
      </section>`;
  }

  function chart(title, note, rows, rating) {
    return `
      <h2>${escapeHtml(title)}</h2>
      <p class="note">${escapeHtml(note)}</p>
      <ul class="chart">
        ${rows
          .map((row) => {
            const mark = row.gate && row.level === rating ? "ceiling" : "";
            const relation = !row.gate && row.level > rating ? "ahead" : !row.gate && row.level < rating ? "behind" : "";
            return `
              <li class="${mark}">
                <div class="chart-label">
                  <strong>${escapeHtml(row.kicker)}</strong>
                  <span>${escapeHtml(levelLabel(row.level))}${relation === "ahead" ? " · ahead of the rating" : ""}${relation === "behind" ? " · behind the rating" : ""}${mark ? " · holds the rating" : ""}</span>
                </div>
                <div class="cells" aria-hidden="true">
                  ${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= row.level ? "on" : ""}" style="${n <= row.level ? `--swatch:${swatch(n)}` : ""}"></i>`).join("")}
                </div>
              </li>`;
          })
          .join("")}
      </ul>`;
  }

  function summaryText(result, when) {
    const level = result.level;
    const lines = [
      "AI SDLC maturity",
      `Team: ${state.team}`,
      state.lead ? `Lead: ${state.lead}` : null,
      `Date: ${when}`,
      `Rating: ${level.code} — ${level.name}`,
      "",
      "The rating is the lowest definitional practice. A higher score on one habit does not pull the team up.",
      "",
      "Held here by:",
      ...result.ceiling.map((row) => `- ${row.kicker}: ${row.report} (${levelLabel(row.level)})`),
      "",
      "Definitional practices:",
      ...result.gates.map((row) => `- ${row.kicker} — ${levelLabel(row.level)} — ${row.report}`),
      "",
      "Signals (these do not move the rating):",
      ...result.signals.map((row) => `- ${row.kicker} — ${levelLabel(row.level)} — ${row.report}`),
      "",
      `Model description of ${level.code}, not a measurement of this team:`,
      `Productivity: ${level.productivity}`,
      `Who uses AI: ${level.who}`,
      `Differentiator: ${level.differentiator}`,
      `Token cost: ${level.tokens}`,
    ];
    if (result.next) {
      lines.push("", `To reach ${result.next.code} — ${result.next.name}:`);
      result.gap.forEach((item) => lines.push(`- ${item.kicker}: ${item.text}`));
    }
    return lines.filter((line) => line !== null).join("\n");
  }

  function bind() {
    const form = document.querySelector("#start-form");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const team = String(data.get("team") || "").trim();
        const lead = String(data.get("lead") || "").trim();
        const error = document.querySelector("#form-error");
        if (!team) {
          error.hidden = false;
          form.querySelector("[name=team]").focus();
          return;
        }
        const continuing = saved && saved.team === team && !saved.completedAt;
        state.team = team;
        state.lead = lead;
        if (!continuing) {
          state.answers = {};
          state.index = 0;
        } else {
          state.answers = { ...saved.answers };
          state.index = Math.min(saved.index || 0, QUESTIONS.length - 1);
        }
        state.completedAt = null;
        state.screen = "quiz";
        state.fromLink = false;
        persist();
        render();
      });
    }

    const discard = document.querySelector("#discard");
    if (discard) {
      discard.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        location.href = location.pathname;
      });
    }

    const last = document.querySelector("#last");
    if (last && saved) {
      last.addEventListener("click", () => {
        state.team = saved.team || "";
        state.lead = saved.lead || "";
        state.answers = { ...saved.answers };
        state.completedAt = saved.completedAt;
        state.screen = "result";
        state.fromLink = false;
        history.replaceState(null, "", resultUrl());
        render();
      });
    }

    document.querySelectorAll(".option input").forEach((input) => {
      input.addEventListener("change", () => {
        const question = QUESTIONS[state.index];
        state.answers[question.id] = Number(input.value);
        persist();
        const error = document.querySelector("#need-answer");
        if (error) error.hidden = true;
      });
    });

    const next = document.querySelector("#next");
    if (next) next.addEventListener("click", advance);
    const back = document.querySelector("#back");
    if (back) {
      back.addEventListener("click", () => {
        if (state.index === 0) {
          state.screen = "intro";
          persist();
          render();
          return;
        }
        state.index -= 1;
        persist();
        render();
      });
    }

    document.removeEventListener("keydown", onKey);
    document.addEventListener("keydown", onKey);

    const copySummary = document.querySelector("#copy-summary");
    if (copySummary) {
      copySummary.addEventListener("click", async () => {
        const text = document.querySelector("#summary-source").textContent;
        await writeClipboard(text);
        flash("Summary copied.");
      });
    }
    const copyLink = document.querySelector("#copy-link");
    if (copyLink) {
      copyLink.addEventListener("click", async () => {
        const url = resultUrl();
        history.replaceState(null, "", url);
        await writeClipboard(url);
        flash("Result link copied.");
      });
    }
    const print = document.querySelector("#print");
    if (print) print.addEventListener("click", () => window.print());
    const retake = document.querySelector("#retake");
    if (retake) {
      retake.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        history.replaceState(null, "", location.pathname);
        location.href = location.pathname;
      });
    }
  }

  function onKey(event) {
    if (state.screen !== "quiz") return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const question = QUESTIONS[state.index];
    if (/^[1-9]$/.test(event.key)) {
      const option = question.options[Number(event.key) - 1];
      if (!option) return;
      const input = app.querySelector(`.option input[value="${option.level}"]`);
      if (input) {
        input.checked = true;
        input.dispatchEvent(new Event("change"));
        input.focus();
      }
    }
    if (event.key === "Enter" && event.target.tagName !== "BUTTON") {
      event.preventDefault();
      advance();
    }
  }

  function advance() {
    const question = QUESTIONS[state.index];
    if (state.answers[question.id] === undefined) {
      const error = document.querySelector("#need-answer");
      if (error) error.hidden = false;
      const first = app.querySelector(".option input");
      if (first) first.focus();
      return;
    }
    if (state.index === QUESTIONS.length - 1) {
      state.completedAt = new Date().toISOString();
      state.screen = "result";
      persist();
      history.replaceState(null, "", resultUrl());
      render();
      return;
    }
    state.index += 1;
    persist();
    render();
  }

  function persist() {
    if (state.fromLink && state.screen === "result") return;
    const payload = {
      team: state.team,
      lead: state.lead,
      index: state.index,
      answers: state.answers,
      completedAt: state.completedAt,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function resultUrl() {
    const data = {
      t: state.team,
      n: state.lead,
      a: QUESTIONS.map((question) => state.answers[question.id]),
      d: state.completedAt,
    };
    const encoded = toBase64Url(JSON.stringify(data));
    const url = new URL(location.href);
    url.search = `?r=${encoded}`;
    url.hash = "";
    return url.toString();
  }

  function readLink() {
    const param = new URLSearchParams(location.search).get("r");
    if (!param) return null;
    try {
      const data = JSON.parse(fromBase64Url(param));
      if (!Array.isArray(data.a) || data.a.length !== QUESTIONS.length) return null;
      const answers = {};
      QUESTIONS.forEach((question, index) => {
        const level = Number(data.a[index]);
        const known = question.options.some((option) => option.level === level);
        if (!known) throw new Error("bad level");
        answers[question.id] = level;
      });
      return { t: String(data.t || "Team"), n: String(data.n || ""), d: data.d, answers };
    } catch {
      return null;
    }
  }

  function flash(message) {
    const status = document.querySelector("#copy-status");
    if (status) status.textContent = message;
  }

  async function writeClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
  }

  function swatch(id) {
    return `var(--l${id})`;
  }

  function levelLabel(id) {
    const level = levelById(id);
    return level ? level.code : String(id);
  }

  function formatDate(iso) {
    const date = iso ? new Date(iso) : new Date();
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function joinAnd(items) {
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} and ${items[1]}`;
    return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/'/g, "&#39;");
  }

  function toBase64Url(value) {
    const bytes = new TextEncoder().encode(value);
    let binary = "";
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function fromBase64Url(value) {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
})();
