// Toolfit backend. Serves the web page and three API endpoints:
//   GET  /api/options   example tasks and the "what are you using now?" list
//   POST /api/match     task + current tool + budget + setting -> matching tools
//   POST /api/reports   save "did it work?" for a tool -> its updated counts

const path = require("path");
const express = require("express");
const { pickScenario, matchTools, validateMatchRequest } = require("./match");
const store = require("./store");

function createApp() {
  const app = express();
  app.use(express.json({ limit: "20kb" }));

  app.get("/api/options", (req, res) => {
    const { scenarios, currentTools } = store.loadTools();
    const examples = Object.entries(scenarios).map(([key, s]) => ({
      key, example: s.example, who: s.who, current: s.current
    }));
    res.json({ examples, currentTools });
  });

  app.post("/api/match", (req, res) => {
    const body = req.body || {};
    const error = validateMatchRequest(body);
    if (error) return res.status(400).json({ error });

    const { scenarios } = store.loadTools();
    const key = pickScenario(body.task);
    // Toolfit has no tools for this kind of task: say so instead of guessing.
    if (!key) return res.json({ scenario: null, understood: null, tools: [] });

    const reports = store.loadReports();
    // Add saved reports to the counts first, so the ranking uses the
    // up-to-date numbers.
    const withCounts = { ...scenarios[key], tools: scenarios[key].tools.map(t => store.withReports(t, key, reports)) };
    const tools = matchTools(withCounts, body.current, body.budget);
    res.json({ scenario: key, understood: scenarios[key].understood, tools });
  });

  app.post("/api/reports", (req, res) => {
    const { scenario, toolId, result, note } = req.body || {};
    const { scenarios } = store.loadTools();
    const sc = scenarios[scenario];
    const tool = sc && sc.tools.find(t => t.id === toolId);
    if (!tool) return res.status(400).json({ error: "Unknown tool for this task." });
    if (!store.RESULTS.includes(result)) return res.status(400).json({ error: "Pick one result so we can count it." });

    store.addReport({ scenario, toolId, result, note });
    const updated = store.withReports(tool, scenario, store.loadReports());
    res.status(201).json({ tool: { id: updated.id, name: updated.name, tried: updated.tried, kept: updated.kept } });
  });

  app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

  // The frontend: the same Toolfit page, now loading its data from the API.
  app.use(express.static(path.join(__dirname, "..", "prototype")));

  return app;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  createApp().listen(port, () => {
    console.log(`Toolfit is running at http://localhost:${port}`);
  });
}

module.exports = { createApp };
