# Toolfit

**A task-first AI tool finder for students and early-career professionals**

CS5340 Human-Computer Interaction, Fall 2026, Project F26_4 (Group 4)

- **Status:** Final project demo
- **Repository:** https://github.com/nkaplun/ai-tool-discovery-and-adoption
- **Recorded demo:** https://youtu.be/nGFODBQPDZ0

## Team Members

- Jawad Hassan Basra — heuristic evaluation, README and demo walkthrough
- Nicholas Kaplun — backend, heuristic fixes and video editing
- Jikuan Wang — usability-testing report, code explanation and final report

## Project Summary

New AI tools appear constantly, but students and early-career professionals often hear about them through scattered sources and cannot easily tell which recommendation fits their exact problem. Toolfit helps a user find an alternative after their current AI tool fails at a specific task.

Instead of presenting a general directory, Toolfit asks what went wrong, what tool the person currently uses and, optionally, their budget and setting. It then recommends relevant alternatives, explains how each one differs, shows evidence from people with a similar task and gives the user a short test to try. The user can report whether the recommendation worked; that report is saved locally and updates the evidence counts and ranking.

### Main Features

- Four-step task-first workflow: describe, budget, compare and try
- Clear explanation of how Toolfit interpreted the task
- Recommendations separated by whether they fit the selected budget
- Ranking based on the percentage of sample users who kept using each tool
- Comparison with the user's current tool and disclosure of underlying models
- Ready-to-copy test prompts and task-specific checklists
- Saved user reports that update recommendation counts
- Clear validation, no-match and server-error states
- Responsive light/dark interface with keyboard focus indicators and reduced-motion support

## Screenshots

### Describe the problem

![Toolfit task description screen](prototype/screens/describe.png)

### Compare recommendations

![Toolfit comparison screen](prototype/screens/matches.png)

### Try a recommendation

![Toolfit test screen](prototype/screens/try.png)

Additional screens are available in [`prototype/screens/`](prototype/screens/).

## Required Software

| Software | Requirement |
|---|---|
| Node.js | Version 18 or newer; tested with 20.18.0 |
| npm | Included with Node.js; tested with 10.8.2 |
| Web browser | A current desktop version of Chrome, Edge, Firefox or Safari |

The only application dependency is Express 5.3.0, installed from `package-lock.json`. Toolfit does not require a database, account, password, API key, paid service or `.env` file.

## Setup and Run Instructions

These instructions start both the frontend and backend.

1. Clone the repository:

   ```bash
   git clone https://github.com/nkaplun/ai-tool-discovery-and-adoption.git
   ```

2. Enter the project directory:

   ```bash
   cd ai-tool-discovery-and-adoption
   ```

3. Confirm that Node.js 18 or newer is installed:

   ```bash
   node --version
   ```

4. Install the exact dependencies from `package-lock.json`:

   ```bash
   npm install
   ```

5. Reset saved reports so the counts match the sample data:

   ```bash
   npm run reset
   ```

6. Start Toolfit:

   ```bash
   npm start
   ```

7. Open http://localhost:3000 in a browser. Keep the terminal running while using the application.

8. To stop the server, return to the terminal and press `Control + C`.

### Run the Tests

In the project directory, run:

```bash
npm test
```

Expected result: all 16 automated tests pass. The tests start the real Express application on a temporary port and cover the API, matching, budget ordering, validation, saved reports and the served webpage.

### Reset the Demonstration Data

```bash
npm run reset
```

This deletes locally saved reports and returns all displayed counts to the illustrative sample numbers. Run it immediately before recording or repeating the demonstration task.

## Task Shown in the Video

The recorded walkthrough will demonstrate the following realistic task:

> ChatGPT won't answer a question for my biology assignment.

1. First, attempt to continue with an empty task to show the validation message and recovery.
2. Enter the biology-assignment task and select **ChatGPT** as the current tool.
3. Select **Free only** and **For school**.
4. Compare the three recommendations and review how Toolfit interpreted the task.
5. Choose a recommendation, copy its test prompt and review the checklist.
6. Report whether it worked and confirm that the saved evidence count changes.

**Expected result:** Toolfit interprets the request as a school question that the current AI could not answer and recommends NotebookLM, Claude and Perplexity. The page explains the differences, shows all three within the selected budget and saves the final report. An unsupported task instead produces a clear no-match state rather than unrelated recommendations.

## How It Works

The Express server serves the static frontend and three JSON API routes:

| Route | Purpose |
|---|---|
| `GET /api/options` | Returns the example tasks and supported current-tool choices |
| `POST /api/match` | Validates the request, identifies a supported scenario and returns ranked recommendations |
| `POST /api/reports` | Saves the user's result and returns updated tried/kept counts |

The main components are:

- `prototype/index.html`: single-page frontend, screen rendering and API calls
- `server/server.js`: Express server, static frontend and API routes
- `server/match.js`: validation, scenario selection, budget logic and ranking
- `server/store.js`: reads sample tool data and saves local reports safely
- `server/data/tools.json`: illustrative scenarios, tools, prices, prompts and starting evidence counts
- `server/data/reports.json`: locally submitted reports; removed by `npm run reset`
- `test/`: API and matching tests using Node's built-in test runner

When a user submits a task, the frontend sends it to `/api/match`. The server matches only the task description against one of three supported scenarios, removes the tool the user already has, marks recommendations that exceed the budget and ranks each group by its kept-using rate. When the user reports back, `/api/reports` saves the response; the next match request includes that report in the displayed counts and ranking.

## Repository Contents

- `prototype/`: frontend and interface screenshots
- `server/`: backend, matching, storage and sample data
- `test/`: 16 automated API and matching tests
- `docs/evaluation/heuristic_evaluation.md`: two-evaluator Nielsen heuristic review, severity ratings and implemented fixes
- `docs/evaluation/before_after/`: before-and-after evidence for heuristic fixes H1–H3
- `docs/evaluation/heuristic_screenshots/`: heuristic-evaluation evidence
- `docs/evaluation/usability_test/`: test plan, tasks, SUS questions, results sheet, findings and before/after screenshots
- `docs/F26_4_Phase1_Research_and_Planning.docx`: research and planning report
- `docs/F26_4_Phase3_Report.docx`: prototype report
- `package.json` and `package-lock.json`: dependency and command definitions

## Evaluation

### Heuristic Evaluation

Two evaluators reviewed Toolfit using Nielsen's ten usability heuristics and the 0–4 severity scale. The three highest-priority original findings were implemented:

- Unsupported tasks now receive a clear no-match message instead of random tools.
- The results page shows how Toolfit interpreted the task.
- Budget headings, sections and button emphasis now match the user's selection.
- The budget screen no longer makes unrequested default selections.

The full process, findings, evidence and remaining recommendations are in [`docs/evaluation/heuristic_evaluation.md`](docs/evaluation/heuristic_evaluation.md).

### Usability Testing

The team conducted one round of testing with three participants using realistic tasks and a think-aloud approach. The repository includes the test plan, SUS questions, anonymized notes, results spreadsheet, findings and before/after changes in [`docs/evaluation/usability_test/`](docs/evaluation/usability_test/).

The main usability improvements clarified Toolfit's purpose on the first screen and reduced the amount of text shown on recommendation cards.

## Accessibility

- Semantic headings, fieldsets, labels and buttons
- `aria-live` status region for screen changes and errors
- `aria-current` progress state and pressed-state labels
- Visible keyboard focus indicators
- Keyboard-operable controls
- Responsive layout and touch-friendly targets
- Light and dark color themes
- Reduced animation when the operating system requests reduced motion

## Known Problems and Limitations

- The prototype covers only three task categories: school-question refusal, coding-assistant credits and workplace approval. Other tasks receive a no-match message.
- The task-box placeholder mentions PDF summarization, but that wording is not currently a separate supported matching category; use one of the three example buttons for a guaranteed demonstration.
- Tool descriptions, prices, quotes and starting evidence counts are illustrative sample data and may not reflect current commercial products.
- Reports are stored in a local JSON file. There are no accounts, shared database or multi-device synchronization.
- Choosing **Other** does not allow the user to name their current tool, so comparison wording remains generic.
- A submitted report cannot currently be edited or undone.
- On some navigation positions, the sticky progress header can partially cover the next screen's heading.
- The empty-task validation message appears near the Continue button rather than directly below the task field.

## Reproducibility Check

- **Tester:** Weisi Chen (Group 3)
- **Date:** December 18, 2026
- **Result:** She successfully ran the project on a different computer and completed the demo task using only the README. No issues were reported, and no fixes were needed.

### Additional Team Testing

- **Fresh copy on macOS (Dec 16 to 18):** Claude Code copied the repository without `node_modules` on Nicholas's laptop, ran `npm install`, `npm test` (all tests pass) and `npm start`, and completed the video task in an automated Chrome browser. The README screenshots were regenerated this way on Dec 18.
- **Jawad's computer (Dec 18):** Jawad followed the setup steps and reports that all 16 tests pass.
- **Problems found and fixed:** matching used the current tool's name as well as the task, so "Claude Code" made every task look like a coding task; it now uses only the task description. The page now shows a clear message if the server is not running.

## Credits and AI-Tool Disclosure

- The application was designed and implemented by the Group 4 team.
- [Express](https://expressjs.com/) is used to serve the frontend and provide the API.
- Interface fonts are loaded from [Google Fonts](https://fonts.google.com/): Bricolage Grotesque, Instrument Sans and JetBrains Mono.
- Product names belong to their respective companies. Tool information and user evidence are illustrative prototype data, not endorsements or paid placements.
- Claude (Anthropic) was used throughout the project: to build the Phase 3 prototype; through Claude Code, to write the Express backend, the automated tests and the heuristic fixes H1 to H3; to draft the first heuristic-evaluation pass and video narration; and to group anonymized usability notes. The team reviewed, tested and edited all of it.
- ChatGPT/Codex assisted with documentation, organizing the independent heuristic pass and repository edits. The team reviewed and approved the final content.

## Earlier Prototype

The earlier static artifact did not include the server or saved reports: https://claude.ai/artifact/XeR7ZQSwKqtoHiH4XvmG2E
