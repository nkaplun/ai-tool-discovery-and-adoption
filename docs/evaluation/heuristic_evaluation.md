# Heuristic Evaluation of Toolfit (DRAFT, evaluator 1)

CS5340 Project Phase 4, Group 4 (F26_4). First pass by Nicholas Kaplun, Dec 16. Jawad owns this section: merge in your own pass, cut or re-rate anything you disagree with, and fill in the parts marked TODO.

## 1. Process

**What we evaluated:** the current Toolfit build (the version with the Node + Express server, commit `2d9136b` on main), run locally at http://localhost:3000. Desktop Chrome at 1000 px wide and a phone-sized window (390 px).

**Heuristics:** Jakob Nielsen's 10 usability heuristics:

1. Visibility of system status
2. Match between system and the real world
3. User control and freedom
4. Consistency and standards
5. Error prevention
6. Recognition rather than recall
7. Flexibility and efficiency of use
8. Aesthetic and minimalist design
9. Help users recognize, diagnose, and recover from errors
10. Help and documentation

**Severity scale (Nielsen, 0 to 4):** 0 = not a problem, 1 = cosmetic, 2 = minor, 3 = major (important to fix), 4 = catastrophe (must fix before release).

**Steps:**

1. Each evaluator went through the full flow on their own, twice: once to learn it, once to judge each screen against the 10 heuristics.
2. Screens covered: What went wrong, Budget, Compare tools (collapsed and expanded cards), Try one, Report back, Done, plus the error states (empty task, no result picked, server not running).
3. Tasks used: the three Module 10 test tasks (biology homework refusal, Cursor credits ran out, report that a tool didn't work), plus two tasks outside the sample data ("help me write a poem for my mom", "ChatGPT keeps messing up my Excel formulas") to see how the system handles them.
4. We merged our lists, removed duplicates, and agreed on one severity for each problem.

TODO (Jawad): add your own pass, then note in step 4 how many problems each evaluator found and how many overlapped.

## 2. Findings

| # | Problem | Where | Heuristic | Severity |
|---|---|---|---|---|
| H1 | **Any task gets a confident answer, even ones Toolfit can't handle.** "Help me write a poem" and "ChatGPT keeps messing up my Excel formulas" both return the biology homework tools under the heading "3 tools that fit this task." Nothing shows how Toolfit understood the task, so the user can't tell the match is wrong. | Compare tools | #1 Visibility of system status; #2 Match with the real world | 3 |
| H2 | **"3 tools that fit" when 2 of them don't fit the budget.** In the Cursor task with "Free only", two of the three cards say "Over your budget", but the heading still says they fit, and they have the same green "Try it on my task" button as the free one. | Compare tools | #4 Consistency and standards; #5 Error prevention | 2 |
| H3 | **The Budget screen says "You can skip them" but answers are already picked.** "Free only" and "For school" are pre-selected. A user who skips gets filtered as a free-only student without knowing it, so a developer who can pay sees paid tools marked "Over your budget". | Budget | #2 Match with the real world; #1 Visibility of system status | 2 |
| H4 | **Choosing "Other" produces "How it's different from Other".** The comparison heading on every card uses the chip label, and there is no box to type which tool you actually use, so the main comparison feature can't work for these users. | What went wrong; Compare tools | #2 Match with the real world; #4 Consistency | 2 |
| H5 | **Clicking the Toolfit logo erases everything with no warning.** The logo starts over and clears the task, budget, chosen tool and checklist. It is in the same spot where many sites put a harmless "home" link. | Header, every screen | #3 User control and freedom; #5 Error prevention | 2 |
| H6 | **The test prompt makes the user retype what they already told us.** The Try screen shows the user's task at the top, but the prompt below says "[the question ChatGPT wouldn't answer]", and Copy copies the placeholder. The user has to remember and paste their own task back in. | Try one | #6 Recognition rather than recall; #7 Flexibility and efficiency | 2 |
| H7 | **The checklist and the report can disagree.** A user can tick 0 of 3 checks and then pick "It worked"; that report counts toward "kept using it" just the same. Nothing connects the two. | Try one; Report back | #4 Consistency; #5 Error prevention | 1 |
| H8 | **A report can't be undone.** After "Share my result" the Done screen says "Result shared", with no way to fix a wrong answer. | Done | #3 User control and freedom | 1 |
| H9 | **Nothing explains where the numbers come from.** "17 of 23 kept using it" and "No paid placements" are the main reasons to trust a match, but there's no explanation of who the 23 people are or how the ranking works. | Compare tools; header | #10 Help and documentation | 1 |
| H10 | **On a phone, the "Example filled in" message covers card text.** The pop-up sits over the middle of the first card for about two seconds. | Compare tools (phone) | #8 Aesthetic and minimalist design | 1 |
| H11 | **The task summary box wastes space on desktop.** "Edit" sits alone on a second line, making the box twice as tall as needed on every screen after step 1. | Budget; Compare tools | #8 Aesthetic and minimalist design | 1 |

Screenshots of each screen are in `heuristic_screenshots/`.

TODO (Jawad): add your findings, re-rate where you disagree, and add a screenshot for each problem rated 2 or higher.

## 3. What works well

- **Clear error messages that say how to fix the problem:** "Describe the task in a few words so we can match it." and "Pick one result so we can count it." (#9)
- **Progress bar with plain step names** ("What went wrong / Budget / Compare tools / Try one") shows where you are. (#1)
- **Examples to start from** let users skip typing. (#7)
- **Back and Edit links on every screen** after step 1. (#3)
- **The "≈ Similar AI to what you have" flag** answers the main question from our interviews (is this tool actually different?) right on the card. (#2)
- **If the server is down**, the page says so and how to fix it, instead of showing a blank screen. (#9)

## 4. Summary and implications

The main problem is **trust in the match itself** (H1, H2, H3). Toolfit's whole value is "these 3 tools fit your task", and right now it says that even when the task is outside what it knows, when tools are over budget, or when it guessed the budget for the user. Our interviews showed people already distrust AI tool recommendations, so a confident wrong match does more damage than no match.

The second group (H4, H6) is about **Toolfit not using what the user already told it**. That works against the "task first" idea that separates Toolfit from tool directories.

The rest (H7 to H11) are small, and some are expected in a prototype with sample data (H9).

## 5. Changes

Proposed fixes, highest severity first. These are the fixes we proposed. We built H1, H2 and H3 (see below). H4 to H6 are future work.

| # | Proposed fix | Effort |
|---|---|---|
| H1 | Show how the task was understood above the matches ("We matched this to: an AI refused a homework question"), and when no keywords match, say so: "We don't have tools for this kind of task yet. Try one of the examples." | Small |
| H2 | Change the heading to "1 tool in your budget, 2 more if you can spend more", show a divider before over-budget cards, and use a lighter button on them. | Small |
| H3 | Pre-select nothing. If the user skips, don't filter by budget, and say "Showing all prices" on the matches page. | Small |
| H4 | When "Other" is picked, show a short box: "Which tool?" Use that name in the comparison heading, or "your current tool" if it's left empty. | Small |
| H5 | Logo asks "Start over? Your task will be cleared." when anything is filled in. | Small |
| H6 | Put the user's task into the test prompt in place of the bracketed placeholder. | Small |

We recommend **H1, H2 and H3** as the fixes to build, because they are the highest severity and all three affect the main promise of the product.

### Changes we built (H1, H2, H3)

Built Dec 17 (Nicholas). Screenshots are in `before_after/`.

**H1: Any task got a confident answer.** (#1 Visibility of system status, #2 Match with the real world)
- **Before:** "Help me write a poem for my mom's birthday" showed the three biology homework tools under "3 tools that fit this task". ![H1 before](before_after/H1_before.png)
- **After:** Toolfit now says "We don't have tools for this kind of task yet", explains that it only suggests tools it has evidence for, and offers the three example tasks plus "Edit my task". When a task does match, a new line above the cards says how Toolfit read it ("We read this as: Your coding assistant ran out of credits or stopped working") with a "Not right? Edit your task" link. ![H1 after](before_after/H1_after.png)
- **Also fixed while building this:** matching used to read the current tool's name too, so any task from a "Claude Code" user counted as a coding task, because the name contains "code". Matching now reads only the task description.
- **Why it helps:** users can see what Toolfit understood and catch a wrong match, instead of trusting a confident wrong answer. Our interviews showed trust in recommendations is already low, so this protects the product's main promise.

**H2: "3 tools that fit" when 2 were over budget.** (#4 Consistency and standards, #5 Error prevention)
- **Before:** Cursor task with "Free only": heading "3 tools that fit this task", and every card had the same green "Try it on my task" button. ![H2 before](before_after/H2_before.png)
- **After:** the heading says "1 tool in your budget", with "Plus 2 more below if you can spend more" underneath. Over-budget tools sit below an "Over your budget" divider and have a lighter outline button. If nothing fits, the heading says "No tools in your budget for this task". ![H2 after](before_after/H2_after.png)
- **Why it helps:** the heading now matches what's on screen, and the strongest button points to a tool the user can actually afford.

**H3: Budget screen said "skip" but answers were already picked.** (#2 Match with the real world, #1 Visibility of system status)
- **Before:** "Free only" and "For school" were pre-selected, so skipping quietly filtered results as a free-only student. ![H3 before](before_after/H3_before.png)
- **After:** nothing is pre-selected, the text says "Skip them to see every tool at every price", and a user who skips sees "Showing every price, since you didn't set a budget" on the matches page. ![H3 after](before_after/H3_after.png)
- **Why it helps:** the screen does what it says, and no one is filtered by a choice they never made.

All 16 automated tests pass (`npm test`), including new tests for the "no match" case, matching on the description only, and "no budget set".

TODO (Jawad): check this against your own pass, and add anything you'd change.
