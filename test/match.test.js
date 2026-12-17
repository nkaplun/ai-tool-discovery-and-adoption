const test = require("node:test");
const assert = require("node:assert");
const { pickScenario, matchTools, validateMatchRequest } = require("../server/match");
const { scenarios } = require("../server/data/tools.json");

test("descriptions go to the right example task", () => {
  assert.strictEqual(pickScenario("ChatGPT won't answer my biology question", "ChatGPT"), "bio");
  assert.strictEqual(pickScenario("Ran out of credits mid bug fix", "Cursor"), "tokens");
  assert.strictEqual(pickScenario("Our marketing team needs something IT will approve", "Claude Code"), "team");
});

test("the tool the user already has is never suggested", () => {
  const names = matchTools(scenarios.bio, "Claude", "free").map(t => t.name);
  assert.ok(!names.includes("Claude"));
  assert.strictEqual(names.length, 2);
});

test("over-budget tools are flagged and moved to the end", () => {
  const tools = matchTools(scenarios.tokens, "Cursor", "free");
  assert.strictEqual(tools[0].name, "GitHub Copilot");
  assert.deepStrictEqual(tools.map(t => t.over), [false, true, true]);
  assert.ok(matchTools(scenarios.tokens, "Cursor", "paid").every(t => !t.over));
});

test("too-short task and missing current tool are rejected", () => {
  assert.match(validateMatchRequest({ task: "help", current: "ChatGPT" }), /few words/);
  assert.match(validateMatchRequest({ task: "ChatGPT refused my question" }), /using now/);
  assert.strictEqual(validateMatchRequest({ task: "ChatGPT refused my question", current: "ChatGPT", budget: "free" }), null);
});

test("within budget, the tool most people kept comes first", () => {
  // NotebookLM 17/23 (74%), Claude 29/40 (73%), Perplexity 19/31 (61%)
  const names = matchTools(scenarios.bio, "ChatGPT", "free").map(t => t.name);
  assert.deepStrictEqual(names, ["NotebookLM", "Claude", "Perplexity"]);
});

test("tasks outside the sample data get no match instead of a guess", () => {
  assert.strictEqual(pickScenario("Help me write a poem for my mom"), null);
  assert.strictEqual(pickScenario("ChatGPT keeps messing up my Excel formulas"), null);
});

test("the current tool's name doesn't decide the match", () => {
  // "Claude Code" contains "code", but a poem is still not a coding task
  assert.strictEqual(pickScenario("Help me write a poem", "Claude Code"), null);
});

test("with no budget set, nothing is flagged as over budget", () => {
  assert.ok(matchTools(scenarios.team, "Claude Code", null).every(t => !t.over));
});
