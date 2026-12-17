// Matching rules: which example task a description belongs to, and which
// tools to show for it. Pure functions, no file or network access, so they
// are easy to test (see test/match.test.js).

const BUDGETS = ["free", "twenty", "paid"];
const SETTINGS = ["school", "work", "personal"];

// Keywords for each example task. The prototype only has tools for these
// three kinds of task; anything else gets "no match" instead of a guess.
const KEYWORDS = {
  team: /market|team|approv|non-?technical|company|coworker|colleague/,
  tokens: /cursor|token|credit|bug|code|coding|deploy|repo|copilot|programming|developer/,
  bio: /homework|assignment|class|course|biology|science|study|exam|essay|reading|lecture|school|refus|won.?t answer|wouldn.?t answer|declin/
};

// Pick the example task closest to what the user typed, or null if the
// description doesn't fit any of them. Only the description is used: the
// current tool's name would mislead (every task from a "Claude Code" user
// would look like a coding task).
function pickScenario(text) {
  const t = String(text).toLowerCase();
  for (const key of ["team", "tokens", "bio"]) {
    if (KEYWORDS[key].test(t)) return key;
  }
  return null;
}

// Tool price tiers: 0 = free option, 1 = about $20/month, 2 = team/company plan.
function isOverBudget(tool, budget) {
  return (budget === "free" && tool.tier > 0) || (budget === "twenty" && tool.tier > 1);
}

// Share of people who kept using a tool after trying it for this task.
function keptRate(tool) {
  return tool.tried ? tool.kept / tool.tried : 0;
}

// Tools for a scenario, minus the one the user already has. Tools within
// budget come first; within each group, the tool most people kept using
// comes first (this is what the matches page promises).
function matchTools(scenario, current, budget) {
  return scenario.tools
    .filter(t => t.name !== current)
    .map(t => ({ ...t, over: isOverBudget(t, budget) }))
    .sort((a, b) => a.over - b.over || keptRate(b) - keptRate(a));
}

// Check a match request. Returns an error message, or null if it is fine.
function validateMatchRequest(body) {
  const task = typeof body.task === "string" ? body.task.trim() : "";
  if (task.length < 8) return "Describe the task in a few words so we can match it.";
  if (!body.current) return "Pick the tool you're using now, or choose Other.";
  if (body.budget && !BUDGETS.includes(body.budget)) return "Unknown budget.";
  if (body.where && !SETTINGS.includes(body.where)) return "Unknown setting.";
  return null;
}

module.exports = { pickScenario, isOverBudget, keptRate, matchTools, validateMatchRequest, BUDGETS, SETTINGS };
