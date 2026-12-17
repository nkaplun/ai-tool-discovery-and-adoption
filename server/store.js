// Saves and reads "did it work?" reports.
//
// tools.json holds the sample tool data, including starting counts
// ("17 of 23 kept using it"). It is never changed by the app.
// reports.json holds every report users submit. The counts shown on screen
// are the starting counts plus the saved reports, so `npm run reset`
// (which deletes reports.json) brings everything back to the sample numbers.

const fs = require("fs");
const path = require("path");

const DATA_DIR = process.env.TOOLFIT_DATA_DIR || path.join(__dirname, "data");
const TOOLS_FILE = path.join(__dirname, "data", "tools.json");
const REPORTS_FILE = path.join(DATA_DIR, "reports.json");

const RESULTS = ["yes", "partly", "no"];
const MAX_NOTE = 500;

function loadTools() {
  return JSON.parse(fs.readFileSync(TOOLS_FILE, "utf8"));
}

function loadReports() {
  try {
    return JSON.parse(fs.readFileSync(REPORTS_FILE, "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") return [];
    throw e;
  }
}

function saveReports(reports) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  // Write to a temporary file first, then rename, so a crash mid-write
  // never leaves a half-written reports.json behind.
  const tmp = REPORTS_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(reports, null, 2) + "\n");
  fs.renameSync(tmp, REPORTS_FILE);
}

// Add saved reports to a tool's starting counts, and put the newest
// written notes in front of the sample quotes.
function withReports(tool, scenarioKey, reports) {
  const mine = reports.filter(r => r.scenario === scenarioKey && r.toolId === tool.id);
  const notes = mine
    .filter(r => r.note)
    .slice(-2)
    .reverse()
    .map(r => [r.note, `Toolfit user, ${r.result === "yes" ? "kept it" : r.result === "partly" ? "partly worked" : "didn't work"}`]);
  return {
    ...tool,
    tried: tool.tried + mine.length,
    kept: tool.kept + mine.filter(r => r.result === "yes").length,
    quotes: [...notes, ...tool.quotes].slice(0, 3)
  };
}

function addReport({ scenario, toolId, result, note }) {
  const reports = loadReports();
  const report = {
    scenario,
    toolId,
    result,
    note: typeof note === "string" ? note.trim().slice(0, MAX_NOTE) : "",
    at: new Date().toISOString()
  };
  reports.push(report);
  saveReports(reports);
  return report;
}

function resetReports() {
  fs.rmSync(REPORTS_FILE, { force: true });
}

module.exports = { loadTools, loadReports, addReport, withReports, resetReports, RESULTS, REPORTS_FILE };
