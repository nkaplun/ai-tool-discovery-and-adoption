# Usability Test Your Own Project: Toolfit (Group 4)

CS5340 Human-Computer Interaction, Fall 2026. Module 10 Discussion 1, Group 4 (F26_4)

Jawad Hassan Basra, Nicholas Kaplun, Jikuan Wang

Prototype: https://claude.ai/artifact/XeR7ZQSwKqtoHiH4XvmG2E

## 1. Project and research question

**Project:** Toolfit is a task-first AI tool finder. The user describes the task their current AI tool just failed at, sets a budget and setting, compares three suggested tools that each explain how they differ from the user's current tool, and tries one on their own task.

**Research question:** Can someone who has never seen Toolfit go from "my AI tool just failed me" to picking a replacement they can actually use, and tell whether it is really different from the tool they already have, without help?

**Success criteria (set before testing):**

| Task | Pass if |
|---|---|
| Task 1 | 3 of 3 reach the test screen for a tool they chose, in under 3 minutes, with no more than 1 error |
| Task 2 | 2 of 3 correctly say whether their chosen tool runs on the same AI model as their current one, without help |
| Task 3 | 3 of 3 reach the screen showing other suggestions, in under 90 seconds |
| Overall | Average SEQ of 5 or higher on every task, and average SUS of 68 or higher |

## 2. Tasks

**Task 1:** "You're a college student. You asked ChatGPT for help with a question on your biology homework, and it refused to answer. You don't want to pay for anything. Use this site to find a different AI tool you could use for this instead. When you've found the one you'd go with, tell me which one and why."

**Task 2:** "Now imagine you're a software developer. You're in the middle of fixing an urgent bug, and your coding assistant, Cursor, tells you you've used up all your credits for the month. You could spend about as much as one streaming subscription per month. Find another tool to finish the fix with. Before you settle on one, find out whether it's actually a different AI or just the same AI you already use under another name."

**Task 3:** "Pretend you tried the tool you just picked on your bug, and it didn't help. Let the site know it didn't work out, and find something else to try."

## 3. Participants

Three classmates from other CS5340 teams (P1 to P3), tested in class. All are students who use AI tools, matching our persona. They used our clickable prototype (told the tool data is sample data), thought aloud, rated each task (SEQ) and filled in the SUS. We took turns, so each team member both moderated and took notes.

## 4. Results

| Task | Success | Median time | Avg errors | Avg SEQ (1 to 7) |
|---|---|---|---|---|
| 1. Find a free alternative | 3 of 3 | 173 s | 0.7 | 5.3 |
| 2. Check if it's the same AI | 2 of 3 alone, 1 with help | 150 s | 1.0 | 6.7 |
| 3. Report it didn't work | 3 of 3 | 117 s | 0.3 | 6.3 |

**Average SUS: 60** (P1 67.5, P2 50, P3 62.5), below the average of 68.

**Against our criteria:** Task 2 and all SEQ targets met. Task 1 missed on time (P2: 234 s). Task 3 missed on time, but everyone said it worked well with 0 or 1 errors, so that target was likely too strict. SUS missed.

People finished every task and rated each one easy, yet the SUS was below average: 2 of 3 agreed the system was "unnecessarily complex" and that they "needed to learn a lot" first.

## 5. Top findings

| # | Problem statement | Heuristic | Severity | Evidence |
|---|---|---|---|---|
| 1 | 2 of 3 users did not know where the flow was leading in Task 2, and 1 of 3 expected Toolfit to answer their question itself like a chatbot, because the first screen looks like a chat prompt and never says that Toolfit finds tools rather than answering questions. | #2 Match between system and the real world; #1 Visibility of system status | 3 (major) | P2: "expected from tool to answer the question like LLM", "had to find the purpose of website confused". P3: "Don't know where it was leading again". |
| 2 | 2 of 3 users said the screens had too much text or that information was hard to find, and the third called the interface "not user friendly", because each match card stacks a summary, tags, a comparison, statistics and two quotes. | #8 Aesthetic and minimalist design | 3 (major) | P3: "confusing amount of text". P1: "subtext is confusing", "information hard to find" (Tasks 1 and 2). |
| 3 | 2 of 3 users felt the suggested tools ran on AI models too similar to what they already use, and wanted more different options. | #2 Match between system and the real world (loose fit; mainly a product value issue) | 2 (minor) | P1: "models are similar, it should give different options", then in Task 3 "still give the similar information". P3: "if similar models, try different options". |

**Why these severities:** Problem 1 caused the only assisted task (P2, Task 2) and the slowest Task 1, and P2 could not recover alone. Problem 2 blocked no task, but it was the most common complaint and best explains the low SUS. Problem 3 did not hurt success; it also shows participants did notice shared AI models, which was our research question.

## 6. AI comparison

We gave Claude our anonymized raw notes (not our themes) using the assignment's example prompt (see appendix).

**Both found:** all three problems: too much text (#8), not knowing where the flow led (#1), and suggestions too similar (#2).

**AI missed or misjudged:** it split Problem 1 in two and counted the "purpose" part as 1 of 3, so it looked minor. From notes alone it couldn't see that this confusion caused the only assisted task and the slowest time. It also had no tone or hesitation to go on, though our one-line notes didn't capture those either.

**AI wrongly generalized:** it claimed "every problem happened in Tasks 1–2," but its own theme 3 quotes P1 in Task 3: "still give the similar information." It also tagged Task 3 with heuristic #9 (error recovery), but the tool failing there is part of our scenario, not a Toolfit error.

**Changed our thinking:** our draft said 3 of 3 found the screens text-heavy. The AI counted 2 of 3, since P2 only said "not user friendly." We agreed and revised Problem 2. Next time, note-takers should record what the participant was looking at when they say something that vague.

## 7. Design changes

**Fix 1 (Problem 1, purpose unclear).** The first screen now says "Toolfit doesn't answer your question. It finds a different AI tool that can," followed by the four steps. Progress labels changed from "Describe / Details / Matches / Try it" to "What went wrong / Budget / Compare tools / Try one."

**Before:**  
![Before: first screen](screenshots/before_describe.png)

**After:**  
![After: first screen](screenshots/after_describe.png)

**Fix 2 (Problem 2, too much text).** Cards now show only what's needed to choose: summary, tags, how it differs, and the "kept using it" statistic. Quotes moved into the expandable "What people said, and what's underneath" section, and the intro was cut to one sentence. The same screen height now shows two cards instead of one.

**Before:**  
![Before: match cards](screenshots/before_matches.png)

**After:**  
![After: match cards](screenshots/after_matches.png)

Problem 3 needs more varied tool data, not an interface change, so we left it for future work.

## 8. Reflections

**Jawad Hassan Basra:** Watching participants hesitate while comparing recommendations showed me that completing the tasks did not necessarily mean they trusted the results. I noticed that the usage numbers and explanations about how each tool differed influenced their decisions. This showed me that credibility is just as important as making the interface easy to use. Next, I would test whether new users can understand the updated recommendations and confidently choose a tool without assistance.

**Nicholas Kaplun:** What surprised me most was how far apart the task ratings and the SUS were. Every participant finished every task and rated each one a 5 or higher, yet the overall SUS came out at 60, below average, so completing a task did not mean the product felt easy. Watching the sessions also showed me how much our one-line notes left out, since we could not go back later and see what a participant was looking at when they called the interface "not user friendly." Next, I would test whether people trust the "kept using it" numbers enough to act on them, and whether they read the yellow same-AI tag as information or as a warning.

**Jikuan Wang:** What surprised me most was that some things that seemed clear to us were actually confusing to real users. For example, one user expected our website to answer questions like ChatGPT, while others had trouble finding the information they needed. This made me realize that we need to think more about what users see and understand when they visit our website for the first time, instead of assuming they already know how it works. Next, I would like to test our updated design with new users to see if they can understand the purpose of our website and find the right AI tools more easily without our help.

## Appendix: Step 7 AI prompt and output

**Prompt and anonymized raw notes given to Claude:**

> Here are anonymized notes from 3 usability sessions of our app. Group them into themes, say how many participants each theme affects, and link each to a Nielsen heuristic. Use only what is in the notes and quote the note behind each theme.
>
> P1, Task 1: information hard to find | subtext is confusing, take to the outside app
> P1, Task 2: information hard to find again | models are similar, it should give different options
> P1, Task 3: still give the similar information | all worked out
> P2, Task 1: Interface is not user friendly | expected from tool to answer the question like LLM
> P2, Task 2: Don't know where it was leading | had to find the purpose of website confused
> P2, Task 3: worked okay | it worked out well she understood
> P3, Task 1: Interface is not user friendly | confusing amount of text
> P3, Task 2: Don't know where it was leading again | if similar models, try different options
> P3, Task 3: worked okay | worked well and task understood end to end

(The prompt also included a two-line description of Toolfit and the three tasks.)

**AI output (summary of themes):**

1. Too much text, and information is hard to find. 2 of 3 (P1, P3). #8 Aesthetic and minimalist design.
2. Didn't know where the flow was going. 2 of 3 (P2, P3). #1 Visibility of system status.
3. Suggested tools were too similar. 2 of 3 (P1, P3). #2 Match between system and the real world.
4. Unclear what the app is for. 1 of 3 (P2). #2 Match between system and the real world.
5. "Not user friendly" with no detail. 2 of 3 (P2, P3). No heuristic can be justified.
6. Reporting a failed tool and trying another worked. 3 of 3. #9 Help users recognize, diagnose, and recover from errors.

It also noted that "take to the outside app" is unclear, and claimed that every problem happened in Tasks 1 and 2.
