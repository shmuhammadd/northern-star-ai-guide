---
sidebar_position: 2
title: "2. The weekly rhythm"
---

Every week has the same shape. You study alone from Monday to Friday, ask questions in Discord as they come up, and meet the cohort for two hours at the weekend.

| Day | What happens |
|---|---|
| Monday | You post three lines in `#monday-check-in` |
| Monday to Friday | You watch the assigned videos, read and code. You ask questions in the channel. Your pod meets once. |
| Friday | You push the week's work and your weekly log to GitHub. You post your hardest question for the weekend. |
| Saturday or Sunday | The live meeting: two hours, same time every week |

## The weekend meeting

The meeting is the only live time we have, about 80 hours across the year. We use it for what you cannot get from a video.

Each meeting opens with 10 minutes of wins and notices and closes with 10 minutes on next week's tasks. The 100 minutes between follow a monthly rotation.

| Week of the month | Main segment |
|---|---|
| 1 | Technical: the hardest questions from the channel, then a live review of one student's code |
| 2 | Reading group: two students present a paper or a book, then discussion |
| 3 | Technical: questions, then a worked problem |
| 4 | Skills: a writing clinic, an application clinic, an AI-use session or a guest speaker |

In the last two weeks of each phase, both meetings are [gates](./03-gates-and-portfolio.md).

We record every meeting and post it the same day. Cameras are optional in ordinary meetings. Turn yours on for gates and mock interviews.

## Where we talk

**Discord** holds the work. It has channels, threads, code formatting and search, so an answer from week 6 can still be found in week 30.

**WhatsApp** carries reminders and urgent notices only. Mentors post there and nobody else does.

| Channel | Purpose |
|---|---|
| `#announcements` | Mentors only |
| `#monday-check-in` | Your three-line post |
| `#questions-python`, `#questions-ml`, `#questions-nlp` | One thread per question |
| `#papers` | Reading group papers and your summaries |
| `#writing` | Drafts for peer edits |
| `#applications` | Deadlines, statements, tips |
| `#wins` | Finished courses, accepted papers, offers |
| `#pod-1`, `#pod-2` and so on | Private to each pod |

## The Monday post

Three lines. Keep each to a sentence.

```text
Last week: finished Karpathy video 2, pushed the bigram model.
This week: MLP language model, read the word2vec paper.
Blocked by: my loss stops falling at 2.4 and I do not know why.
```

## The weekly log

A file called `logs/week-NN.md` in your repository, pushed by Friday night.

```text
# Week 14

Hours: 11
Finished: micrograd from scratch, with tests. Book note on Deep Work.
Not finished: PyTorch tutorial part 2. Moving it to Monday.
Blocked by: nothing this week.
One thing I learned: the loss at initialisation should be near ln(27).
```

Write it yourself in five minutes. We read every log.

## How to ask a question

A clear question is half of research. These five rules apply to every technical question.

1. **Ask in public.** Use the question channels, not private messages to mentors. Your question is usually four other students' question too.
2. **Show your attempt.** Say what you tried, what you expected and what happened. Paste the code and the full error as text. A photo of your screen cannot be searched or copied.
3. **Students answer first.** Mentors wait 24 hours before they reply. Your pod and the other students go first, and explaining something is how they learn it.
4. **Close the thread.** When you find the fix, post it. The next student will search for it.
5. **Expect mentor replies on set evenings.** We announce two evenings a week. Outside those, the cohort helps.

A good question looks like this.

```text
Goal: train logistic regression from scratch on the iris data.
Tried: learning rate 0.1, 1000 steps, weights start at zero.
Expected: loss falls below 0.3.
Got: loss is nan after step 12. Code and traceback below.
```

Students often solve the problem while writing the second line.

## Pods

You belong to a pod of three or four students for the whole year. Your pod is your first source of help and your first reader.

- The pod meets once a week at a time it chooses, for about an hour.
- One member posts a three-line summary of the meeting in the pod channel.
- Pod members review each other's code and drafts before a mentor sees them.
- If a member goes quiet for a week, the pod writes to them.

## The monthly check-in

Once a month you post in a private thread with your mentor: what you finished, where you are behind, and one question. Your mentor replies in writing or with a short voice note. We book a live call only when you are stuck or have gone silent.

## When the connection fails

- Every meeting is recorded. Watch it within the week.
- Slides and readings come as small PDFs you can download once.
- If power or network failure makes your work late, post in the chat when it happens. Work with notice is not counted as late.
