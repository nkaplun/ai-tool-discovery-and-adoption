// Starts the real server on a random port with a temporary data folder,
// then calls the API the same way the page does.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");

process.env.TOOLFIT_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "toolfit-test-"));
const { createApp } = require("../server/server");

let server, base;
test.before(() => new Promise(resolve => {
  server = createApp().listen(0, () => { base = `http://localhost:${server.address().port}`; resolve(); });
}));
test.after(() => { server.close(); fs.rmSync(process.env.TOOLFIT_DATA_DIR, { recursive: true, force: true }); });

const post = (p, body) => fetch(base + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const bioTask = { task: "ChatGPT won't answer a question for my biology assignment", current: "ChatGPT", budget: "free", where: "school" };

test("GET /api/options lists the example tasks", async () => {
  const data = await (await fetch(base + "/api/options")).json();
  assert.strictEqual(data.examples.length, 3);
  assert.ok(data.currentTools.includes("ChatGPT"));
});

test("POST /api/match returns three tools for the biology task", async () => {
  const res = await post("/api/match", bioTask);
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.scenario, "bio");
  assert.deepStrictEqual(data.tools.map(t => t.name), ["NotebookLM", "Claude", "Perplexity"]);
});

test("POST /api/match says how it read the task", async () => {
  const data = await (await post("/api/match", bioTask)).json();
  assert.match(data.understood, /school question/);
});

test("POST /api/match returns no tools for a task it doesn't cover", async () => {
  const res = await post("/api/match", { ...bioTask, task: "Help me write a poem for my mom" });
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.scenario, null);
  assert.deepStrictEqual(data.tools, []);
});

test("POST /api/match rejects a task that is too short", async () => {
  const res = await post("/api/match", { ...bioTask, task: "help" });
  assert.strictEqual(res.status, 400);
  assert.match((await res.json()).error, /few words/);
});

test("a report is saved and changes the counts", async () => {
  const before = (await (await post("/api/match", bioTask)).json()).tools.find(t => t.id === "notebooklm");
  const res = await post("/api/reports", { scenario: "bio", toolId: "notebooklm", result: "yes", note: "Cited every page." });
  assert.strictEqual(res.status, 201);
  const { tool } = await res.json();
  assert.strictEqual(tool.tried, before.tried + 1);
  assert.strictEqual(tool.kept, before.kept + 1);

  const after = (await (await post("/api/match", bioTask)).json()).tools.find(t => t.id === "notebooklm");
  assert.strictEqual(after.kept, before.kept + 1);
  assert.strictEqual(after.quotes[0][0], "Cited every page.");
});

test("a report without a result or for an unknown tool is rejected", async () => {
  assert.strictEqual((await post("/api/reports", { scenario: "bio", toolId: "notebooklm" })).status, 400);
  assert.strictEqual((await post("/api/reports", { scenario: "bio", toolId: "nope", result: "yes" })).status, 400);
});

test("the page itself is served", async () => {
  const res = await fetch(base + "/");
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /Toolfit/);
});
