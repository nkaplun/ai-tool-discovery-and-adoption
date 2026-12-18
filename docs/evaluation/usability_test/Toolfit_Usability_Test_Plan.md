# Toolfit Usability Test Plan (Group 4)

Module 10 Discussion 1. Draft for Jawad, Jikuan and Nicholas to review before the pilot.

**What we test:** the Toolfit clickable prototype (`prototype/index.html`), opened locally in a browser. Use the local file, not the claude.ai link, so participants don't need a Claude login. Reset between participants with "Start a new search" or by reloading the page.

**Participants:** 3 to 5 classmates from other teams (the test runs in class). They fit our persona: students who already use at least one AI tool (ChatGPT, Claude, Cursor, Copilot, etc.). If we can choose, include at least one person who uses an AI coding tool, since Task 2 is about one. No Group 4 members.

---

## 1. Research question and success criteria

**Research question:** Can someone who has never seen Toolfit go from "my AI tool just failed me" to picking a replacement they can actually use, and tell whether it is really different from the tool they already have, without help?

The part we are least sure about is the second half: whether people notice and understand the "same underlying model" flag and the "how it's different" section, or skim past them to the price.

**Success criteria (set before testing).** Report results as counts ("4 of 5"), not percentages; with this few people, percentages overstate precision.

| Task | Pass if |
|---|---|
| Task 1: find a free alternative | At least 4 of 5 participants (3 of 4, or 3 of 3) reach the test screen for a tool they chose, in under 3 minutes, with no more than 1 error |
| Task 2: check if it's the same AI | At least 3 of 5 (3 of 4, or 2 of 3) correctly say whether their chosen tool runs on the same AI model as their current one, without help |
| Task 3: say it didn't work | At least 4 of 5 (3 of 4, or 3 of 3) reach the screen showing other suggestions, in under 90 seconds |
| Overall | Average ease rating (SEQ) of 5 or higher on every task, and average SUS of 68 or higher (68 is the industry average) |

---

## 2. Tasks (read these aloud exactly as written)

The wording avoids the prototype's button and heading text ("failing at", "matches", "budget", "setting", "underneath", "report back", "try it on my task"). Hand the participant a printed card with the same text so they can reread it.

**Task 1**
> You're a college student. You asked ChatGPT for help with a question on your biology homework, and it refused to answer. You don't want to pay for anything. Use this site to find a different AI tool you could use for this instead. When you've found the one you'd go with, tell me which one and why.

*End point:* participant reaches the test screen for a tool and names it with a reason.
*Note-taker watch for:* typing their own description vs. clicking an example; whether they set the free-only option; whether their reason comes from the "how it's different" text or just the price and name.

**Task 2** (reset the prototype first)
> Now imagine you're a software developer. You're in the middle of fixing an urgent bug, and your coding assistant, Cursor, tells you you've used up all your credits for the month. You could spend about as much as one streaming subscription per month. Find another tool to finish the fix with. Before you settle on one, find out whether it's actually a different AI or just the same AI you already use under another name.

*End point:* participant picks a tool and correctly states whether it runs on the same model as Cursor (from the yellow flag or the expandable details section).
*Note-taker watch for:* whether they find the yellow "≈" flag or the expandable section on their own; what they think the flag means. Yellow usually signals a warning, so watch for people reading it as "avoid this tool" instead of "same AI, new name."

**Task 3** (continue from Task 2, don't reset)
> Pretend you tried the tool you just picked on your bug, and it didn't help. Let the site know it didn't work out, and find something else to try.

*End point:* participant reaches the screen listing the other suggestions.
*Note-taker watch for:* whether they look for a way to give feedback at all, or just hit Back.

**Pilot:** run all three tasks with one teammate first. If they ask "what do you mean by ___?" or the task gives away a step, fix the wording before real sessions.

---

## 3. Moderator script

### Before starting (about 2 min)

> Thanks for helping. We're a student team testing a design for a class project. We're testing the design, not you, so there are no wrong answers. If something is confusing, that's exactly what we want to find.
>
> This is a mock-up. The tool names, prices and reviews in it are sample data, and some parts are simplified.
>
> Please think aloud as you go: say what you're looking at, what you're trying to do, and what you expect to happen. I may not answer questions during the tasks, because I want to see how the design works on its own.
>
> You can stop at any time. Is it OK if we [record the screen and audio / take notes]? We'll remove your name from anything we write up.

Get a clear verbal "yes" before recording. Note the consent in the session notes.

**Quick background (don't record names):**
- Are you a student, working, or both?
- Which AI tools do you use, and roughly how often?
- Have you ever switched from one AI tool to another? What made you switch?

### During each task

- Read the task, hand over the card, say "Go ahead whenever you're ready," and start the timer.
- Stay neutral: no hints, no "good," no correcting.
- If they go quiet: "What are you thinking right now?"
- If they're stuck: only "What are you looking for?" or "What would you expect to happen?"
- If they're stuck for more than about 2 minutes past the time target, or ask to stop, end the task and score it as help given (0.5) or fail (0).
- Stop the timer when they reach the end point or give up.

### After each task

1. **Ease rating (SEQ):** "Overall, how easy or difficult was this task, from 1, very difficult, to 7, very easy?"
2. **Follow-up:** "What did you expect to happen when you clicked ___?" (fill in a moment where they hesitated or went the wrong way)
3. "What was confusing?"
4. "What was easy or helpful?"
5. Task 2 only, if they didn't say it: "What do you think the yellow tag on that card means?" (ask after scoring, so it doesn't count as help)

### After all tasks

1. Hand them the SUS questionnaire (below) to fill in on their own.
2. "If you could change one thing about this site, what would it be?"
3. "Would you trust the suggestions this site gave you? Why or why not?"
4. Thank them.

---

## 4. SUS questionnaire (give to participant)

Use the standard wording below. Don't reword it, or the score stops being comparable to the 68 average. In each item, "this system" means the Toolfit site.

For each statement, circle one: 1 = strongly disagree, 5 = strongly agree.

| # | Statement | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 1 | I think that I would like to use this system frequently. | | | | | |
| 2 | I found the system unnecessarily complex. | | | | | |
| 3 | I thought the system was easy to use. | | | | | |
| 4 | I think that I would need the support of a technical person to be able to use this system. | | | | | |
| 5 | I found the various functions in this system were well integrated. | | | | | |
| 6 | I thought there was too much inconsistency in this system. | | | | | |
| 7 | I would imagine that most people would learn to use this system very quickly. | | | | | |
| 8 | I found the system very cumbersome to use. | | | | | |
| 9 | I felt very confident using the system. | | | | | |
| 10 | I needed to learn a lot of things before I could get going with this system. | | | | | |

Scoring is done in `Toolfit_Usability_Results.xlsx`: enter the raw 1 to 5 answers and it calculates the 0 to 100 score.

---

## 5. Note-taker sheet (one per participant)

Participant ID: P__  Moderator: ____  Note-taker: ____  Date: ____  Consent to record: Y / N

Also note: frustration even when the task succeeds, and any moment where what they **say** doesn't match what they **do** (e.g. "this one's a different AI" about a tool flagged as the same AI).

| Time (mm:ss) | Task | What happened (hesitation, wrong click, backtrack, question, quote, frustration, say vs. do mismatch) |
|---|---|---|
| | | |
| | | |
| | | |

| Task | Success (1 / 0.5 / 0) | Time (sec) | Errors (wrong clicks, dead ends, backtracks) | SEQ (1 to 7) |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

Answer to "change one thing": ______________________

Answer to "would you trust the suggestions": ______________________

---

## 6. Roles

Each of us must moderate or take notes in at least one session.

| Session | Participant | Moderator | Note-taker |
|---|---|---|---|
| Pilot | (teammate) | | |
| 1 | P1 | | |
| 2 | P2 | | |
| 3 | P3 | | |
| 4 | P4 | | |
| 5 | P5 | | |

If time allows after we make the 2 fixes, re-test them with 1 or 2 classmates who haven't seen Toolfit yet.

Keep raw notes, recordings and the results spreadsheet. The instructor may ask for them.
